"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BadgeIndianRupee,
  CheckCircle2,
  Home,
  Laptop,
  MessageCircle,
  Search,
  ShieldCheck,
} from "lucide-react";
import type { DoorstepLocation, ServiceItem, ServiceMode, SiteSettings } from "@/lib/types";
import { buildBookingWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

interface BookingWizardProps {
  services: ServiceItem[];
  locations: DoorstepLocation[];
  settings: SiteSettings;
  initialServiceSlug?: string;
}

const TIME_SLOTS = [
  "Morning (9:30 AM – 12:30 PM)",
  "Afternoon (12:30 PM – 3:30 PM)",
  "Evening (3:30 PM – 6:30 PM)",
];

export function BookingWizard({
  services,
  locations,
  settings,
  initialServiceSlug,
}: BookingWizardProps) {
  const initialService =
    services.find((s) => s.slug === initialServiceSlug) ?? services[0];

  const [serviceId, setServiceId] = useState(initialService?.id ?? "");
  const [serviceMode, setServiceMode] = useState<ServiceMode>("online");
  const [cityLocation, setCityLocation] = useState(locations[0]?.city_name ?? "Mohali (SAS Nagar)");
  const [customCity, setCustomCity] = useState("");
  const [addressSummary, setAddressSummary] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTimeSlot, setPreferredTimeSlot] = useState(TIME_SLOTS[0]);
  const [customerName, setCustomerName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [customerNotes, setCustomerNotes] = useState("");
  const [consentGiven, setConsentGiven] = useState(false);
  const [websiteUrl, setWebsiteUrl] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    request_id: string;
    service_title: string;
    category_name: string;
    customer_name: string;
    city_location: string;
    service_mode: ServiceMode;
    assistance_fee_inr: number;
    doorstep_fee_inr: number;
    govt_fee_note: string;
    status: string;
  } | null>(null);

  const selectedService = useMemo(
    () => services.find((s) => s.id === serviceId) ?? services[0],
    [services, serviceId]
  );

  const selectedLocation = useMemo(
    () => locations.find((l) => l.city_name === cityLocation),
    [locations, cityLocation]
  );

  const canDoorstep =
    Boolean(selectedService?.doorstep_available) &&
    (selectedLocation ? selectedLocation.is_available : true);

  const doorstepFee =
    serviceMode === "doorstep" && canDoorstep
      ? selectedLocation?.doorstep_fee_inr ?? 149
      : 0;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const resolvedCity =
      cityLocation === "__custom__" ? customCity.trim() : cityLocation;

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: serviceId,
          customer_name: customerName,
          mobile_number: mobileNumber,
          email,
          city_location: resolvedCity,
          address_summary: addressSummary,
          service_mode: canDoorstep ? serviceMode : "online",
          preferred_date: preferredDate,
          preferred_time_slot: preferredTimeSlot,
          customer_notes: customerNotes,
          consent_given: consentGiven,
          website_url: websiteUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Unable to complete booking.");
      } else {
        setConfirmation(data.booking);
      }
    } catch {
      setError("Network error while submitting booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    const whatsappHref = buildWhatsAppUrl(
      settings.whatsapp_number,
      buildBookingWhatsAppMessage({
        requestId: confirmation.request_id,
        serviceTitle: confirmation.service_title,
        customerName: confirmation.customer_name,
        cityLocation: confirmation.city_location,
        serviceMode: confirmation.service_mode,
      })
    );

    return (
      <div className="max-w-2xl mx-auto rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            Status: {confirmation.status}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B3A]">
            Service Request Confirmed
          </h2>
          <p className="text-sm text-slate-600">
            Thank you, <strong>{confirmation.customer_name}</strong>. Please save your Request ID
            below to track progress anytime.
          </p>
        </div>

        <div className="rounded-2xl bg-[#F5F8FF] border border-[#155EEF]/25 p-5 space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Unique Request Reference ID
          </p>
          <p className="text-3xl font-extrabold text-[#155EEF] tracking-wide">
            {confirmation.request_id}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 p-5 text-left text-sm space-y-2.5">
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Service</span>
            <span className="font-semibold text-[#0B1B3A] text-right">
              {confirmation.service_title}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Assistance Mode</span>
            <span className="font-semibold text-[#0B1B3A] capitalize">
              {confirmation.service_mode === "doorstep"
                ? "Doorstep Assistance"
                : "Online Assistance"}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">City / Location</span>
            <span className="font-semibold text-[#0B1B3A]">{confirmation.city_location}</span>
          </div>
          <div className="flex justify-between gap-4 pt-2 border-t border-slate-100">
            <span className="text-slate-500">IRISH Digital Assistance Fee</span>
            <span className="font-semibold text-[#0B1B3A]">
              ₹{confirmation.assistance_fee_inr}
            </span>
          </div>
          {confirmation.doorstep_fee_inr > 0 && (
            <div className="flex justify-between gap-4">
              <span className="text-slate-500">Doorstep Visit Fee</span>
              <span className="font-semibold text-[#0B1B3A]">
                ₹{confirmation.doorstep_fee_inr}
              </span>
            </div>
          )}
          <div className="flex justify-between gap-4 font-bold text-[#155EEF]">
            <span>Total Assistance Estimate</span>
            <span>₹{confirmation.assistance_fee_inr + confirmation.doorstep_fee_inr}</span>
          </div>
          {confirmation.govt_fee_note && (
            <p className="text-xs text-slate-500 pt-1">{confirmation.govt_fee_note}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href={`/track?id=${encodeURIComponent(confirmation.request_id)}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#155EEF] px-5 py-3 text-sm font-semibold text-white hover:bg-[#114ED0]"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>Track This Request</span>
          </Link>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-600/30 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-100"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Send Reference on WhatsApp</span>
          </a>
        </div>
        <p className="text-xs text-slate-500">
          Support: {settings.support_phone} · {settings.support_email}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Main Form */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-8 rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-6"
      >
        <input
          type="text"
          name="website_url"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />

        {/* Step 1: Service & Mode */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-[#0B1B3A] border-b border-slate-100 pb-2">
            1. Select Service & Support Mode
          </h2>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Digital Service *
            </label>
            <select
              required
              value={serviceId}
              onChange={(e) => setServiceId(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-4 py-3 text-sm text-[#0B1B3A] focus:bg-white focus:border-[#155EEF] focus:outline-none"
            >
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.category_name} — {s.title} (₹{s.assistance_fee_inr})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setServiceMode("online")}
              className={`rounded-2xl border p-4 text-left transition-all ${
                serviceMode === "online" || !canDoorstep
                  ? "border-[#155EEF] bg-[#F5F8FF] ring-1 ring-[#155EEF]"
                  : "border-slate-200 bg-white hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm text-[#0B1B3A]">
                <Laptop className="w-4 h-4 text-[#155EEF]" aria-hidden="true" />
                <span>Online / Remote Assistance</span>
              </div>
              <p className="text-xs text-slate-600 mt-1">
                Guided support over phone & WhatsApp anywhere in Punjab. Zero visit fee.
              </p>
            </button>

            <button
              type="button"
              disabled={!selectedService?.doorstep_available}
              onClick={() => setServiceMode("doorstep")}
              className={`rounded-2xl border p-4 text-left transition-all disabled:opacity-50 ${
                serviceMode === "doorstep" && canDoorstep
                  ? "border-[#155EEF] bg-[#F5F8FF] ring-1 ring-[#155EEF]"
                  : "border-slate-200 bg-white hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm text-[#0B1B3A]">
                <Home className="w-4 h-4 text-[#155EEF]" aria-hidden="true" />
                <span>Doorstep Assistance</span>
              </div>
              <p className="text-xs text-slate-600 mt-1">
                Home visit in serviceable Punjab cities (location fee applies).
              </p>
            </button>
          </div>
        </div>

        {/* Step 2: Location & Schedule */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-[#0B1B3A] border-b border-slate-100 pb-2">
            2. Location & Preferred Schedule
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                City / Service Zone *
              </label>
              <select
                required
                value={cityLocation}
                onChange={(e) => setCityLocation(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#155EEF] focus:outline-none"
              >
                {locations.map((loc) => (
                  <option key={loc.id} value={loc.city_name}>
                    {loc.city_name}{" "}
                    {loc.is_available
                      ? `(Doorstep ₹${loc.doorstep_fee_inr})`
                      : "(Online Only)"}
                  </option>
                ))}
                <option value="__custom__">Other Town / Village in Punjab</option>
              </select>
            </div>

            {cityLocation === "__custom__" && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Enter Your Town / District *
                </label>
                <input
                  type="text"
                  required
                  value={customCity}
                  onChange={(e) => setCustomCity(e.target.value)}
                  placeholder="e.g., Bathinda, Hoshiarpur, Moga"
                  className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#155EEF] focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Preferred Date
              </label>
              <input
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                min={new Date().toISOString().slice(0, 10)}
                className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#155EEF] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Preferred Time Slot
              </label>
              <select
                value={preferredTimeSlot}
                onChange={(e) => setPreferredTimeSlot(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#155EEF] focus:outline-none"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {serviceMode === "doorstep" && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Locality / Sector / Landmark (for doorstep visit)
              </label>
              <input
                type="text"
                value={addressSummary}
                onChange={(e) => setAddressSummary(e.target.value)}
                placeholder="e.g., Sector 68, near main market"
                className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#155EEF] focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Step 3: Contact Details */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-[#0B1B3A] border-b border-slate-100 pb-2">
            3. Your Contact Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Applicant or contact person name"
                className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#155EEF] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                10-Digit Mobile Number *
              </label>
              <input
                type="tel"
                required
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                placeholder="e.g., 9876543210"
                className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#155EEF] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Email Address (Optional)
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#155EEF] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Additional Notes (Do NOT enter Aadhaar/PAN numbers, passwords, or OTPs)
            </label>
            <textarea
              rows={3}
              value={customerNotes}
              onChange={(e) => setCustomerNotes(e.target.value)}
              placeholder="Briefly describe your request (e.g., name spelling correction or student scholarship deadline)..."
              className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#155EEF] focus:outline-none"
            />
          </div>

          <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              required
              checked={consentGiven}
              onChange={(e) => setConsentGiven(e.target.checked)}
              className="mt-0.5 rounded border-slate-300 text-[#155EEF]"
            />
            <span>
              I agree to let IRISH Digital contact me regarding this service booking. I understand
              IRISH Digital is an independent assistance provider and approval depends on the
              relevant authority.
            </span>
          </label>
        </div>

        {error && (
          <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs sm:text-sm font-medium text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-[#155EEF] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-[#114ED0] disabled:opacity-60 transition-colors"
        >
          {submitting ? "Submitting Your Request..." : "Submit Service Booking"}
        </button>
      </form>

      {/* Right Summary Sidebar */}
      <aside className="lg:col-span-4 space-y-5">
        {selectedService && (
          <div className="rounded-3xl bg-white border border-slate-200/90 p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-[#155EEF] font-bold text-sm">
              <BadgeIndianRupee className="w-5 h-5" aria-hidden="true" />
              <span>Transparent Fee Summary</span>
            </div>
            <div className="space-y-2 text-sm">
              <p className="font-bold text-[#0B1B3A]">{selectedService.title}</p>
              <div className="flex justify-between text-slate-600">
                <span>Assistance Fee</span>
                <span className="font-semibold text-[#0B1B3A]">
                  ₹{selectedService.assistance_fee_inr}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Doorstep Visit Fee</span>
                <span className="font-semibold text-[#0B1B3A]">₹{doorstepFee}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-100 font-bold text-[#155EEF]">
                <span>Estimated Total</span>
                <span>₹{selectedService.assistance_fee_inr + doorstepFee}</span>
              </div>
            </div>
            <div className="rounded-xl bg-[#F5F8FF] p-3 text-xs text-slate-600 leading-relaxed">
              <strong className="text-[#0B1B3A]">Separate Govt/Portal Fee:</strong>{" "}
              {selectedService.govt_fee_note || "Payable separately at actuals if applicable."}
            </div>
          </div>
        )}

        <div className="rounded-3xl bg-[#0B1B3A] text-white p-6 space-y-3">
          <div className="flex items-center gap-2 font-semibold text-sm text-[#00C6E8]">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            <span>Your Data Safety</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Never share OTPs, passwords, or Aadhaar biometrics anywhere online. After booking, you
            will receive a unique Request ID to verify status on our Track Request page.
          </p>
        </div>
      </aside>
    </div>
  );
}
