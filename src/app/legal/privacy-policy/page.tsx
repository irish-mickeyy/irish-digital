import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy and customer data protection commitments of IRISH Digital.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      title="Privacy Policy"
      subtitle="How IRISH Digital collects, protects, and limits personal information."
    >
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#0B1B3A]">1. Data Minimization</h2>
        <p>
          IRISH Digital collects only the basic contact and service-selection information you
          voluntarily submit through our booking or enquiry forms (name, mobile number, optional
          email, city/location, and brief service notes) so we can contact you and coordinate your
          requested digital assistance.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#0B1B3A]">2. Sensitive Information We Never Store</h2>
        <p>
          We never request or store customer passwords, OTPs, banking PINs, or Aadhaar biometrics
          on this website. Public forms do not accept sensitive identity document uploads.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#0B1B3A]">3. Use & Security</h2>
        <p>
          Your information is used strictly to fulfill your requested assistance, confirm doorstep
          visits, and allow you to check status on our Track Request portal using your Request ID
          and mobile verification. We do not sell or rent customer details to third parties.
        </p>
      </section>
    </LegalPageShell>
  );
}
