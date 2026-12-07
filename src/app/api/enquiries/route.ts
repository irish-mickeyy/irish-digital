import { NextResponse } from "next/server";
import { createEnquiry } from "@/lib/db";
import { checkRateLimit, getClientIp } from "@/lib/security";
import { enquiryCreateSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`enquiry:${ip}`, 10, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many enquiry submissions. Please wait ${limit.retryAfterSeconds} seconds.`,
      },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = enquiryCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message ?? "Please check the enquiry form fields.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const enquiry = createEnquiry(parsed.data);
    return NextResponse.json(
      {
        ok: true,
        enquiry: {
          reference_id: enquiry.reference_id,
          customer_name: enquiry.customer_name,
          service_name: enquiry.service_name,
          preferred_contact_method: enquiry.preferred_contact_method,
          created_at: enquiry.created_at,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not submit enquiry right now." },
      { status: 400 }
    );
  }
}
