import React from "react";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone, ShieldAlert } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import type { ServiceCategory, SiteSettings } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface SiteFooterProps {
  settings: SiteSettings;
  categories: ServiceCategory[];
}

export function SiteFooter({ settings, categories }: SiteFooterProps) {
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    "Hello IRISH Digital, I would like to enquire about your digital assistance services."
  );

  return (
    <footer className="bg-[#0B1B3A] text-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Top Disclaimer Strip */}
        <div className="mb-10 rounded-2xl bg-white/5 border border-white/10 p-4 sm:p-5 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-[#00C6E8] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            <strong className="text-white font-semibold">Important Notice:</strong>{" "}
            {settings.default_disclaimer}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo variant="light" />
            <p className="text-sm text-slate-300 leading-relaxed">{settings.tagline}</p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Online digital services, documentation assistance, government form guidance, and
              doorstep digital support across {settings.service_region}.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#00C6E8] px-4 py-2.5 text-sm font-semibold text-[#0B1B3A] hover:bg-[#19D4F5] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-slate-300 hover:text-[#00C6E8] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-slate-300 hover:text-[#00C6E8] transition-colors">
                  All Digital Services
                </Link>
              </li>
              <li>
                <Link href="/book" className="text-slate-300 hover:text-[#00C6E8] transition-colors">
                  Book a Service
                </Link>
              </li>
              <li>
                <Link href="/track" className="text-slate-300 hover:text-[#00C6E8] transition-colors">
                  Track Your Request
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-300 hover:text-[#00C6E8] transition-colors">
                  About IRISH Digital
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 hover:text-[#00C6E8] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Categories */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Service Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/services?category=${cat.slug}`}
                    className="text-slate-300 hover:text-[#00C6E8] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#00C6E8] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{settings.office_address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#00C6E8] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{settings.support_phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#00C6E8] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${settings.support_email}`}
                  className="hover:text-[#00C6E8] transition-colors break-all"
                >
                  {settings.support_email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#00C6E8] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{settings.business_hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {settings.brand_name}. All rights reserved. Serving{" "}
            {settings.service_region}.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/legal/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/legal/terms" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/legal/refund-policy" className="hover:text-white transition-colors">
              Refund & Cancellation Policy
            </Link>
            <Link href="/legal/disclaimer" className="hover:text-white transition-colors">
              Disclaimer
            </Link>
            <Link href="/admin" className="text-slate-400 hover:text-[#00C6E8] transition-colors">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
