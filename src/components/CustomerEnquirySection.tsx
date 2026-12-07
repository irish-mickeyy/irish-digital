"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, Mail, MessageCircle, Phone, Send } from "lucide-react";
import type { ContactMethod, ServiceCategory, ServiceItem, SiteSettings } from "@/lib/types";
import { buildEnquiryWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

interface CustomerEnquirySectionProps {
  categories: ServiceCategory[];
  services: ServiceItem[];
  settings: SiteSettings;
}

export function CustomerEnquirySection({
  categories,
  services,
  settings,
}: CustomerEnquirySectionProps) {
  const [customerName, setCustomerName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [serviceCategory, setServiceCategory] = useState(categories[0]?.name ?? "");
  const [serviceName, setServiceName] = useState(services[0]?.title ?? "");
  const [cityLocation, setCityLocation] = useState("");
  const [preferredContactMethod, setPreferredContactMethod] =
    useState<ContactMethod>("WhatsApp");
  const [enquiryDetails, setEnquiryDetails] = useState("");
  const [consentGiven, setConsentGiven] = useState(false);
  const [websiteUrl, setWebsiteUrl] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const filteredServices = useMemo(() => {
    const matches = services.filter((s) => s.category_name === serviceCategory);
    return matches.length > 0 ? matches : services;
  }, [services, serviceCategory]);

  function handleCategoryChange(newCat: string) {
    setServiceCategory(newCat);
    const firstMatch = services.find((s) => s.category_name === newCat);
    if (firstMatch) {
      setServiceName(firstMatch.title);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          mobile_number: mobileNumber,
          email,
          service_category: serviceCategory,
          service_name: serviceName,
          city_location: cityLocation,
          preferred_contact_method: preferredContactMethod,
          enquiry_details: enquiryDetails,
          consent_given: consentGiven,
          website_url: websiteUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Unable to submit enquiry.");
      } else {
        setSubmittedRef(data.enquiry.reference_id);
      }
    } catch {
      setError("Network error while sending enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    buildEnquiryWhatsAppMessage({
      customerName: customerName || undefined,
      serviceCategory: serviceCategory || undefined,
      serviceName: serviceName || undefined,
      cityLocation: cityLocation || undefined,
      enquiryDetails: enquiryDetails || undefined,
      referenceId: submittedRef ?? undefined,
    })
  );

  return (
    <section id="enquiry" className="py-16 sm:py-20 bg-[#F5F8FF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Support Details */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block rounded-full bg-[#155EEF]/10 px-3.5 py-1 text-xs font-semibold text-[#155EEF]">
              Customer Enquiry & Guidance
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1B3A] tracking-tight">
              Have a Question or Need Help Choosing a Service?
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Submit an enquiry below and our team will reach out via your preferred channel—or
              start a conversation directly on WhatsApp.
            </p>

            <div className="space-y-3">
              <div className="rounded-2xl bg-white border border-slate-200/80 p-4 flex items-center gap-3.5 shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-[#F5F8FF] text-[#155EEF] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase">Support Phone</p>
                  <p className="text-sm font-semibold text-[#0B1B3A]">{settings.support_phone}</p>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200/80 p-4 flex items-center gap-3.5 shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-[#F5F8FF] text-[#155EEF] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase">Email</p>
                  <p className="text-sm font-semibold text-[#0B1B3A]">{settings.support_email}</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-blue-50/70 border border-blue-200/70 p-4 text-xs text-slate-700 leading-relaxed">
              <strong className="text-[#0B1B3A]">Privacy First:</strong> Do not enter Aadhaar
              numbers, PAN numbers, passwords, or OTPs in this enquiry form. Share only basic
              contact details and what service you need help with.
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm">
              {submittedRef ? (
                <div className="py-6 text-center space-y-5">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-[#0B1B3A]">
                      Enquiry Recorded Successfully
                    </h3>
                    <p className="text-sm text-slate-600">
                      Reference ID: <strong className="text-[#155EEF]">{submittedRef}</strong>. Our
                      team will contact you via <strong>{preferredContactMethod}</strong>.
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Continue on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setEnquiryDetails("");
                      }}
                      className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                  <p className="text-xs text-slate-500">
                    Note: Clicking WhatsApp opens the chat window with your pre-filled details; the
                    message is sent only when you press Send in WhatsApp.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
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
                        Customer Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#155EEF] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        placeholder="10-digit Indian mobile"
                        className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#155EEF] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Email (Optional)
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#155EEF] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        City or Location *
                      </label>
                      <input
                        type="text"
                        required
                        value={cityLocation}
                        onChange={(e) => setCityLocation(e.target.value)}
                        placeholder="e.g., Mohali, Ludhiana, Amritsar"
                        className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#155EEF] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Service Category *
                      </label>
                      <select
                        required
                        value={serviceCategory}
                        onChange={(e) => handleCategoryChange(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#155EEF] focus:outline-none"
                      >
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.name}>
                            {cat.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Service Name *
                      </label>
                      <select
                        required
                        value={serviceName}
                        onChange={(e) => setServiceName(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#155EEF] focus:outline-none"
                      >
                        {filteredServices.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="General / Other Digital Assistance">
                          General / Other Digital Assistance
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Preferred Contact Method *
                    </label>
                    <div className="grid grid-cols-3 gap-2.5">
                      {(["WhatsApp", "Phone Call", "Email"] as ContactMethod[]).map((method) => (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setPreferredContactMethod(method)}
                          className={`rounded-xl border px-3 py-2 text-xs sm:text-sm font-medium transition-colors ${
                            preferredContactMethod === method
                              ? "border-[#155EEF] bg-[#155EEF]/10 text-[#155EEF]"
                              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Enquiry Details *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={enquiryDetails}
                      onChange={(e) => setEnquiryDetails(e.target.value)}
                      placeholder="Briefly describe the assistance you need (please avoid sharing sensitive ID numbers or OTPs)..."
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
                      I consent to IRISH Digital contacting me regarding this enquiry in accordance
                      with the Privacy Policy.
                    </span>
                  </label>

                  {error && (
                    <p className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700">
                      {error}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#155EEF] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#114ED0] disabled:opacity-60 transition-colors"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>{submitting ? "Sending..." : "Submit Enquiry"}</span>
                    </button>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-600/30 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-100 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Book Through WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
