import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeIndianRupee,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileCheck2,
  Headphones,
  Home,
  Laptop,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import {
  getCategories,
  getDoorstepLocations,
  getFaqs,
  getServices,
  getSiteSettings,
} from "@/lib/db";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HeroIllustration } from "@/components/HeroIllustration";
import { ServiceCatalogBrowser } from "@/components/ServiceCatalogBrowser";
import { DoorstepRequestSection } from "@/components/DoorstepRequestSection";
import { CustomerEnquirySection } from "@/components/CustomerEnquirySection";
import { FaqAccordion } from "@/components/FaqAccordion";

export const dynamic = "force-dynamic";

const TRUST_ITEMS = [
  {
    icon: ClipboardCheck,
    title: "Simple Application Process",
    desc: "Step-by-step guidance without confusing technical jargon.",
  },
  {
    icon: UserCheck,
    title: "Professional Assistance",
    desc: "Careful document checklist review and clean form preparation.",
  },
  {
    icon: Home,
    title: "Convenient Doorstep Support",
    desc: "Home visit options available across serviceable Punjab locations.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Transparent Service Charges",
    desc: "Clear assistance fees shown separately from statutory portal fees.",
  },
  {
    icon: Headphones,
    title: "Customer-Friendly Support",
    desc: "Dedicated help for citizens, students, and senior citizens.",
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "Step 1",
    title: "Choose Your Service",
    desc: "Browse our digital services, review required documents, and check transparent assistance charges.",
    icon: FileCheck2,
  },
  {
    step: "Step 2",
    title: "Submit Your Enquiry",
    desc: "Book online or request doorstep support in under two minutes and receive your unique Request ID.",
    icon: ClipboardCheck,
  },
  {
    step: "Step 3",
    title: "Our Team Contacts You",
    desc: "A specialist calls or messages you on WhatsApp to verify documents and confirm your slot.",
    icon: MessageSquare,
  },
  {
    step: "Step 4",
    title: "Get Digital Assistance or Doorstep Support",
    desc: "Receive guided online filing or convenient home visit support and track status live anytime.",
    icon: CheckCircle2,
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: Laptop,
    title: "Convenient Online Booking",
    desc: "Request digital or doorstep support from your phone anytime with instant Request ID tracking.",
  },
  {
    icon: Sparkles,
    title: "Easy-to-Understand Process",
    desc: "Clear checklists and plain-language explanations—no confusing portal guesswork.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Transparent Pricing",
    desc: "Know IRISH Digital's service charge upfront, separate from any official government fee.",
  },
  {
    icon: UserCheck,
    title: "Personal Assistance",
    desc: "Patient, human support tailored for students, working professionals, and senior citizens.",
  },
  {
    icon: Clock,
    title: "Responsive Customer Support",
    desc: "Quick updates via WhatsApp, phone, or our online Request Tracking page.",
  },
  {
    icon: ShieldCheck,
    title: "Digital and Doorstep Options",
    desc: "Choose remote online support anywhere in Punjab or scheduled doorstep visits in covered cities.",
  },
];

