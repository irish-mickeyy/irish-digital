"use client";

import React, { useCallback, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ClipboardList,
  Clock,
  ExternalLink,
  FolderKanban,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  MapPin,
  MessageSquare,
  Settings,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import type {
  BookingRecord,
  DashboardStats,
  DoorstepLocation,
  EnquiryRecord,
  FaqItem,
  ServiceCategory,
  ServiceItem,
  SiteSettings,
} from "@/lib/types";
import { BookingsManager } from "./BookingsManager";
import { EnquiriesManager } from "./EnquiriesManager";
import { ServicesManager } from "./ServicesManager";
import { CategoriesAndDoorstepManager } from "./CategoriesAndDoorstepManager";
import { FaqsAndSettingsManager } from "./FaqsAndSettingsManager";

type AdminTab = "overview" | "bookings" | "enquiries" | "services" | "categories" | "settings";

interface AdminDashboardClientProps {
  adminName: string;
  adminEmail: string;
  initialStats: DashboardStats;
  initialBookings: BookingRecord[];
  initialEnquiries: EnquiryRecord[];
  initialServices: ServiceItem[];
  initialCategories: ServiceCategory[];
  initialLocations: DoorstepLocation[];
  initialFaqs: FaqItem[];
  initialSettings: SiteSettings;
}

export function AdminDashboardClient({
  adminName,
  adminEmail,
  initialStats,
  initialBookings,
  initialEnquiries,
  initialServices,
  initialCategories,
  initialLocations,
  initialFaqs,
  initialSettings,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [stats, setStats] = useState(initialStats);
  const [bookings, setBookings] = useState(initialBookings);
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [services, setServices] = useState(initialServices);
  const [categories, setCategories] = useState(initialCategories);
  const [locations, setLocations] = useState(initialLocations);
  const [faqs, setFaqs] = useState(initialFaqs);
  const [settings, setSettings] = useState(initialSettings);

  const refreshAll = useCallback(async () => {
    const res = await fetch("/api/admin/overview", { cache: "no-store" });
    if (res.status === 401) {
      router.push("/admin/login");
      return;
    }
    const data = await res.json();
    if (data.ok) {
      setStats(data.stats);
      setBookings(data.bookings);
      setEnquiries(data.enquiries);
      setServices(data.services);
      setCategories(data.categories);
      setLocations(data.doorstepLocations);
      setFaqs(data.faqs);
      setSettings(data.settings);
    }
  }, [router]);

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const tabs: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] =
    [
      { id: "overview", label: "Overview", icon: LayoutDashboard },
      { id: "bookings", label: `Bookings (${bookings.length})`, icon: ClipboardList },
      { id: "enquiries", label: `Enquiries (${enquiries.length})`, icon: MessageSquare },
      { id: "services", label: `Services (${services.length})`, icon: FolderKanban },
      { id: "categories", label: "Categories & Doorstep", icon: MapPin },
      { id: "settings", label: "FAQs & Site Content", icon: Settings },
    ];

  return (
    <div className="min-h-screen bg-[#F5F8FF] flex flex-col">
      {/* Admin Header */}
      <header className="bg-[#0B1B3A] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BrandLogo variant="light" size="sm" />
            <span className="hidden sm:inline-block rounded-full bg-[#155EEF] px-2.5 py-0.5 text-[11px] font-semibold">
              Admin Console
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:block text-right text-xs">
              <p className="font-semibold text-white">{adminName}</p>
              <p className="text-slate-400">{adminEmail}</p>
            </div>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Site</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-500/20 border border-rose-400/30 px-3 py-1.5 text-xs font-semibold text-rose-200 hover:bg-rose-500/30"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1 overflow-x-auto pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? "bg-[#155EEF] text-white"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase text-slate-500">
                    Total Enquiries
                  </span>
                  <MessageSquare className="w-5 h-5 text-[#155EEF]" />
                </div>
                <p className="text-3xl font-extrabold text-[#0B1B3A] mt-2">
                  {stats.total_enquiries}
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase text-slate-500">
                    New Bookings
                  </span>
                  <ClipboardList className="w-5 h-5 text-[#00C6E8]" />
                </div>
                <p className="text-3xl font-extrabold text-[#155EEF] mt-2">
                  {stats.new_bookings}
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase text-slate-500">
                    Pending Requests
                  </span>
                  <Clock className="w-5 h-5 text-amber-600" />
                </div>
                <p className="text-3xl font-extrabold text-[#0B1B3A] mt-2">
                  {stats.pending_requests}
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase text-slate-500">
                    Completed Requests
                  </span>
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                </div>
                <p className="text-3xl font-extrabold text-emerald-700 mt-2">
                  {stats.completed_requests}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-[#0B1B3A]">Recent Bookings</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("bookings")}
                    className="text-xs font-semibold text-[#155EEF] hover:underline"
                  >
                    Manage All
                  </button>
                </div>
                {bookings.length === 0 ? (
                  <p className="text-sm text-slate-500">No bookings submitted yet.</p>
                ) : (
                  <ul className="space-y-2.5 text-sm">
                    {bookings.slice(0, 5).map((b) => (
                      <li
                        key={b.id}
                        className="flex items-center justify-between gap-3 border-b border-slate-100 last:border-0 pb-2"
                      >
                        <div>
                          <p className="font-semibold text-[#0B1B3A]">
                            {b.request_id} — {b.customer_name}
                          </p>
                          <p className="text-xs text-slate-500">{b.service_title}</p>
                        </div>
                        <span className="rounded-full bg-[#F5F8FF] px-2.5 py-0.5 text-xs font-semibold text-[#155EEF]">
                          {b.status}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-[#0B1B3A]">Catalog & Configuration Health</h2>
                  <HelpCircle className="w-4 h-4 text-slate-400" />
                </div>
                <div className="space-y-2.5 text-sm text-slate-700">
                  <p>
                    Published Services:{" "}
                    <strong>
                      {stats.published_services} / {stats.total_services}
                    </strong>
                  </p>
                  <p>
                    Active Categories:{" "}
                    <strong>{categories.filter((c) => c.is_active).length}</strong>
                  </p>
                  <p>
                    Doorstep Cities Enabled:{" "}
                    <strong>{locations.filter((l) => l.is_available).length}</strong>
                  </p>
                  <p>
                    Configured WhatsApp Number: <strong>{settings.whatsapp_number}</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "bookings" && (
          <BookingsManager bookings={bookings} onRefresh={refreshAll} />
        )}

        {activeTab === "enquiries" && (
          <EnquiriesManager enquiries={enquiries} onRefresh={refreshAll} />
        )}

        {activeTab === "services" && (
          <ServicesManager
            services={services}
            categories={categories}
            onRefresh={refreshAll}
          />
        )}

        {activeTab === "categories" && (
          <CategoriesAndDoorstepManager
            categories={categories}
            locations={locations}
            onRefresh={refreshAll}
          />
        )}

        {activeTab === "settings" && (
          <FaqsAndSettingsManager
            faqs={faqs}
            settings={settings}
            onRefresh={refreshAll}
          />
        )}
      </main>
    </div>
  );
}
