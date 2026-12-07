import { NextResponse } from "next/server";
import { withAdminGuard } from "@/lib/api-helpers";
import {
  getCategories,
  getDashboardStats,
  getDoorstepLocations,
  getFaqs,
  getServices,
  getSiteSettings,
  listBookings,
  listEnquiries,
} from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  return withAdminGuard(async (session) => {
    return NextResponse.json({
      ok: true,
      admin: session,
      stats: getDashboardStats(),
      bookings: listBookings(),
      enquiries: listEnquiries(),
      services: getServices(true),
      categories: getCategories(true),
      doorstepLocations: getDoorstepLocations(),
      faqs: getFaqs(true),
      settings: getSiteSettings(),
    });
  });
}
