import { NextResponse } from "next/server";
import { jsonError, withAdminGuard } from "@/lib/api-helpers";
import { getDoorstepLocations, upsertDoorstepLocation } from "@/lib/db";
import { doorstepLocationSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET() {
  return withAdminGuard(async () => {
    return NextResponse.json({ ok: true, locations: getDoorstepLocations() });
  });
}

export async function POST(request: Request) {
  return withAdminGuard(async () => {
    const body = await request.json();
    const parsed = doorstepLocationSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? "Invalid location input.", 400);
    }
    const location = upsertDoorstepLocation(parsed.data);
    return NextResponse.json({ ok: true, location }, { status: 201 });
  });
}
