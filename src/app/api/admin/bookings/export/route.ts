import { NextResponse } from "next/server";
import { withAdminGuard } from "@/lib/api-helpers";
import { listBookings } from "@/lib/db";
import { sanitizeCsvCell } from "@/lib/security";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  return withAdminGuard(async () => {
    const url = new URL(request.url);
    const status = url.searchParams.get("status") ?? undefined;
    const rows = listBookings({ status });

    const headers = [
      "Request ID",
      "Status",
      "Service",
      "Category",
      "Customer Name",
      "Mobile Number",
      "Email",
      "City / Location",
      "Mode",
      "Preferred Date",
      "Preferred Time",
      "Assistance Fee (INR)",
      "Doorstep Fee (INR)",
      "Public Status Note",
      "Internal Notes",
      "Created At",
    ];

    const lines = [
      headers.map(sanitizeCsvCell).join(","),
      ...rows.map((r) =>
        [
          r.request_id,
          r.status,
          r.service_title,
          r.category_name,
          r.customer_name,
          r.mobile_number,
          r.email,
          r.city_location,
          r.service_mode,
          r.preferred_date,
          r.preferred_time_slot,
          r.assistance_fee_inr,
          r.doorstep_fee_inr,
          r.public_status_note,
          r.internal_notes,
          r.created_at,
        ]
          .map(sanitizeCsvCell)
          .join(",")
      ),
    ];

    const csv = "\uFEFF" + lines.join("\r\n");
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="irish-digital-bookings-${new Date().toISOString().slice(0, 10)}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  });
}
