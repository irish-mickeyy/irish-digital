import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for using IRISH Digital online and doorstep services.",
};

export default function TermsPage() {
  return (
    <LegalPageShell
      title="Terms & Conditions"
      subtitle="Clear service terms governing digital documentation and doorstep assistance."
    >
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#0B1B3A]">1. Scope of Assistance</h2>
        <p>
          IRISH Digital provides private documentation preparation, form-filling guidance, PDF/photo
          preparation, and scheduled doorstep assistance. Submitting a booking request initiates
          service coordination and does not guarantee approval by any government authority or
          institution.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#0B1B3A]">2. Applicant Responsibility</h2>
        <p>
          Customers are responsible for ensuring the accuracy and authenticity of all information
          and supporting documents presented for an application, and for personally appearing at
          authorized centers (such as UIDAI Aadhaar Seva Kendra or RTO) wherever required by law.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#0B1B3A]">3. Fees & Statutory Charges</h2>
        <p>
          IRISH Digital service charges and doorstep visit fees are disclosed separately from
          official government, university, or exam portal fees, which remain payable at actuals.
        </p>
      </section>
    </LegalPageShell>
  );
}
