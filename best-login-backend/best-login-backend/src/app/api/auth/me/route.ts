import { NextRequest } from "next/server";
import { verifyAccessToken } from "@/lib/auth";
import { json, fail, preflight, COOKIE_NAME } from "@/lib/http";

export const runtime = "nodejs";

export async function OPTIONS(req: NextRequest) {
  return preflight(req);
}

export async function GET(req: NextRequest) {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  if (!token) return fail(req, "Нэвтрээгүй байна", 401);

  // decode биш verify: signature, exp, iss, aud, algorithm
  const claims = await verifyAccessToken(token);
  if (!claims) return fail(req, "Token хүчингүй байна", 401);

  return json(req, {
    ok: true,
    user: { id: claims.sub, email: claims.email, fullName: claims.name, role: claims.role },
  });
}
