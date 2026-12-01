import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import pool from "@/lib/db";
import { registerSchema } from "@/lib/validators";
import { json, fail, preflight, isOriginAllowed } from "@/lib/http";

export const runtime = "nodejs";

export async function OPTIONS(req: NextRequest) {
  return preflight(req);
}

export async function POST(req: NextRequest) {
  // 1. Origin шалгана
  if (!isOriginAllowed(req)) return fail(req, "Origin хориглосон", 403);

  // 2. JSON parse
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return fail(req, "JSON буруу байна", 400);
  }

  // 3. Zod validation
  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return fail(req, "Оролт буруу байна", 400, parsed.error.flatten().fieldErrors);
  }

  // 4. Email lowercase
  const { fullName, password } = parsed.data;
  const email = parsed.data.email.toLowerCase();

  try {
    // 5. bcrypt hash (cost 12)
    const passwordHash = await bcrypt.hash(password, 12);

    // 6. INSERT (parameterized query)
    const result = await pool.query(
      `INSERT INTO users (full_name, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, full_name, email, role, created_at`,
      [fullName, email, passwordHash]
    );

    const u = result.rows[0];
    // 7. 201 Created (hash-ийг хэзээ ч буцаахгүй)
    return json(
      req,
      {
        ok: true,
        user: { id: u.id, fullName: u.full_name, email: u.email, role: u.role, createdAt: u.created_at },
      },
      201
    );
  } catch (err: unknown) {
    // Давхардсан email → UNIQUE violation
    if ((err as { code?: string })?.code === "23505") {
      return fail(req, "Энэ email аль хэдийн бүртгэлтэй байна", 409);
    }
    console.error("register error:", err);
    return fail(req, "Серверийн алдаа", 500);
  }
}
