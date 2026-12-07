import { NextResponse } from "next/server";
import { requireAdminSession, type AdminSessionPayload } from "./security";

export function jsonError(message: string, status = 400, details?: unknown) {
  return NextResponse.json(
    { ok: false, error: message, ...(details ? { details } : {}) },
    { status }
  );
}

export async function withAdminGuard(
  handler: (session: AdminSessionPayload) => Promise<NextResponse>
): Promise<NextResponse> {
  try {
    const session = await requireAdminSession();
    return await handler(session);
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json(
        { ok: false, error: "Administrator authentication required." },
        { status: 401 }
      );
    }
    const message = err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
