import { NextResponse } from "next/server";
import { withAdminGuard } from "@/lib/api-helpers";
import { listBookings } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  return withAdminGuard(async () => {
    const url = new URL(request.url);
    const status = url.searchParams.get("status") ?? undefined;
    const search = url.searchParams.get("search") ?? undefined;
    return NextResponse.json({ ok: true, bookings: listBookings({ status, search }) });
  });
}
