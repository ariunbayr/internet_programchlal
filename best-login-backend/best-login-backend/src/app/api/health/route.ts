import { NextRequest } from "next/server";
import pool from "@/lib/db";
import { json, fail, preflight } from "@/lib/http";

export const runtime = "nodejs";

export async function OPTIONS(req: NextRequest) {
  return preflight(req);
}

export async function GET(req: NextRequest) {
  try {
    await pool.query("SELECT 1");
    return json(req, { ok: true, db: "up" });
  } catch {
    return fail(req, "Database холбогдсонгүй", 503);
  }
}
