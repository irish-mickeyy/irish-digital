import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCategories, getServices, getSiteSettings } from "@/lib/db";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ServiceCatalogBrowser } from "@/components/ServiceCatalogBrowser";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "All Digital Services in Punjab",
  description:
    "Browse PAN card, Aadhaar guidance, Voter ID, Driving Licence, Punjab Government certificates, Student scholarship forms, and everyday digital services from IRISH Digital.",
};

export default async function AllServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const settings = getSiteSettings();
  const categories = getCategories(false);
  const services = getServices(false);

  return (
    <>
      <SiteHeader whatsappNumber={settings.whatsapp_number} />

      <main className="flex-1 bg-[#F5F8FF]">
        <section className="bg-[#0B1B3A] text-white py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="inline-block rounded-full bg-[#00C6E8]/15 border border-[#00C6E8]/30 px-3.5 py-1 text-xs font-semibold text-[#00C6E8]">
                Complete Service Directory
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Digital & Documentation Assistance Services
              </h1>
              <p className="text-slate-300 text-sm sm:text-base">
                Search or filter by category to view document checklists, transparent IRISH Digital
                assistance fees, and doorstep support availability.
              </p>
            </div>
            <Link
              href="/book"
              className="inline-flex items-center gap-2 rounded-xl bg-[#155EEF] px-5 py-3 text-sm font-semibold text-white hover:bg-[#114ED0] shrink-0 self-start md:self-auto"
            >
              <span>Book Any Service</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ServiceCatalogBrowser
              categories={categories}
              services={services}
              initialCategorySlug={category || "all"}
              compactPopularMode={false}
            />
          </div>
        </section>
      </main>

      <SiteFooter settings={settings} categories={categories} />
    </>
  );
}
