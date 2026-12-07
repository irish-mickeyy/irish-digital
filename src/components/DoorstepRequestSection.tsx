"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Home,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import type { DoorstepLocation, ServiceItem } from "@/lib/types";
import { buildBookingWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

interface DoorstepRequestSectionProps {
  headline: string;
  description: string;
  services: ServiceItem[];
  locations: DoorstepLocation[];
  whatsappNumber: string;
}

const TIME_SLOTS = [
  "Morning (9:30 AM – 12:30 PM)",
  "Afternoon (12:30 PM – 3:30 PM)",
  "Evening (3:30 PM – 6:30 PM)",
];

export function DoorstepRequestSection({
  headline,
  description,
  services,
  locations,
  whatsappNumber,
}: DoorstepRequestSectionProps) {
  const doorstepServices = useMemo(
    () => services.filter((s) => s.doorstep_available),
    [services]
  );

  const [serviceId, setServiceId] = useState(doorstepServices[0]?.id ?? "");
  const [cityName, setCityName] = useState(
    locations.find((l) => l.is_available)?.city_name ?? locations[0]?.city_name ?? ""
  );
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTimeSlot, setPreferredTimeSlot] = useState(TIME_SLOTS[0]);
  const [customerName, setCustomerName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [addressSummary, setAddressSummary] = useState("");
  const [consentGiven, setConsentGiven] = useState(false);
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<{
    request_id: string;
    service_title: string;
    assistance_fee_inr: number;
    doorstep_fee_inr: number;
  } | null>(null);

  const selectedLocation = useMemo(
    () => locations.find((l) => l.city_name === cityName),
    [locations, cityName]
  );
  const selectedService = useMemo(
    () => doorstepServices.find((s) => s.id === serviceId),
    [doorstepServices, serviceId]
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: serviceId,
          customer_name: customerName,
          mobile_number: mobileNumber,
          email: "",
          city_location: cityName,
          address_summary: addressSummary,
          service_mode: selectedLocation?.is_available === false ? "online" : "doorstep",
          preferred_date: preferredDate,
          preferred_time_slot: preferredTimeSlot,
          customer_notes:
            selectedLocation?.is_available === false
              ? "Submitted via Doorstep section (city currently online-only)."
              : "Doorstep visit requested from homepage.",
          consent_given: consentGiven,
          website_url: websiteUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Unable to submit doorstep request.");
      } else {
        setConfirmed(data.booking);
      }
    } catch {
      setError("Network error while submitting request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="doorstep" className="py-16 sm:py-20 bg-[#0B1B3A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#00C6E8]/15 border border-[#00C6E8]/30 px-3.5 py-1 text-xs font-semibold text-[#00C6E8]">
              <Home className="w-3.5 h-3.5" aria-hidden="true" />
              Convenient Doorstep Support Across Punjab
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {headline}
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">{description}</p>

            {/* Location Availability Card */}
            <div className="rounded-2xl bg-white/5 border border-white/10 p-5 space-y-3">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#00C6E8]" aria-hidden="true" />
                Doorstep Coverage & Transparent Visit Fees
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                {locations.map((loc) => (
                  <li
                    key={loc.id}
                    className="flex items-start justify-between gap-3 border-b border-white/10 last:border-0 pb-2 last:pb-0"
                  >
                    <div>
                      <p className="font-medium text-white">{loc.city_name}</p>
                      <p className="text-xs text-slate-400">{loc.area_coverage}</p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        loc.is_available
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-slate-700 text-slate-300"
                      }`}
                    >
                      {loc.is_available ? `₹${loc.doorstep_fee_inr} visit fee` : "Online Only"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-start gap-2.5 text-xs text-slate-300">
              <ShieldCheck className="w-4 h-4 text-[#00C6E8] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Doorstep representatives assist with document checklists, form preparation, and
                guided portal support. Biometric tasks (such as Aadhaar biometrics or RTO tests)
                still require your visit to the authorized center.
              </p>
            </div>
          </div>

          {/* Right Interactive Booking Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white text-[#0B1B3A] p-6 sm:p-8 shadow-xl">
              {confirmed ? (
                <div className="space-y-5 text-center py-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-[#0B1B3A]">
                      Doorstep Request Submitted
                    </h3>
                    <p className="text-sm text-slate-600">
                      Save your Request ID below to track progress anytime. Our coordinator will
                      contact you to confirm the visit slot.
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F5F8FF] border border-[#155EEF]/20 p-4 inline-block">
                    <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                      Your Request ID
                    </p>
                    <p className="text-2xl font-bold text-[#155EEF] tracking-wide mt-0.5">
                      {confirmed.request_id}
                    </p>
                  </div>
                  <div className="text-sm text-slate-600 space-y-1">
                    <p>
                      Service: <strong className="text-[#0B1B3A]">{confirmed.service_title}</strong>
                    </p>
                    <p>
                      Estimated Assistance + Visit Fee:{" "}
                      <strong className="text-[#0B1B3A]">
                        ₹{confirmed.assistance_fee_inr + confirmed.doorstep_fee_inr}
                      </strong>{" "}
                      <span className="text-xs text-slate-500">
                        (₹{confirmed.assistance_fee_inr} service + ₹{confirmed.doorstep_fee_inr}{" "}
                        doorstep; govt fees separate)
                      </span>
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <Link
                      href={`/track?id=${encodeURIComponent(confirmed.request_id)}`}
                      className="rounded-xl bg-[#155EEF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#114ED0]"
                    >
                      Track Request
                    </Link>
                    <a
                      href={buildWhatsAppUrl(
                        whatsappNumber,
                        buildBookingWhatsAppMessage({
                          requestId: confirmed.request_id,
                          serviceTitle: confirmed.service_title,
                          customerName,
                          cityLocation: cityName,
                          serviceMode: "doorstep",
                        })
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-emerald-600/30 bg-emerald-50 px-5 py-2.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-100"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Share Reference on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setConfirmed(null)}
                      className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="text-xl font-bold text-[#0B1B3A]">
                      Request Doorstep Assistance
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      Select your service, Punjab location, and preferred date & time window.
                    </p>
                  </div>

                  {/* Honeypot field */}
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Select Service *
                      </label>
                      <select
                        required
                        value={serviceId}
                        onChange={(e) => setServiceId(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 py-2.5 text-sm text-[#0B1B3A] focus:bg-white focus:border-[#155EEF] focus:outline-none"
                      >
                        {doorstepServices.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.title} (₹{s.assistance_fee_inr})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        City / Location *
                      </label>
                      <select
                        required
                        value={cityName}
                        onChange={(e) => setCityName(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 py-2.5 text-sm text-[#0B1B3A] focus:bg-white focus:border-[#155EEF] focus:outline-none"
                      >
                        {locations.map((loc) => (
                          <option key={loc.id} value={loc.city_name}>
                            {loc.city_name}{" "}
                            {loc.is_available
                              ? `(Doorstep ₹${loc.doorstep_fee_inr})`
                              : "(Online Only)"}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {selectedLocation && (
                    <div
                      className={`rounded-xl p-3 text-xs flex flex-wrap items-center justify-between gap-2 ${
                        selectedLocation.is_available
                          ? "bg-[#F5F8FF] border border-[#155EEF]/15 text-slate-700"
                          : "bg-amber-50 border border-amber-200 text-amber-900"
                      }`}
                    >
                      <span>
                        {selectedLocation.is_available
                          ? `Doorstep available (${selectedLocation.estimated_visit_window}). Visit fee: ₹${selectedLocation.doorstep_fee_inr}`
                          : "Doorstep visits are not currently active here. Submitting will schedule priority Online Assistance (₹0 doorstep fee)."}
                      </span>
                      {selectedService && (
                        <span className="font-semibold text-[#0B1B3A]">
                          Total Assistance Estimate: ₹
                          {selectedService.assistance_fee_inr +
                            (selectedLocation.is_available ? selectedLocation.doorstep_fee_inr : 0)}
                        </span>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#155EEF]" aria-hidden="true" />
                          Preferred Date *
                        </span>
                      </label>
                      <input
                        type="date"
                        required
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        min={new Date().toISOString().slice(0, 10)}
                        className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 py-2.5 text-sm text-[#0B1B3A] focus:bg-white focus:border-[#155EEF] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#155EEF]" aria-hidden="true" />
                          Preferred Time Slot *
                        </span>
                      </label>
                      <select
                        required
                        value={preferredTimeSlot}
                        onChange={(e) => setPreferredTimeSlot(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 py-2.5 text-sm text-[#0B1B3A] focus:bg-white focus:border-[#155EEF] focus:outline-none"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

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
                        placeholder="e.g., Harpreet Singh"
                        className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 py-2.5 text-sm text-[#0B1B3A] focus:bg-white focus:border-[#155EEF] focus:outline-none"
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
                        className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 py-2.5 text-sm text-[#0B1B3A] focus:bg-white focus:border-[#155EEF] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Locality / Sector / Landmark (No sensitive ID numbers)
                    </label>
                    <input
                      type="text"
                      value={addressSummary}
                      onChange={(e) => setAddressSummary(e.target.value)}
                      placeholder="e.g., Phase 3B2, Sector 60, near Gurudwara Sahib"
                      className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 py-2.5 text-sm text-[#0B1B3A] focus:bg-white focus:border-[#155EEF] focus:outline-none"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={consentGiven}
                      onChange={(e) => setConsentGiven(e.target.checked)}
                      className="mt-0.5 rounded border-slate-300 text-[#155EEF] focus:ring-[#155EEF]"
                    />
                    <span>
                      I agree to be contacted by IRISH Digital regarding this doorstep assistance
                      request. I understand IRISH Digital is a private assistance service and not a
                      government department.
                    </span>
                  </label>

                  {error && (
                    <p className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-xl bg-[#155EEF] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#114ED0] disabled:opacity-60 transition-colors"
                  >
                    {submitting ? "Submitting Request..." : "Submit Doorstep Request"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
