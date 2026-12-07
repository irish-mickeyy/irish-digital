import type { Metadata } from "next";
import { getCategories, getDoorstepLocations, getServices, getSiteSettings } from "@/lib/db";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BookingWizard } from "@/components/BookingWizard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Book a Digital Service",
  description:
    "Book online digital documentation assistance or doorstep service in Punjab with IRISH Digital and receive an instant Request ID.",
};

export default async function BookServicePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const settings = getSiteSettings();
  const categories = getCategories(false);
  const services = getServices(false);
  const locations = getDoorstepLocations();

  return (
    <>
      <SiteHeader whatsappNumber={settings.whatsapp_number} />

      <main className="flex-1 bg-[#F5F8FF] pb-16">
        <section className="bg-[#0B1B3A] text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
            <span className="inline-block rounded-full bg-[#00C6E8]/15 border border-[#00C6E8]/30 px-3 py-1 text-xs font-semibold text-[#00C6E8]">
              Online & Doorstep Service Booking
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Book Your Digital Assistance Request
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl">
              Complete the form below to generate your unique Request ID. Our team will verify your
              checklist and guide you through the next steps.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          <BookingWizard
            services={services}
            locations={locations}
            settings={settings}
            initialServiceSlug={service}
          />
        </section>
      </main>

      <SiteFooter settings={settings} categories={categories} />
    </>
  );
}
