import { NextResponse } from "next/server";
import { jsonError, withAdminGuard } from "@/lib/api-helpers";
import { deleteCategory, upsertCategory } from "@/lib/db";
import { categoryInputSchema } from "@/lib/validation";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  return withAdminGuard(async () => {
    const { id } = await params;
    const body = await request.json();
    const parsed = categoryInputSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? "Invalid category input.", 400);
    }
    const category = upsertCategory(parsed.data, id);
    return NextResponse.json({ ok: true, category });
  });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  return withAdminGuard(async () => {
    const { id } = await params;
    const deleted = deleteCategory(id);
    if (!deleted) return jsonError("Category not found.", 404);
    return NextResponse.json({ ok: true });
  });
}
