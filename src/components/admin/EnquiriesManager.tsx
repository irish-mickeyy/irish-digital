"use client";

import React, { useState } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import type { EnquiryRecord, EnquiryStatus } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const ENQUIRY_STATUSES: EnquiryStatus[] = ["New", "Contacted", "Resolved", "Archived"];

export function EnquiriesManager({
  enquiries,
  onRefresh,
}: {
  enquiries: EnquiryRecord[];
  onRefresh: () => Promise<void>;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [status, setStatus] = useState<EnquiryStatus>("New");
  const [internalNotes, setInternalNotes] = useState("");
  const [saving, setSaving] = useState(false);

  function startEdit(e: EnquiryRecord) {
    setEditingId(e.id);
    setStatus(e.status);
    setInternalNotes(e.internal_notes);
  }

  async function save(id: string) {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, internal_notes: internalNotes }),
      });
      if (res.ok) {
        setEditingId(null);
        await onRefresh();
      }
    } finally {
      setSaving(false);
    }
  }

  if (enquiries.length === 0) {
    return (
      <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center text-sm text-slate-500">
        No customer enquiries received yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {enquiries.map((enq) => {
        const isEditing = editingId === enq.id;
        return (
          <div
            key={enq.id}
            className="rounded-2xl bg-white border border-slate-200 p-5 shadow-2xs space-y-3"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-[#155EEF] text-sm">{enq.reference_id}</span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-[#0B1B3A]">
                    {enq.status}
                  </span>
                  <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs text-[#155EEF]">
                    Prefers: {enq.preferred_contact_method}
                  </span>
                </div>
                <p className="font-bold text-[#0B1B3A]">
                  {enq.customer_name} · {enq.mobile_number} · {enq.city_location}
                </p>
                <p className="text-xs font-medium text-slate-600">
                  {enq.service_category} → {enq.service_name}
                </p>
                <p className="text-sm text-slate-700 bg-slate-50 rounded-xl p-3 mt-2">
                  {enq.enquiry_details}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={buildWhatsAppUrl(
                    enq.mobile_number,
                    `Hello ${enq.customer_name}, responding to your IRISH Digital enquiry ${enq.reference_id} regarding ${enq.service_name}: `
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 text-xs font-semibold text-emerald-700"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`tel:+91${enq.mobile_number}`}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-50 border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call</span>
                </a>
                {enq.email && (
                  <a
                    href={`mailto:${enq.email}`}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-50 border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => (isEditing ? setEditingId(null) : startEdit(enq))}
                  className="rounded-lg bg-[#155EEF] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  {isEditing ? "Cancel" : "Update"}
                </button>
              </div>
            </div>

            {isEditing && (
              <div className="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#F5F8FF] p-4 rounded-xl">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as EnquiryStatus)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                  >
                    {ENQUIRY_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Internal Notes
                  </label>
                  <input
                    type="text"
                    value={internalNotes}
                    onChange={(e) => setInternalNotes(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                  />
                </div>
                <div className="sm:col-span-3 flex justify-end">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => save(enq.id)}
                    className="rounded-lg bg-[#155EEF] px-4 py-2 text-xs font-semibold text-white"
                  >
                    {saving ? "Saving..." : "Save Enquiry"}
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
