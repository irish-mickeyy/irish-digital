import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description: "Refund and cancellation guidelines for IRISH Digital service requests.",
};

export default function RefundPolicyPage() {
  return (
    <LegalPageShell
      title="Refund & Cancellation Policy"
      subtitle="Transparent cancellation and refund terms for online and doorstep bookings."
    >
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#0B1B3A]">1. Before Service Work Begins</h2>
        <p>
          Customers may cancel a booking request at no assistance charge before document preparation,
          form entry, or a scheduled doorstep visit has been dispatched.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#0B1B3A]">2. Doorstep Visits & Completed Assistance</h2>
        <p>
          Once a doorstep representative has visited your location or online form preparation has
          been completed, applicable assistance and visit charges are non-refundable.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#0B1B3A]">3. Statutory / Government Portal Fees</h2>
        <p>
          Any official government, RTO, PAN, or exam portal fees paid directly on third-party
          portals are governed strictly by the respective authority&rsquo;s refund rules.
        </p>
      </section>
    </LegalPageShell>
  );
}
