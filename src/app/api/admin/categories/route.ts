import { NextResponse } from "next/server";
import { jsonError, withAdminGuard } from "@/lib/api-helpers";
import { getCategories, upsertCategory } from "@/lib/db";
import { categoryInputSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET() {
  return withAdminGuard(async () => {
    return NextResponse.json({ ok: true, categories: getCategories(true) });
  });
}

export async function POST(request: Request) {
  return withAdminGuard(async () => {
    const body = await request.json();
    const parsed = categoryInputSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? "Invalid category input.", 400);
    }
    const category = upsertCategory(parsed.data);
    return NextResponse.json({ ok: true, category }, { status: 201 });
  });
}
