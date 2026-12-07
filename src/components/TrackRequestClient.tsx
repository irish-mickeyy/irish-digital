"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  MessageCircle,
  Search,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import type { BookingStatus, PublicTrackedBooking } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const STATUS_STEPS: BookingStatus[] = [
  "New Request",
  "Contacted",
  "Documents Pending",
  "In Progress",
  "Completed",
];

const STATUS_STYLES: Record<BookingStatus, string> = {
  "New Request": "bg-blue-50 text-blue-700 border-blue-200",
  Contacted: "bg-cyan-50 text-cyan-800 border-cyan-200",
  "Documents Pending": "bg-amber-50 text-amber-800 border-amber-200",
  "In Progress": "bg-indigo-50 text-indigo-700 border-indigo-200",
  Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Cancelled: "bg-rose-50 text-rose-700 border-rose-200",
};

export function TrackRequestClient({
  initialRequestId = "",
  whatsappNumber,
  supportPhone,
}: {
  initialRequestId?: string;
  whatsappNumber: string;
  supportPhone: string;
}) {
  const [requestId, setRequestId] = useState(initialRequestId);
  const [mobileVerification, setMobileVerification] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PublicTrackedBooking | null>(null);

  async function handleTrack(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);

    try {
      const res = await fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          request_id: requestId.trim().toUpperCase(),
          mobile_verification: mobileVerification.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Unable to locate booking.");
      } else {
        setResult(data.booking);
      }
    } catch {
      setError("Network error while checking status.");
    } finally {
      setLoading(false);
    }
  }

  const activeIndex = result ? STATUS_STEPS.indexOf(result.status) : -1;

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Search Card */}
      <form
        onSubmit={handleTrack}
        className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5"
      >
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-[#0B1B3A]">
            Verify & Track Your Service Request
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Enter your unique Request ID and the last 4 digits (or full 10 digits) of your
            registered mobile number.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Request ID *
            </label>
            <input
              type="text"
              required
              value={requestId}
              onChange={(e) => setRequestId(e.target.value.toUpperCase())}
              placeholder="e.g., IRISH-20261207-A1B2"
              className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-4 py-3 text-sm font-medium uppercase focus:bg-white focus:border-[#155EEF] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Mobile Verification (Last 4 or Full 10 Digits) *
            </label>
            <input
              type="tel"
              required
              value={mobileVerification}
              onChange={(e) => setMobileVerification(e.target.value)}
              placeholder="e.g., 3210 or 9876543210"
              className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-4 py-3 text-sm focus:bg-white focus:border-[#155EEF] focus:outline-none"
            />
          </div>
        </div>

        {error && (
          <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs sm:text-sm font-medium text-red-700">
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-[#155EEF]" aria-hidden="true" />
            <span>Protected by mobile verification & rate limiting</span>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl bg-[#155EEF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#114ED0] disabled:opacity-60 transition-colors"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>{loading ? "Checking..." : "Track Request"}</span>
          </button>
        </div>
      </form>

      {/* Result Card */}
      {result && (
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6 animate-fade-up">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Request Reference
              </p>
              <h3 className="text-2xl font-extrabold text-[#0B1B3A]">{result.request_id}</h3>
              <p className="text-sm text-slate-600 mt-1">{result.service_title}</p>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold ${
                STATUS_STYLES[result.status]
              }`}
            >
              {result.status === "Cancelled" ? (
                <XCircle className="w-4 h-4" aria-hidden="true" />
              ) : result.status === "Completed" ? (
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Clock className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{result.status}</span>
            </span>
          </div>

          {/* Stepper (when not Cancelled) */}
          {result.status !== "Cancelled" && (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {STATUS_STEPS.map((step, idx) => {
                const reached = activeIndex >= idx;
                return (
                  <div
                    key={step}
                    className={`rounded-xl border p-3 text-center text-xs font-semibold transition-colors ${
                      reached
                        ? "border-[#155EEF] bg-[#F5F8FF] text-[#155EEF]"
                        : "border-slate-200 bg-slate-50 text-slate-400"
                    }`}
                  >
                    <span className="block text-[10px] uppercase mb-0.5">Step {idx + 1}</span>
                    <span>{step}</span>
                  </div>
                );
              })}
            </div>
          )}

          {result.public_status_note && (
            <div className="rounded-2xl bg-[#F5F8FF] border border-[#155EEF]/15 p-4 text-sm text-[#0B1B3A]">
              <p className="text-xs font-semibold text-[#155EEF] uppercase mb-1">
                Latest Update from IRISH Digital
              </p>
              <p>{result.public_status_note}</p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="rounded-xl bg-slate-50 p-4 space-y-1.5">
              <p className="text-xs font-semibold text-slate-500 uppercase">Applicant & Location</p>
              <p className="font-semibold text-[#0B1B3A]">{result.customer_name}</p>
              <p className="text-slate-600">{result.city_location}</p>
              <p className="text-xs text-slate-500 capitalize">
                Mode: {result.service_mode} assistance
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 space-y-1.5">
              <p className="text-xs font-semibold text-slate-500 uppercase">Fee Summary</p>
              <p className="text-slate-700">
                Assistance Fee: <strong>₹{result.assistance_fee_inr}</strong>
              </p>
              {result.doorstep_fee_inr > 0 && (
                <p className="text-slate-700">
                  Doorstep Visit Fee: <strong>₹{result.doorstep_fee_inr}</strong>
                </p>
              )}
              <p className="text-xs text-slate-500">
                Last updated: {new Date(result.updated_at).toLocaleString("en-IN")}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <p className="text-xs text-slate-500">Need help? Call {supportPhone}</p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={buildWhatsAppUrl(
                  whatsappNumber,
                  `Hello IRISH Digital, I am checking on Request ID: *${result.request_id}* (${result.service_title}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-700"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Support</span>
              </a>
              <Link
                href="/book"
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0B1B3A] hover:bg-slate-50"
              >
                New Booking
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
