"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, ShieldCheck } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Invalid credentials.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error during sign in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F8FF] flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl bg-white border border-slate-200 p-8 shadow-sm space-y-6">
        <div className="flex flex-col items-center text-center space-y-3">
          <BrandLogo variant="dark" />
          <div className="space-y-1">
            <h1 className="text-xl font-bold text-[#0B1B3A]">Administrator Sign In</h1>
            <p className="text-xs text-slate-500">
              Authorized IRISH Digital staff only. Protected by encrypted session cookies.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Admin Email
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@irishdigital.example"
              className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-4 py-2.5 text-sm focus:bg-white focus:border-[#155EEF] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter administrator password"
              className="w-full rounded-xl border border-slate-200 bg-[#F5F8FF] px-4 py-2.5 text-sm focus:bg-white focus:border-[#155EEF] focus:outline-none"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#155EEF] px-5 py-3 text-sm font-semibold text-white hover:bg-[#114ED0] disabled:opacity-60 transition-colors"
          >
            <Lock className="w-4 h-4" aria-hidden="true" />
            <span>{loading ? "Signing In..." : "Sign In to Admin Dashboard"}</span>
          </button>
        </form>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-[#155EEF]" aria-hidden="true" />
            Role-based access
          </span>
          <Link href="/" className="text-[#155EEF] font-semibold hover:underline">
            Return to Website
          </Link>
        </div>
      </div>
    </div>
  );
}
