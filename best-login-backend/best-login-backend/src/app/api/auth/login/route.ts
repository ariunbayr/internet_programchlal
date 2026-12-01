import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import pool from "@/lib/db";
import { loginSchema } from "@/lib/validators";
import { signAccessToken } from "@/lib/auth";
import { json, fail, preflight, isOriginAllowed, COOKIE_NAME, cookieOptions } from "@/lib/http";

export const runtime = "nodejs";

// Хэрэглэгч олдоогүй үед ч compare хийж, хариу өгөх хугацааг ойролцоо байлгана
const DUMMY_HASH = bcrypt.hashSync("dummy-password-not-used", 12);
const GENERIC = "Email эсвэл нууц үг буруу байна";

export async function OPTIONS(req: NextRequest) {
  return preflight(req);
}

export async function POST(req: NextRequest) {
  if (!isOriginAllowed(req)) return fail(req, "Origin хориглосон", 403);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return fail(req, "JSON буруу байна", 400);
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return fail(req, "Оролт буруу байна", 400, parsed.error.flatten().fieldErrors);
  }

  const email = parsed.data.email.toLowerCase();
  const { password } = parsed.data;

  try {
    // 1. Email-ээр SELECT
    const result = await pool.query(
      "SELECT id, full_name, email, password_hash, role, is_active FROM users WHERE email = $1",
      [email]
    );
    const user = result.rows[0];

    // 2-3. Олдохгүй/идэвхгүй бол ч compare хийнэ, generic message буцаана
    const hash = user?.password_hash ?? DUMMY_HASH;
    const passwordOk = await bcrypt.compare(password, hash);

    if (!user || !user.is_active || !passwordOk) {
      return fail(req, GENERIC, 401);
    }

    // 4. JWT үүсгэж HttpOnly cookie-д тавина (token-ийг JSON-д оруулахгүй)
    const token = await signAccessToken(user);
    const res = json(req, {
      ok: true,
      user: { id: user.id, fullName: user.full_name, email: user.email, role: user.role },
    });
    res.cookies.set(COOKIE_NAME, token, cookieOptions());
    return res;
  } catch (err) {
    console.error("login error:", err);
    return fail(req, "Серверийн алдаа", 500);
  }
}
