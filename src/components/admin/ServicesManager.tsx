"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Edit3, ExternalLink, Plus, Trash2 } from "lucide-react";
import type { ServiceCategory, ServiceItem } from "@/lib/types";

interface ServiceFormState {
  id?: string;
  category_id: string;
  slug: string;
  title: string;
  short_description: string;
  full_description: string;
  eligibility: string;
  required_documents_text: string;
  application_process_text: string;
  expected_processing: string;
  assistance_fee_inr: number;
  govt_fee_inr: string;
  govt_fee_note: string;
  disclaimers_text: string;
  doorstep_available: boolean;
  is_popular: boolean;
  is_published: boolean;
  sort_order: number;
}

function toLines(arr: string[]): string {
  return arr.join("\n");
}

function fromLines(text: string): string[] {
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}

export function ServicesManager({
  services,
  categories,
  onRefresh,
}: {
  services: ServiceItem[];
  categories: ServiceCategory[];
  onRefresh: () => Promise<void>;
}) {
  const [editing, setEditing] = useState<ServiceFormState | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function openNew() {
    setError(null);
    setEditing({
      category_id: categories[0]?.id ?? "",
      slug: "",
      title: "",
      short_description: "",
      full_description: "",
      eligibility: "",
      required_documents_text:
        "Valid supporting identity/address proof (verify against official portal)",
      application_process_text:
        "Book service online or doorstep\nVerify document checklist with specialist\nGuided portal submission",
      expected_processing: "Depends on the relevant authority.",
      assistance_fee_inr: 149,
      govt_fee_inr: "",
      govt_fee_note: "Official portal fees are separate and paid at actuals.",
      disclaimers_text:
        "IRISH Digital is a private digital assistance service and not a government department.",
      doorstep_available: true,
      is_popular: false,
      is_published: true,
      sort_order: services.length + 1,
    });
  }

  function openEdit(s: ServiceItem) {
    setError(null);
    setEditing({
      id: s.id,
      category_id: s.category_id,
      slug: s.slug,
      title: s.title,
      short_description: s.short_description,
      full_description: s.full_description,
      eligibility: s.eligibility,
      required_documents_text: toLines(s.required_documents),
      application_process_text: toLines(s.application_process),
      expected_processing: s.expected_processing,
      assistance_fee_inr: s.assistance_fee_inr,
      govt_fee_inr: s.govt_fee_inr === null ? "" : String(s.govt_fee_inr),
      govt_fee_note: s.govt_fee_note,
      disclaimers_text: toLines(s.disclaimers),
      doorstep_available: s.doorstep_available,
      is_popular: s.is_popular,
      is_published: s.is_published,
      sort_order: s.sort_order,
    });
  }

  async function saveService(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setError(null);
    setSaving(true);

    const existingFaqs =
      editing.id ? services.find((s) => s.id === editing.id)?.faqs ?? [] : [];

    const payload = {
      category_id: editing.category_id,
      slug: editing.slug.trim().toLowerCase(),
      title: editing.title.trim(),
      short_description: editing.short_description.trim(),
      full_description: editing.full_description.trim(),
      eligibility: editing.eligibility.trim(),
      required_documents: fromLines(editing.required_documents_text),
      application_process: fromLines(editing.application_process_text),
      expected_processing: editing.expected_processing.trim(),
      assistance_fee_inr: Number(editing.assistance_fee_inr),
      govt_fee_inr: editing.govt_fee_inr === "" ? null : Number(editing.govt_fee_inr),
      govt_fee_note: editing.govt_fee_note.trim(),
      disclaimers: fromLines(editing.disclaimers_text),
      faqs: existingFaqs,
      doorstep_available: editing.doorstep_available,
      is_popular: editing.is_popular,
      is_published: editing.is_published,
      sort_order: Number(editing.sort_order),
    };

    try {
      const url = editing.id
        ? `/api/admin/services/${editing.id}`
        : "/api/admin/services";
      const res = await fetch(url, {
        method: editing.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Failed to save service.");
      } else {
        setEditing(null);
        await onRefresh();
      }
    } catch {
      setError("Network error while saving service.");
    } finally {
      setSaving(false);
    }
  }

  async function togglePublished(s: ServiceItem) {
    const res = await fetch(`/api/admin/services/${s.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        category_id: s.category_id,
        slug: s.slug,
        title: s.title,
        short_description: s.short_description,
        full_description: s.full_description,
        eligibility: s.eligibility,
        required_documents: s.required_documents,
        application_process: s.application_process,
        expected_processing: s.expected_processing,
        assistance_fee_inr: s.assistance_fee_inr,
        govt_fee_inr: s.govt_fee_inr,
        govt_fee_note: s.govt_fee_note,
        disclaimers: s.disclaimers,
        faqs: s.faqs,
        doorstep_available: s.doorstep_available,
        is_popular: s.is_popular,
        is_published: !s.is_published,
        sort_order: s.sort_order,
      }),
    });
    if (res.ok) await onRefresh();
  }

  async function removeService(id: string, title: string) {
    if (!confirm(`Delete service "${title}"?`)) return;
    const res = await fetch(`/api/admin/services/${id}`, { method: "DELETE" });
    if (res.ok) await onRefresh();
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#0B1B3A]">
            Manage Services & Pricing ({services.length})
          </h2>
          <p className="text-xs text-slate-500">
            Edit prices, availability, document checklists, disclaimers, and publish status.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#155EEF] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#114ED0]"
        >
          <Plus className="w-4 h-4" />
          <span>Add Service</span>
        </button>
      </div>

      {editing && (
        <form
          onSubmit={saveService}
          className="rounded-2xl bg-white border-2 border-[#155EEF]/30 p-6 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-[#0B1B3A]">
              {editing.id ? `Edit Service: ${editing.title}` : "Create New Digital Service"}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Category *</label>
              <select
                required
                value={editing.category_id}
                onChange={(e) => setEditing({ ...editing, category_id: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Title *</label>
              <input
                type="text"
                required
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                URL Slug * (lowercase-hyphens)
              </label>
              <input
                type="text"
                required
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                placeholder="e.g., passport-assistance"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Short Description *
              </label>
              <textarea
                required
                rows={2}
                value={editing.short_description}
                onChange={(e) => setEditing({ ...editing, short_description: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Description *
              </label>
              <textarea
                required
                rows={2}
                value={editing.full_description}
                onChange={(e) => setEditing({ ...editing, full_description: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Assistance Fee (₹) *
              </label>
              <input
                type="number"
                required
                min={0}
                value={editing.assistance_fee_inr}
                onChange={(e) =>
                  setEditing({ ...editing, assistance_fee_inr: Number(e.target.value) })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Govt Fee (₹, optional)
              </label>
              <input
                type="number"
                min={0}
                value={editing.govt_fee_inr}
                onChange={(e) => setEditing({ ...editing, govt_fee_inr: e.target.value })}
                placeholder="Blank if varies"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Govt Fee Note
              </label>
              <input
                type="text"
                value={editing.govt_fee_note}
                onChange={(e) => setEditing({ ...editing, govt_fee_note: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Eligibility
              </label>
              <input
                type="text"
                value={editing.eligibility}
                onChange={(e) => setEditing({ ...editing, eligibility: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Expected Processing Info *
              </label>
              <input
                type="text"
                required
                value={editing.expected_processing}
                onChange={(e) => setEditing({ ...editing, expected_processing: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Required Documents (One per line)
              </label>
              <textarea
                rows={4}
                value={editing.required_documents_text}
                onChange={(e) =>
                  setEditing({ ...editing, required_documents_text: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Application Process Steps (One per line)
              </label>
              <textarea
                rows={4}
                value={editing.application_process_text}
                onChange={(e) =>
                  setEditing({ ...editing, application_process_text: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Disclaimers (One per line)
              </label>
              <textarea
                rows={4}
                value={editing.disclaimers_text}
                onChange={(e) => setEditing({ ...editing, disclaimers_text: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-semibold text-slate-700">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={editing.is_published}
                onChange={(e) => setEditing({ ...editing, is_published: e.target.checked })}
              />
              <span>Published (Visible on Site)</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={editing.doorstep_available}
                onChange={(e) => setEditing({ ...editing, doorstep_available: e.target.checked })}
              />
              <span>Doorstep Support Eligible</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={editing.is_popular}
                onChange={(e) => setEditing({ ...editing, is_popular: e.target.checked })}
              />
              <span>Mark as Popular</span>
            </label>
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-2">
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#155EEF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#114ED0] disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Service"}
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((s) => (
          <div
            key={s.id}
            className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between gap-3"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold uppercase text-[#155EEF]">
                    {s.category_name}
                  </span>
                  <h3 className="font-bold text-[#0B1B3A]">{s.title}</h3>
                </div>
                <span className="font-bold text-[#0B1B3A] text-sm">₹{s.assistance_fee_inr}</span>
              </div>
              <p className="text-xs text-slate-600 mt-1">{s.short_description}</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => togglePublished(s)}
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    s.is_published
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {s.is_published ? "Published" : "Draft"}
                </button>
                {s.is_popular && (
                  <span className="rounded-full bg-cyan-50 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-800">
                    Popular
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={`/services/${s.slug}`}
                  target="_blank"
                  className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
                  title="Preview page"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => openEdit(s)}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#F5F8FF] border border-[#155EEF]/20 px-2.5 py-1.5 text-xs font-semibold text-[#155EEF]"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => removeService(s.id, s.title)}
                  className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                  title="Delete service"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
