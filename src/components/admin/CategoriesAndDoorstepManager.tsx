"use client";

import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import type { DoorstepLocation, ServiceCategory } from "@/lib/types";

export function CategoriesAndDoorstepManager({
  categories,
  locations,
  onRefresh,
}: {
  categories: ServiceCategory[];
  locations: DoorstepLocation[];
  onRefresh: () => Promise<void>;
}) {
  // Category creation state
  const [catName, setCatName] = useState("");
  const [catSlug, setCatSlug] = useState("");
  const [catDesc, setCatDesc] = useState("");

  // Location creation state
  const [cityName, setCityName] = useState("");
  const [areaCoverage, setAreaCoverage] = useState("");
  const [doorstepFee, setDoorstepFee] = useState(149);
  const [visitWindow, setVisitWindow] = useState("Next working day");
  const [isAvailable, setIsAvailable] = useState(true);

  async function addCategory(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: catName,
        slug: catSlug.toLowerCase(),
        description: catDesc,
        icon_name: "FileText",
        sort_order: categories.length + 1,
        is_active: true,
      }),
    });
    if (res.ok) {
      setCatName("");
      setCatSlug("");
      setCatDesc("");
      await onRefresh();
    }
  }

  async function toggleCategory(c: ServiceCategory) {
    const res = await fetch(`/api/admin/categories/${c.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...c, is_active: !c.is_active }),
    });
    if (res.ok) await onRefresh();
  }

  async function removeCategory(id: string, name: string) {
    if (!confirm(`Delete category "${name}" and its services?`)) return;
    const res = await fetch(`/api/admin/categories/${id}`, { method: "DELETE" });
    if (res.ok) await onRefresh();
  }

  async function addLocation(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/doorstep", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        city_name: cityName,
        area_coverage: areaCoverage,
        is_available: isAvailable,
        doorstep_fee_inr: Number(doorstepFee),
        estimated_visit_window: visitWindow,
        sort_order: locations.length + 1,
      }),
    });
    if (res.ok) {
      setCityName("");
      setAreaCoverage("");
      await onRefresh();
    }
  }

  async function toggleLocation(loc: DoorstepLocation) {
    const res = await fetch(`/api/admin/doorstep/${loc.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...loc, is_available: !loc.is_available }),
    });
    if (res.ok) await onRefresh();
  }

  async function updateLocationFee(loc: DoorstepLocation, newFee: number) {
    const res = await fetch(`/api/admin/doorstep/${loc.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...loc, doorstep_fee_inr: newFee }),
    });
    if (res.ok) await onRefresh();
  }

  async function removeLocation(id: string) {
    const res = await fetch(`/api/admin/doorstep/${id}`, { method: "DELETE" });
    if (res.ok) await onRefresh();
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Categories */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-[#0B1B3A]">Service Categories</h2>
        <form
          onSubmit={addCategory}
          className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3"
        >
          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="text"
              required
              value={catName}
              onChange={(e) => setCatName(e.target.value)}
              placeholder="Category Name"
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              type="text"
              required
              value={catSlug}
              onChange={(e) => setCatSlug(e.target.value)}
              placeholder="slug-name"
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={catDesc}
              onChange={(e) => setCatDesc(e.target.value)}
              placeholder="Short category description"
              className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-xl bg-[#155EEF] px-3 py-2 text-xs font-semibold text-white"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>
        </form>

        <div className="space-y-2.5">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="rounded-xl bg-white border border-slate-200 p-3.5 flex items-center justify-between gap-3"
            >
              <div>
                <p className="font-semibold text-sm text-[#0B1B3A]">{cat.name}</p>
                <p className="text-xs text-slate-500">{cat.description}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleCategory(cat)}
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    cat.is_active ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {cat.is_active ? "Active" : "Hidden"}
                </button>
                <button
                  type="button"
                  onClick={() => removeCategory(cat.id, cat.name)}
                  className="p-1 text-rose-600 hover:bg-rose-50 rounded-lg"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Doorstep Locations */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-[#0B1B3A]">Doorstep Cities & Charges</h2>
        <form
          onSubmit={addLocation}
          className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3"
        >
          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="text"
              required
              value={cityName}
              onChange={(e) => setCityName(e.target.value)}
              placeholder="City / Zone Name"
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              type="number"
              required
              min={0}
              value={doorstepFee}
              onChange={(e) => setDoorstepFee(Number(e.target.value))}
              placeholder="Visit Fee (INR)"
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="text"
              value={areaCoverage}
              onChange={(e) => setAreaCoverage(e.target.value)}
              placeholder="Areas covered"
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              type="text"
              required
              value={visitWindow}
              onChange={(e) => setVisitWindow(e.target.value)}
              placeholder="Visit window"
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
          </div>
          <div className="flex items-center justify-between">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={isAvailable}
                onChange={(e) => setIsAvailable(e.target.checked)}
              />
              <span>Doorstep visits active</span>
            </label>
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-xl bg-[#155EEF] px-3 py-2 text-xs font-semibold text-white"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add City</span>
            </button>
          </div>
        </form>

        <div className="space-y-2.5">
          {locations.map((loc) => (
            <div
              key={loc.id}
              className="rounded-xl bg-white border border-slate-200 p-3.5 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="font-semibold text-sm text-[#0B1B3A]">{loc.city_name}</p>
                <p className="text-xs text-slate-500">{loc.area_coverage}</p>
              </div>
              <div className="flex items-center gap-2">
                <label className="text-xs text-slate-500 flex items-center gap-1">
                  ₹
                  <input
                    type="number"
                    defaultValue={loc.doorstep_fee_inr}
                    onBlur={(e) => updateLocationFee(loc, Number(e.target.value))}
                    className="w-16 rounded-lg border border-slate-200 px-2 py-1 text-xs font-semibold"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => toggleLocation(loc)}
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    loc.is_available
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {loc.is_available ? "Active" : "Online Only"}
                </button>
                <button
                  type="button"
                  onClick={() => removeLocation(loc.id)}
                  className="p-1 text-rose-600 hover:bg-rose-50 rounded-lg"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
