import type { Metadata } from "next";
import { getCategories, getSiteSettings } from "@/lib/db";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TrackRequestClient } from "@/components/TrackRequestClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Track Your Request",
  description:
    "Track the live status of your IRISH Digital service booking or doorstep assistance request using your Request ID and mobile verification.",
};

export default async function TrackPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;
  const settings = getSiteSettings();
  const categories = getCategories(false);

  return (
    <>
      <SiteHeader whatsappNumber={settings.whatsapp_number} />

      <main className="flex-1 bg-[#F5F8FF] pb-16">
        <section className="bg-[#0B1B3A] text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
            <span className="inline-block rounded-full bg-[#00C6E8]/15 border border-[#00C6E8]/30 px-3 py-1 text-xs font-semibold text-[#00C6E8]">
              Request Status Portal
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Track Your Submitted Request
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl">
              Check real-time progress from New Request through Completed using your unique Request
              ID and mobile number verification.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          <TrackRequestClient
            initialRequestId={id || ""}
            whatsappNumber={settings.whatsapp_number}
            supportPhone={settings.support_phone}
          />
        </section>
      </main>

      <SiteFooter settings={settings} categories={categories} />
    </>
  );
}
