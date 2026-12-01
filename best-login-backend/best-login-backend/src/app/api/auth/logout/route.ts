import { NextRequest } from "next/server";
import { json, fail, preflight, isOriginAllowed, COOKIE_NAME, cookieOptions } from "@/lib/http";

export const runtime = "nodejs";

export async function OPTIONS(req: NextRequest) {
  return preflight(req);
}

export async function POST(req: NextRequest) {
  if (!isOriginAllowed(req)) return fail(req, "Origin хориглосон", 403);

  const res = json(req, { ok: true, message: "Гарлаа" });
  // Cookie-г expire болгоно (set-тэй ижил Path/атрибут)
  res.cookies.set(COOKIE_NAME, "", cookieOptions(0));
  return res;
}
