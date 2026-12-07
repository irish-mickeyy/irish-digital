import { NextResponse } from "next/server";
import { jsonError, withAdminGuard } from "@/lib/api-helpers";
import { deleteService, upsertService } from "@/lib/db";
import { serviceInputSchema } from "@/lib/validation";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  return withAdminGuard(async () => {
    const { id } = await params;
    const body = await request.json();
    const parsed = serviceInputSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? "Invalid service input.", 400);
    }
    const updated = upsertService(parsed.data, id);
    return NextResponse.json({ ok: true, service: updated });
  });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  return withAdminGuard(async () => {
    const { id } = await params;
    const deleted = deleteService(id);
    if (!deleted) return jsonError("Service not found.", 404);
    return NextResponse.json({ ok: true });
  });
}
