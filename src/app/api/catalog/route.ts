import { NextResponse } from "next/server";
import {
  getCategories,
  getDoorstepLocations,
  getFaqs,
  getServices,
  getSiteSettings,
} from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return NextResponse.json({
      ok: true,
      categories: getCategories(false),
      services: getServices(false),
      doorstepLocations: getDoorstepLocations(),
      faqs: getFaqs(false),
      settings: getSiteSettings(),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to load service catalog." },
      { status: 500 }
    );
  }
}
