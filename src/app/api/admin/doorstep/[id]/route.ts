import { NextResponse } from "next/server";
import { jsonError, withAdminGuard } from "@/lib/api-helpers";
import { deleteDoorstepLocation, upsertDoorstepLocation } from "@/lib/db";
import { doorstepLocationSchema } from "@/lib/validation";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  return withAdminGuard(async () => {
    const { id } = await params;
    const body = await request.json();
    const parsed = doorstepLocationSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? "Invalid location input.", 400);
    }
    const location = upsertDoorstepLocation(parsed.data, id);
    return NextResponse.json({ ok: true, location });
  });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  return withAdminGuard(async () => {
    const { id } = await params;
    const deleted = deleteDoorstepLocation(id);
    if (!deleted) return jsonError("Location not found.", 404);
    return NextResponse.json({ ok: true });
  });
}
