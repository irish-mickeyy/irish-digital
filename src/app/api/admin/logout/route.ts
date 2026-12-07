import { NextResponse } from "next/server";
import { getClearedSessionCookieConfig } from "@/lib/security";

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(getClearedSessionCookieConfig());
  return response;
}
