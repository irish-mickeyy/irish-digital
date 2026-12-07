import { NextResponse } from "next/server";
import { trackBooking } from "@/lib/db";
import { checkRateLimit, getClientIp } from "@/lib/security";
import { trackQuerySchema } from "@/lib/validation";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`track:${ip}`, 20, 5 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many tracking attempts. Please try again in ${limit.retryAfterSeconds} seconds.`,
      },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = trackQuerySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message ?? "Invalid Request ID or mobile verification.",
        },
        { status: 400 }
      );
    }

    const record = trackBooking(parsed.data.request_id, parsed.data.mobile_verification);
    if (!record) {
      return NextResponse.json(
        {
          ok: false,
          error: "No matching request found. Please verify your Request ID and mobile digits.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, booking: record });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to verify request status." },
      { status: 400 }
    );
  }
}
