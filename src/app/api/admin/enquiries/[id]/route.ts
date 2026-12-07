import { NextResponse } from "next/server";
import { jsonError, withAdminGuard } from "@/lib/api-helpers";
import { updateEnquiry } from "@/lib/db";
import { enquiryUpdateSchema } from "@/lib/validation";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  return withAdminGuard(async () => {
    const { id } = await params;
    const body = await request.json();
    const parsed = enquiryUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? "Invalid enquiry update.", 400);
    }
    const updated = updateEnquiry(id, parsed.data);
    if (!updated) return jsonError("Enquiry not found.", 404);
    return NextResponse.json({ ok: true, enquiry: updated });
  });
}
