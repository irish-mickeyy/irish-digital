"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, MessageCircle, Search, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface SiteHeaderProps {
  whatsappNumber: string;
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "All Services" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/track", label: "Track Request" },
];

export function SiteHeader({ whatsappNumber }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    whatsappNumber,
    "Hello IRISH Digital, I would like assistance with a digital service."
  );

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        <Link href="/" className="focus-ring rounded-lg" aria-label="IRISH Digital Home">
          <BrandLogo variant="dark" size="sm" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-700 hover:text-[#155EEF] transition-colors focus-ring rounded-md px-1 py-1 whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-600/25 bg-emerald-50 px-3.5 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-100 transition-colors focus-ring"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <Link
            href="/book"
            className="inline-flex items-center justify-center rounded-xl bg-[#155EEF] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#114ED0] transition-colors focus-ring"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden items-center gap-2">
          <Link
            href="/track"
            className="inline-flex items-center gap-1 rounded-lg bg-[#F5F8FF] px-2.5 py-1.5 text-xs font-semibold text-[#155EEF] border border-[#155EEF]/15"
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Track</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 rounded-lg text-[#0B1B3A] hover:bg-slate-100 focus-ring"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-lg">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-[#F5F8FF] hover:text-[#155EEF]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-600/25 bg-emerald-50 px-3 py-2.5 text-sm font-semibold text-emerald-700"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <Link
              href="/book"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center rounded-xl bg-[#155EEF] px-3 py-2.5 text-sm font-semibold text-white"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