export default function HomePage() {
  const settings = getSiteSettings();
  const categories = getCategories(false);
  const services = getServices(false);
  const doorstepLocations = getDoorstepLocations();
  const faqs = getFaqs(false);

  const headlineLines = settings.hero_headline.split("\n");

  return (
    <>
      <SiteHeader whatsappNumber={settings.whatsapp_number} />

      <main>
        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#F5F8FF] via-white to-white pt-12 pb-16 sm:pt-16 sm:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6 animate-fade-up">
                <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#155EEF]/20 px-4 py-1.5 text-xs font-semibold text-[#155EEF] shadow-2xs">
                  <span className="w-2 h-2 rounded-full bg-[#00C6E8]" aria-hidden="true" />
                  <span>Serving Citizens & Students Across {settings.service_region}</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-[#0B1B3A] tracking-tight leading-[1.12]">
                  {headlineLines.map((line, i) => (
                    <React.Fragment key={i}>
                      {i > 0 && <br />}
                      {i === headlineLines.length - 1 ? (
                        <span className="text-[#155EEF]">{line}</span>
                      ) : (
                        line
                      )}
                    </React.Fragment>
                  ))}
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  {settings.hero_description}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <a
                    href="#services"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#155EEF] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-[#114ED0] transition-colors"
                  >
                    <span>Explore Services</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <Link
                    href="/book"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#0B1B3A]/15 bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0B1B3A] hover:bg-[#F5F8FF] transition-colors"
                  >
                    <span>Book a Service</span>
                  </Link>
                </div>

                <p className="text-xs text-slate-500 pt-1">
                  Independent digital documentation & application assistance service. Not a
                  government department.
                </p>
              </div>

              <div className="lg:col-span-6 animate-fade-up">
                <HeroIllustration />
              </div>
            </div>
          </div>
        </section>

        {/* 2. TRUST SECTION */}
        <section className="py-10 bg-white border-y border-slate-100" aria-label="Service Standards">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {TRUST_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-[#F5F8FF] border border-[#155EEF]/10 p-4 flex flex-col gap-2"
                  >
                    <div className="w-9 h-9 rounded-xl bg-white text-[#155EEF] flex items-center justify-center shadow-2xs">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h2 className="text-sm font-bold text-[#0B1B3A]">{item.title}</h2>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. POPULAR SERVICES */}
        <section id="services" className="py-16 sm:py-20 bg-[#F5F8FF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl space-y-2.5">
                <span className="inline-block rounded-full bg-[#155EEF]/10 px-3.5 py-1 text-xs font-semibold text-[#155EEF]">
                  Digital Service Catalog
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1B3A] tracking-tight">
                  Popular Digital & Documentation Services
                </h2>
                <p className="text-slate-600 text-base">
                  Transparent assistance charges, clear document checklists, and online or doorstep
                  support across Punjab.
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#155EEF] hover:underline shrink-0"
              >
                <span>View Full Directory</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <ServiceCatalogBrowser
              categories={categories}
              services={services}
              compactPopularMode={true}
            />
          </div>
        </section>

        {/* 4. HOW IT WORKS */}
        <section id="how-it-works" className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
              <span className="inline-block rounded-full bg-cyan-50 px-3.5 py-1 text-xs font-semibold text-cyan-800">
                Simple 4-Step Process
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1B3A] tracking-tight">
                How IRISH Digital Works
              </h2>
              <p className="text-slate-600 text-base">
                Designed so anyone—students, working professionals, or senior citizens—can get
                digital applications done smoothly.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {HOW_IT_WORKS_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="relative rounded-2xl border border-slate-200/90 bg-[#F5F8FF]/60 p-6 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-lg bg-[#155EEF] px-2.5 py-1 text-xs font-bold text-white">
                        {item.step}
                      </span>
                      <Icon className="w-5 h-5 text-[#155EEF]" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-[#0B1B3A]">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. DOORSTEP SERVICE SECTION */}
        <DoorstepRequestSection
          headline={settings.doorstep_headline}
          description={settings.doorstep_description}
          services={services}
          locations={doorstepLocations}
          whatsappNumber={settings.whatsapp_number}
        />

        {/* 6. WHY CHOOSE IRISH DIGITAL */}
        <section id="why-choose-us" className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
              <span className="inline-block rounded-full bg-[#155EEF]/10 px-3.5 py-1 text-xs font-semibold text-[#155EEF]">
                Why Choose Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1B3A] tracking-tight">
                Why Choose IRISH Digital
              </h2>
              <p className="text-slate-600 text-base">
                Reliable digital assistance built around clarity, transparent pricing, and human
                support.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {WHY_CHOOSE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs hover:border-[#155EEF]/30 hover:shadow-sm transition-all"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#F5F8FF] text-[#155EEF] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-[#0B1B3A] mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. CUSTOMER ENQUIRY SECTION */}
        <CustomerEnquirySection
          categories={categories}
          services={services}
          settings={settings}
        />

        {/* 8. FAQ SECTION */}
        <section id="faq" className="py-16 sm:py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10 space-y-2.5">
              <span className="inline-block rounded-full bg-[#155EEF]/10 px-3.5 py-1 text-xs font-semibold text-[#155EEF]">
                Frequently Asked Questions
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1B3A] tracking-tight">
                Clear Answers Before You Apply
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Learn about pricing, required documents, doorstep availability, and how application
                processing depends on the relevant authority.
              </p>
            </div>

            <FaqAccordion items={faqs} />
          </div>
        </section>
      </main>

      {/* 9. FOOTER */}
      <SiteFooter settings={settings} categories={categories} />
    </>
  );
}
