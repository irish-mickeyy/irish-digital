import { NextResponse } from "next/server";
import { jsonError, withAdminGuard } from "@/lib/api-helpers";
import { getFaqs, upsertFaq } from "@/lib/db";
import { faqInputSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET() {
  return withAdminGuard(async () => {
    return NextResponse.json({ ok: true, faqs: getFaqs(true) });
  });
}

export async function POST(request: Request) {
  return withAdminGuard(async () => {
    const body = await request.json();
    const parsed = faqInputSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? "Invalid FAQ input.", 400);
    }
    const faq = upsertFaq(parsed.data);
    return NextResponse.json({ ok: true, faq }, { status: 201 });
  });
}
