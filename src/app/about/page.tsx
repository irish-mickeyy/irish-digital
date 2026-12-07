import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Home, ShieldCheck, Users } from "lucide-react";
import { getCategories, getSiteSettings } from "@/lib/db";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HeroIllustration } from "@/components/HeroIllustration";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about IRISH Digital—providing clear digital documentation assistance, online form filling guidance, and doorstep digital support across Punjab, India.",
};

export default function AboutPage() {
  const settings = getSiteSettings();
  const categories = getCategories(false);

  return (
    <>
      <SiteHeader whatsappNumber={settings.whatsapp_number} />

      <main className="flex-1 bg-[#F5F8FF] pb-16">
        <section className="bg-[#0B1B3A] text-white py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
            <span className="inline-block rounded-full bg-[#00C6E8]/15 border border-[#00C6E8]/30 px-3.5 py-1 text-xs font-semibold text-[#00C6E8]">
              About IRISH Digital
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Making Essential Digital Services Simple & Accessible
            </h1>
            <p className="text-slate-300 text-base max-w-2xl">
              {settings.tagline} Based in {settings.service_region}, we help citizens, students,
              working professionals, and senior citizens navigate online portals with clarity.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B3A]">
              Who We Are & How We Help
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Online applications for PAN, Voter ID, Driving Licences, state certificates, and
              university/scholarship portals often involve strict file formats, changing checklists,
              and unfamiliar portal steps.
            </p>
            <p className="text-slate-600 leading-relaxed">
              IRISH Digital bridges that gap with honest, structured digital assistance—both online
              and through convenient doorstep visits in supported Punjab cities.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#155EEF] shrink-0 mt-1" aria-hidden="true" />
                <span>Independent private assistance service—never pretending to be a government department.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#155EEF] shrink-0 mt-1" aria-hidden="true" />
                <span>Clear separation between IRISH Digital service charges and statutory portal fees.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#155EEF] shrink-0 mt-1" aria-hidden="true" />
                <span>Privacy-first forms that never ask for customer passwords, OTPs, or biometrics.</span>
              </li>
            </ul>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl bg-[#155EEF] px-5 py-3 text-sm font-semibold text-white hover:bg-[#114ED0]"
              >
                <span>Browse Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/book"
                className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1B3A] hover:bg-slate-50"
              >
                Book Assistance
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroIllustration />
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-2">
            <Users className="w-6 h-6 text-[#155EEF]" aria-hidden="true" />
            <h3 className="text-lg font-bold text-[#0B1B3A]">Who We Serve</h3>
            <p className="text-sm text-slate-600">
              Students, families, working professionals, and senior citizens across Punjab who want
              reliable help with online forms and documentation.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-2">
            <Home className="w-6 h-6 text-[#155EEF]" aria-hidden="true" />
            <h3 className="text-lg font-bold text-[#0B1B3A]">Doorstep Convenience</h3>
            <p className="text-sm text-slate-600">
              Unable to visit a cyber café or service desk? Request a scheduled doorstep visit in
              active Punjab zones with transparent visit charges.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-2">
            <ShieldCheck className="w-6 h-6 text-[#155EEF]" aria-hidden="true" />
            <h3 className="text-lg font-bold text-[#0B1B3A]">Honest Compliance</h3>
            <p className="text-sm text-slate-600">
              We never guarantee government approval and always guide customers to authorized
              channels for mandatory biometric or in-person verification.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter settings={settings} categories={categories} />
    </>
  );
}
