"use client";

import React, { useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import type { FaqItem, SiteSettings } from "@/lib/types";

export function FaqsAndSettingsManager({
  faqs,
  settings,
  onRefresh,
}: {
  faqs: FaqItem[];
  settings: SiteSettings;
  onRefresh: () => Promise<void>;
}) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [siteDraft, setSiteDraft] = useState<SiteSettings>(settings);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsMsg, setSettingsMsg] = useState<string | null>(null);

  async function addFaq(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/faqs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question,
        answer,
        sort_order: faqs.length + 1,
        is_published: true,
      }),
    });
    if (res.ok) {
      setQuestion("");
      setAnswer("");
      await onRefresh();
    }
  }

  async function toggleFaq(f: FaqItem) {
    const res = await fetch(`/api/admin/faqs/${f.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...f, is_published: !f.is_published }),
    });
    if (res.ok) await onRefresh();
  }

  async function removeFaq(id: string) {
    const res = await fetch(`/api/admin/faqs/${id}`, { method: "DELETE" });
    if (res.ok) await onRefresh();
  }

  async function saveSiteSettings(e: React.FormEvent) {
    e.preventDefault();
    setSavingSettings(true);
    setSettingsMsg(null);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(siteDraft),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setSettingsMsg("Homepage & contact settings updated successfully.");
        await onRefresh();
      } else {
        setSettingsMsg(data.error ?? "Failed to update settings.");
      }
    } finally {
      setSavingSettings(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Site & Homepage Settings */}
      <form
        onSubmit={saveSiteSettings}
        className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 space-y-4"
      >
        <h2 className="text-lg font-bold text-[#0B1B3A]">
          Homepage Content, Contact Info & WhatsApp
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              WhatsApp Business Number (with 91) *
            </label>
            <input
              type="text"
              required
              value={siteDraft.whatsapp_number}
              onChange={(e) => setSiteDraft({ ...siteDraft, whatsapp_number: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Support Phone Display *
            </label>
            <input
              type="text"
              required
              value={siteDraft.support_phone}
              onChange={(e) => setSiteDraft({ ...siteDraft, support_phone: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Support Email *
            </label>
            <input
              type="email"
              required
              value={siteDraft.support_email}
              onChange={(e) => setSiteDraft({ ...siteDraft, support_email: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Business Hours *
            </label>
            <input
              type="text"
              required
              value={siteDraft.business_hours}
              onChange={(e) => setSiteDraft({ ...siteDraft, business_hours: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Office Address *
          </label>
          <input
            type="text"
            required
            value={siteDraft.office_address}
            onChange={(e) => setSiteDraft({ ...siteDraft, office_address: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Hero Headline (use newline for second line highlight) *
          </label>
          <textarea
            rows={2}
            required
            value={siteDraft.hero_headline}
            onChange={(e) => setSiteDraft({ ...siteDraft, hero_headline: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Hero Description *
          </label>
          <textarea
            rows={2}
            required
            value={siteDraft.hero_description}
            onChange={(e) => setSiteDraft({ ...siteDraft, hero_description: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Doorstep Section Headline & Description
          </label>
          <input
            type="text"
            required
            value={siteDraft.doorstep_headline}
            onChange={(e) => setSiteDraft({ ...siteDraft, doorstep_headline: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm mb-2"
          />
          <textarea
            rows={2}
            required
            value={siteDraft.doorstep_description}
            onChange={(e) => setSiteDraft({ ...siteDraft, doorstep_description: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Footer Legal Disclaimer
          </label>
          <textarea
            rows={2}
            required
            value={siteDraft.default_disclaimer}
            onChange={(e) => setSiteDraft({ ...siteDraft, default_disclaimer: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
          />
        </div>

        {settingsMsg && (
          <p className="rounded-xl bg-[#F5F8FF] border border-[#155EEF]/20 px-3 py-2 text-xs font-medium text-[#155EEF]">
            {settingsMsg}
          </p>
        )}

        <button
          type="submit"
          disabled={savingSettings}
          className="inline-flex items-center gap-2 rounded-xl bg-[#155EEF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#114ED0]"
        >
          <Save className="w-4 h-4" />
          <span>{savingSettings ? "Saving..." : "Save Site Settings"}</span>
        </button>
      </form>

      {/* FAQs */}
      <div className="lg:col-span-5 space-y-4">
        <h2 className="text-lg font-bold text-[#0B1B3A]">Homepage FAQs</h2>
        <form
          onSubmit={addFaq}
          className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3"
        >
          <input
            type="text"
            required
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="FAQ Question"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
          />
          <textarea
            required
            rows={3}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Clear, accurate answer"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 rounded-xl bg-[#155EEF] px-3.5 py-2 text-xs font-semibold text-white"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add FAQ</span>
          </button>
        </form>

        <div className="space-y-2.5">
          {faqs.map((f) => (
            <div
              key={f.id}
              className="rounded-xl bg-white border border-slate-200 p-3.5 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="font-semibold text-xs text-[#0B1B3A]">{f.question}</p>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleFaq(f)}
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      f.is_published
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {f.is_published ? "Live" : "Hidden"}
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFaq(f.id)}
                    className="p-1 text-rose-600 hover:bg-rose-50 rounded-lg"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-slate-600">{f.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
