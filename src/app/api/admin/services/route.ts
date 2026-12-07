import { NextResponse } from "next/server";
import { jsonError, withAdminGuard } from "@/lib/api-helpers";
import { getServices, upsertService } from "@/lib/db";
import { serviceInputSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET() {
  return withAdminGuard(async () => {
    return NextResponse.json({ ok: true, services: getServices(true) });
  });
}

export async function POST(request: Request) {
  return withAdminGuard(async () => {
    const body = await request.json();
    const parsed = serviceInputSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? "Invalid service input.", 400);
    }
    const created = upsertService(parsed.data);
    return NextResponse.json({ ok: true, service: created }, { status: 201 });
  });
}
