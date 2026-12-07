import { NextResponse } from "next/server";
import { jsonError, withAdminGuard } from "@/lib/api-helpers";
import { deleteBooking, updateBooking } from "@/lib/db";
import { bookingUpdateSchema } from "@/lib/validation";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  return withAdminGuard(async () => {
    const { id } = await params;
    const body = await request.json();
    const parsed = bookingUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? "Invalid booking update.", 400);
    }
    const booking = updateBooking(id, parsed.data);
    if (!booking) return jsonError("Booking not found.", 404);
    return NextResponse.json({ ok: true, booking });
  });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  return withAdminGuard(async () => {
    const { id } = await params;
    const deleted = deleteBooking(id);
    if (!deleted) return jsonError("Booking not found.", 404);
    return NextResponse.json({ ok: true });
  });
}
