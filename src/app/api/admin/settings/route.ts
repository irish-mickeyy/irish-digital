import { NextResponse } from "next/server";
import { jsonError, withAdminGuard } from "@/lib/api-helpers";
import { getSiteSettings, updateSiteSettings } from "@/lib/db";
import { siteSettingsSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET() {
  return withAdminGuard(async () => {
    return NextResponse.json({ ok: true, settings: getSiteSettings() });
  });
}

export async function PUT(request: Request) {
  return withAdminGuard(async () => {
    const body = await request.json();
    const parsed = siteSettingsSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? "Invalid settings input.", 400);
    }
    const settings = updateSiteSettings(parsed.data);
    return NextResponse.json({ ok: true, settings });
  });
}
