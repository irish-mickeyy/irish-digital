"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Home, Search, Sparkles } from "lucide-react";
import type { ServiceCategory, ServiceItem } from "@/lib/types";
import { ServiceIcon } from "./ServiceIcon";

interface ServiceCatalogBrowserProps {
  categories: ServiceCategory[];
  services: ServiceItem[];
  initialCategorySlug?: string;
  compactPopularMode?: boolean;
}

export function ServiceCatalogBrowser({
  categories,
  services,
  initialCategorySlug = "all",
  compactPopularMode = false,
}: ServiceCatalogBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategorySlug);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllInCompact, setShowAllInCompact] = useState(false);

  const categoryIconMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const c of categories) {
      map.set(c.id, c.icon_name);
    }
    return map;
  }, [categories]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return services.filter((svc) => {
      const catMatch =
        selectedCategory === "all" || svc.category_slug === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        svc.title.toLowerCase().includes(q) ||
        svc.short_description.toLowerCase().includes(q) ||
        (svc.category_name ?? "").toLowerCase().includes(q)
      );
    });
  }, [services, selectedCategory, searchQuery]);

  const isFiltering = selectedCategory !== "all" || searchQuery.trim().length > 0;
  const visibleServices =
    compactPopularMode && !isFiltering && !showAllInCompact
      ? filtered.filter((s) => s.is_popular).slice(0, 9)
      : filtered;

  return (
    <div className="space-y-8">
      {/* Search + Category Filter Controls */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="relative">
          <Search
            className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search services (e.g., PAN card, Aadhaar, Driving Licence, Scholarship, Resume)..."
            aria-label="Search digital services"
            className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] pl-11 pr-4 py-3 text-sm text-[#0B1B3A] placeholder:text-slate-400 focus:bg-white focus:border-[#155EEF] focus:outline-none transition-colors"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Service categories">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
              selectedCategory === "all"
                ? "bg-[#155EEF] text-white shadow-xs"
                : "bg-[#F5F8FF] text-slate-700 hover:bg-blue-100/70"
            }`}
          >
            All Services ({services.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                selectedCategory === cat.slug
                  ? "bg-[#155EEF] text-white shadow-xs"
                  : "bg-[#F5F8FF] text-slate-700 hover:bg-blue-100/70"
              }`}
            >
              <ServiceIcon name={cat.icon_name} className="w-3.5 h-3.5" />
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      {visibleServices.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-3">
          <p className="text-base font-semibold text-[#0B1B3A]">
            No matching services found for &ldquo;{searchQuery}&rdquo;
          </p>
          <p className="text-sm text-slate-600">
            Try clearing your search or submit a custom enquiry—our team assists with most online forms.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Reset Filters
            </button>
            <Link
              href="/contact"
              className="rounded-xl bg-[#155EEF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#114ED0]"
            >
              Ask About a Custom Form
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleServices.map((service) => {
            const iconName = categoryIconMap.get(service.category_id) ?? "FileText";
            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs hover:shadow-md hover:border-[#155EEF]/35 transition-all duration-200"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#F5F8FF] border border-[#155EEF]/15 flex items-center justify-center text-[#155EEF] group-hover:bg-[#155EEF] group-hover:text-white transition-colors">
                      <ServiceIcon name={iconName} className="w-5 h-5" />
                    </div>
                    <div className="flex flex-wrap justify-end gap-1.5">
                      <span className="rounded-full bg-[#F5F8FF] px-2.5 py-1 text-[11px] font-semibold text-[#155EEF]">
                        {service.category_name}
                      </span>
                      {service.is_popular && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-cyan-50 px-2.5 py-1 text-[11px] font-semibold text-cyan-800">
                          <Sparkles className="w-3 h-3" aria-hidden="true" />
                          Popular
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-[#0B1B3A] leading-snug mb-2 group-hover:text-[#155EEF] transition-colors">
                    <Link href={`/services/${service.slug}`}>{service.title}</Link>
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {service.short_description}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <div>
                      <span className="text-slate-500">Assistance Fee: </span>
                      <span className="font-bold text-[#0B1B3A]">
                        ₹{service.assistance_fee_inr}
                      </span>
                    </div>
                    {service.doorstep_available && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                        <Home className="w-3 h-3" aria-hidden="true" />
                        Doorstep Option
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs sm:text-sm font-semibold text-[#0B1B3A] hover:bg-[#F5F8FF] hover:border-[#155EEF]/30 transition-colors"
                    >
                      View Details
                    </Link>
                    <Link
                      href={`/book?service=${service.slug}`}
                      className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#155EEF] px-3 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#114ED0] transition-colors"
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {compactPopularMode && !isFiltering && filtered.length > visibleServices.length && (
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setShowAllInCompact(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#155EEF]/30 bg-white px-5 py-2.5 text-sm font-semibold text-[#155EEF] hover:bg-[#F5F8FF] transition-colors"
          >
            Show All {filtered.length} Services Here
          </button>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0B1B3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#132957] transition-colors"
          >
            <span>Browse Full Service Directory</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}
