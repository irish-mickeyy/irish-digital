import type { Metadata } from "next";
import { getCategories, getServices, getSiteSettings } from "@/lib/db";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CustomerEnquirySection } from "@/components/CustomerEnquirySection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact IRISH Digital in Punjab via online enquiry form, phone, email, or WhatsApp for digital documentation and doorstep assistance.",
};

export default function ContactPage() {
  const settings = getSiteSettings();
  const categories = getCategories(false);
  const services = getServices(false);

  return (
    <>
      <SiteHeader whatsappNumber={settings.whatsapp_number} />

      <main className="flex-1 bg-[#F5F8FF]">
        <section className="bg-[#0B1B3A] text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
            <span className="inline-block rounded-full bg-[#00C6E8]/15 border border-[#00C6E8]/30 px-3 py-1 text-xs font-semibold text-[#00C6E8]">
              Contact IRISH Digital
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Get in Touch with Our Team
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl">
              {settings.office_address} · {settings.business_hours}
            </p>
          </div>
        </section>

        <CustomerEnquirySection
          categories={categories}
          services={services}
          settings={settings}
        />
      </main>

      <SiteFooter settings={settings} categories={categories} />
    </>
  );
}
