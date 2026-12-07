import { NextResponse } from "next/server";
import { withAdminGuard } from "@/lib/api-helpers";
import { listEnquiries } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  return withAdminGuard(async () => {
    return NextResponse.json({ ok: true, enquiries: listEnquiries() });
  });
}
