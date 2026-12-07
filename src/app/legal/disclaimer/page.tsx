import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/db";
import { LegalPageShell } from "@/components/LegalPageShell";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Important non-government affiliation disclaimer for IRISH Digital.",
};

export default function DisclaimerPage() {
  const settings = getSiteSettings();

  return (
    <LegalPageShell
      title="Important Disclaimer"
      subtitle="Independent digital assistance notice and authority responsibility."
    >
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#0B1B3A]">Not a Government Department</h2>
        <p>{settings.default_disclaimer}</p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#0B1B3A]">Authorized Channels Notice</h2>
        <p>
          Certain services—including Aadhaar biometric updates, mobile linking, and RTO driving
          tests/biometrics—must be completed in person at authorized government centers. IRISH
          Digital provides guidance, document checklist verification, and appointment assistance
          only.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#0B1B3A]">Document Checklist Verification</h2>
        <p>
          Document lists shown on this website are indicative guidance. Customers and our team
          verify exact current eligibility and supporting proofs against official portals prior to
          final submission.
        </p>
      </section>
    </LegalPageShell>
  );
}
