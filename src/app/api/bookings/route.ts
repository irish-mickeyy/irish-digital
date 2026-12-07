import { NextResponse } from "next/server";
import { createBooking } from "@/lib/db";
import { checkRateLimit, getClientIp } from "@/lib/security";
import { bookingCreateSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`booking:${ip}`, 10, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many requests. Please wait ${limit.retryAfterSeconds} seconds before trying again.`,
      },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = bookingCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message ?? "Please check the booking form fields.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const booking = createBooking(parsed.data);
    return NextResponse.json(
      {
        ok: true,
        booking: {
          request_id: booking.request_id,
          service_title: booking.service_title,
          category_name: booking.category_name,
          customer_name: booking.customer_name,
          city_location: booking.city_location,
          service_mode: booking.service_mode,
          preferred_date: booking.preferred_date,
          preferred_time_slot: booking.preferred_time_slot,
          assistance_fee_inr: booking.assistance_fee_inr,
          doorstep_fee_inr: booking.doorstep_fee_inr,
          govt_fee_note: booking.govt_fee_note,
          status: booking.status,
          created_at: booking.created_at,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not submit booking.";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}
