import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getCategories, getSiteSettings } from "@/lib/db";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export function LegalPageShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const settings = getSiteSettings();
  const categories = getCategories(false);

  return (
    <>
      <SiteHeader whatsappNumber={settings.whatsapp_number} />
      <main className="flex-1 bg-[#F5F8FF] pb-16">
        <section className="bg-[#0B1B3A] text-white py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-[#00C6E8]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <h1 className="text-3xl font-bold">{title}</h1>
            <p className="text-sm text-slate-300">{subtitle}</p>
          </div>
        </section>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
            {children}
          </div>
        </article>
      </main>
      <SiteFooter settings={settings} categories={categories} />
    </>
  );
}
