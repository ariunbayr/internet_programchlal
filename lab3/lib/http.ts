import { NextRequest, NextResponse } from "next/server";

export const COOKIE_NAME = "access_token";
export const COOKIE_MAX_AGE = 60 * 15; // 15 минут

// Set болон delete хоёрт ижил Path/атрибут хэрэглэнэ (logout зөв ажиллахын тулд)
export function cookieOptions(maxAge: number = COOKIE_MAX_AGE) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge,
  };
}

function allowedOrigins(req?: NextRequest): string[] {
  const list = new Set<string>([
    "http://localhost:3000",
    "https://internet-programchlal.vercel.app",
  ]);

  if (req?.nextUrl?.origin) {
    list.add(req.nextUrl.origin);
  }

  const fromEnv = (process.env.APP_ORIGIN ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  for (const o of fromEnv) {
    list.add(o);
  }

  return Array.from(list);
}

// Browser-оос ирсэн Origin allowlist-д байх ёстой.
// Origin header байхгүй (Postman, curl) бол зөвшөөрнө.
export function isOriginAllowed(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  return allowedOrigins(req).includes(origin);
}

function corsHeaders(req: NextRequest): Headers {
  const h = new Headers();
  const origin = req.headers.get("origin");
  if (origin && allowedOrigins(req).includes(origin)) {
    h.set("Access-Control-Allow-Origin", origin);
    h.set("Access-Control-Allow-Credentials", "true");
    h.set("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
    h.set("Access-Control-Allow-Headers", "Content-Type");
    h.set("Vary", "Origin");
  }
  return h;
}

export function json(req: NextRequest, body: unknown, status = 200) {
  const res = NextResponse.json(body, { status });
  corsHeaders(req).forEach((v, k) => res.headers.set(k, v));
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export function fail(req: NextRequest, message: string, status: number, details?: unknown) {
  return json(req, { ok: false, error: message, ...(details ? { details } : {}) }, status);
}

// CORS preflight (OPTIONS)
export function preflight(req: NextRequest) {
  return new NextResponse(null, { status: 204, headers: corsHeaders(req) });
}