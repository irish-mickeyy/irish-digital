import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BadgeIndianRupee,
  CheckCircle2,
  Clock,
  FileText,
  Home,
  MessageCircle,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { getCategories, getServiceBySlug, getSiteSettings } from "@/lib/db";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FaqAccordion } from "@/components/FaqAccordion";
import { buildServiceWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: `${service.title} in Punjab`,
    description: service.short_description,
    openGraph: {
      title: `${service.title} | IRISH Digital`,
      description: service.short_description,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const settings = getSiteSettings();
  const categories = getCategories(false);

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    buildServiceWhatsAppMessage({ serviceTitle: service.title })
  );

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.short_description,
    areaServed: "Punjab, India",
    provider: {
      "@type": "Organization",
      name: settings.brand_name,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: service.assistance_fee_inr,
    },
  };

  return (
    <>
      <SiteHeader whatsappNumber={settings.whatsapp_number} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <main className="flex-1 bg-[#F5F8FF] pb-16">
        {/* Top Navy Hero */}
        <section className="bg-[#0B1B3A] text-white py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-300 hover:text-[#00C6E8] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to All Services</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#155EEF] px-3 py-1 text-xs font-semibold text-white">
                    {service.category_name}
                  </span>
                  {service.doorstep_available && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                      <Home className="w-3.5 h-3.5" aria-hidden="true" />
                      Doorstep Assistance Available
                    </span>
                  )}
                </div>

                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  {service.title}
                </h1>
                <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                  {service.full_description}
                </p>
              </div>

              {/* Sticky / Highlighted Pricing & Action Card */}
              <div className="lg:col-span-4 rounded-2xl bg-white text-[#0B1B3A] p-6 shadow-xl space-y-4">
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      IRISH Digital Assistance Fee
                    </p>
                    <p className="text-3xl font-extrabold text-[#155EEF] mt-1">
                      ₹{service.assistance_fee_inr}
                    </p>
                  </div>
                  <BadgeIndianRupee className="w-7 h-7 text-[#155EEF]" aria-hidden="true" />
                </div>

                <div className="rounded-xl bg-[#F5F8FF] p-3.5 text-xs text-slate-700 space-y-1">
                  <p className="font-semibold text-[#0B1B3A]">
                    Government / Portal Fee (Separate):{" "}
                    {service.govt_fee_inr === null
                      ? "Varies by case"
                      : service.govt_fee_inr === 0
                      ? "₹0 (No govt fee)"
                      : `Approx. ₹${service.govt_fee_inr}`}
                  </p>
                  {service.govt_fee_note && <p>{service.govt_fee_note}</p>}
                </div>

                <div className="space-y-2.5 pt-1">
                  <Link
                    href={`/book?service=${service.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#155EEF] px-5 py-3 text-sm font-semibold text-white hover:bg-[#114ED0] transition-colors"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-600/30 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-100 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </div>
                <p className="text-[11px] text-slate-500 text-center">
                  WhatsApp opens a pre-filled message for you to review and send.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Detail Sections */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-6">
            {/* Eligibility */}
            {service.eligibility && (
              <div className="rounded-2xl bg-white border border-slate-200/90 p-6 space-y-3">
                <h2 className="text-xl font-bold text-[#0B1B3A] flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-[#155EEF]" aria-hidden="true" />
                  <span>Eligibility Information</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {service.eligibility}
                </p>
              </div>
            )}

            {/* Required Document Checklist */}
            <div className="rounded-2xl bg-white border border-slate-200/90 p-6 space-y-4">
              <h2 className="text-xl font-bold text-[#0B1B3A] flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#155EEF]" aria-hidden="true" />
                <span>Required Document Checklist</span>
              </h2>
              <ul className="space-y-2.5">
                {service.required_documents.map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-600 shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-slate-500 rounded-xl bg-[#F5F8FF] p-3">
                Privacy Note: Do not upload identity documents or share OTPs on public web forms.
                Our team verifies requirements securely with you before portal entry.
              </p>
            </div>

            {/* Application Process */}
            <div className="rounded-2xl bg-white border border-slate-200/90 p-6 space-y-4">
              <h2 className="text-xl font-bold text-[#0B1B3A]">Application Process</h2>
              <ol className="space-y-3">
                {service.application_process.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-lg bg-[#155EEF]/10 text-[#155EEF] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Expected Processing Information */}
            <div className="rounded-2xl bg-white border border-slate-200/90 p-6 space-y-3">
              <h2 className="text-xl font-bold text-[#0B1B3A] flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#155EEF]" aria-hidden="true" />
                <span>Expected Processing Information</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {service.expected_processing}
              </p>
              <p className="text-xs text-slate-500">
                Note: Final verification, approval, and dispatch timelines depend solely on the
                concerned government authority or institution.
              </p>
            </div>

            {/* Service FAQs */}
            {service.faqs.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-[#0B1B3A]">
                  Frequently Asked Questions — {service.title}
                </h2>
                <FaqAccordion items={service.faqs} />
              </div>
            )}
          </div>

          {/* Right Sidebar Disclaimers & Support */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-6 space-y-3">
              <h2 className="text-base font-bold text-amber-950 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0" aria-hidden="true" />
                <span>Important Disclaimers</span>
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-amber-900 leading-relaxed">
                {service.disclaimers.map((d, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-bold">•</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200/90 p-6 space-y-4">
              <h3 className="text-base font-bold text-[#0B1B3A] flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#155EEF]" aria-hidden="true" />
                <span>Ready to Proceed?</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Book online in under 2 minutes to receive a Request ID, or message us on WhatsApp
                for a quick pre-check.
              </p>
              <Link
                href={`/book?service=${service.slug}`}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#155EEF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#114ED0]"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/track"
                className="w-full inline-flex items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#0B1B3A] hover:bg-[#F5F8FF]"
              >
                Track an Existing Request
              </Link>
            </div>
          </aside>
        </section>
      </main>

      <SiteFooter settings={settings} categories={categories} />
    </>
  );
}
