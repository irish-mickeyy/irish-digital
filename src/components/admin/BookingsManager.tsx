"use client";

import React, { useMemo, useState } from "react";
import { Download, MessageCircle, Phone, Search, Trash2 } from "lucide-react";
import type { BookingRecord, BookingStatus } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const BOOKING_STATUSES: BookingStatus[] = [
  "New Request",
  "Contacted",
  "Documents Pending",
  "In Progress",
  "Completed",
  "Cancelled",
];

export function BookingsManager({
  bookings,
  onRefresh,
}: {
  bookings: BookingRecord[];
  onRefresh: () => Promise<void>;
}) {
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftStatus, setDraftStatus] = useState<BookingStatus>("New Request");
  const [draftPublicNote, setDraftPublicNote] = useState("");
  const [draftInternalNotes, setDraftInternalNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings.filter((b) => {
      if (statusFilter !== "ALL" && b.status !== statusFilter) return false;
      if (!q) return true;
      return (
        b.request_id.toLowerCase().includes(q) ||
        b.customer_name.toLowerCase().includes(q) ||
        b.mobile_number.includes(q) ||
        b.service_title.toLowerCase().includes(q) ||
        b.city_location.toLowerCase().includes(q)
      );
    });
  }, [bookings, statusFilter, search]);

  function startEdit(b: BookingRecord) {
    setEditingId(b.id);
    setDraftStatus(b.status);
    setDraftPublicNote(b.public_status_note);
    setDraftInternalNotes(b.internal_notes);
  }

  async function saveUpdate(id: string) {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: draftStatus,
          public_status_note: draftPublicNote,
          internal_notes: draftInternalNotes,
        }),
      });
      if (res.ok) {
        setEditingId(null);
        await onRefresh();
      }
    } finally {
      setSaving(false);
    }
  }

  async function removeBooking(id: string, requestId: string) {
    if (!confirm(`Delete booking ${requestId}? This cannot be undone.`)) return;
    const res = await fetch(`/api/admin/bookings/${id}`, { method: "DELETE" });
    if (res.ok) await onRefresh();
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Request ID, name, mobile, city..."
              className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-sm focus:border-[#155EEF] focus:outline-none"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
          >
            <option value="ALL">All Statuses ({bookings.length})</option>
            {BOOKING_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <a
          href={`/api/admin/bookings/export?status=${encodeURIComponent(statusFilter)}`}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0B1B3A] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#142C5E]"
        >
          <Download className="w-4 h-4" />
          <span>Export CSV</span>
        </a>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center text-sm text-slate-500">
          No booking requests match the current filter.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((b) => {
            const isEditing = editingId === b.id;
            return (
              <div
                key={b.id}
                className="rounded-2xl bg-white border border-slate-200 p-5 shadow-2xs space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-[#155EEF] text-sm">{b.request_id}</span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-[#0B1B3A]">
                        {b.status}
                      </span>
                      <span className="rounded-full bg-cyan-50 px-2.5 py-0.5 text-xs font-medium text-cyan-800 capitalize">
                        {b.service_mode}
                      </span>
                    </div>
                    <h3 className="font-bold text-[#0B1B3A]">{b.service_title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600">
                      <strong>{b.customer_name}</strong> · {b.mobile_number} · {b.city_location}
                      {b.address_summary ? ` (${b.address_summary})` : ""}
                    </p>
                    {(b.preferred_date || b.customer_notes) && (
                      <p className="text-xs text-slate-500">
                        {b.preferred_date && `Preferred: ${b.preferred_date} ${b.preferred_time_slot} · `}
                        {b.customer_notes}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={buildWhatsAppUrl(
                        b.mobile_number,
                        `Hello ${b.customer_name}, regarding your IRISH Digital request ${b.request_id} (${b.service_title}): `
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={`tel:+91${b.mobile_number}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-50 border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => (isEditing ? setEditingId(null) : startEdit(b))}
                      className="rounded-lg bg-[#155EEF] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#114ED0]"
                    >
                      {isEditing ? "Cancel" : "Manage"}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeBooking(b.id, b.request_id)}
                      className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                      title="Delete booking"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {isEditing && (
                  <div className="pt-3 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-3 bg-[#F5F8FF] p-4 rounded-xl">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Update Status
                      </label>
                      <select
                        value={draftStatus}
                        onChange={(e) => setDraftStatus(e.target.value as BookingStatus)}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                      >
                        {BOOKING_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Public Note (Visible on Track Request)
                      </label>
                      <input
                        type="text"
                        value={draftPublicNote}
                        onChange={(e) => setDraftPublicNote(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Internal Admin Notes (Private)
                      </label>
                      <input
                        type="text"
                        value={draftInternalNotes}
                        onChange={(e) => setDraftInternalNotes(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="md:col-span-3 flex justify-end">
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => saveUpdate(b.id)}
                        className="rounded-lg bg-[#155EEF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#114ED0] disabled:opacity-60"
                      >
                        {saving ? "Saving..." : "Save Changes"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
