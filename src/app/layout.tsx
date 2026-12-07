import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/db";
import "./globals.css";

export function generateMetadata(): Metadata {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const settings = getSiteSettings();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${settings.brand_name} — ${settings.tagline}`,
      template: `%s | ${settings.brand_name}`,
    },
    description:
      "IRISH Digital provides online digital services, documentation assistance, government form filling guidance, and doorstep digital support across Punjab, India.",
    keywords: [
      "IRISH Digital",
      "Digital Services Punjab",
      "PAN Card Assistance Punjab",
      "Aadhaar Appointment Assistance",
      "Voter ID Assistance",
      "Driving Licence Assistance Punjab",
      "Doorstep Digital Support",
      "Student Scholarship Form Assistance",
    ],
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: settings.brand_name,
      title: `${settings.brand_name} — ${settings.tagline}`,
      description: settings.hero_description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${settings.brand_name} — ${settings.tagline}`,
      description: settings.hero_description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = getSiteSettings();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: settings.brand_name,
    description: settings.hero_description,
    url: siteUrl,
    areaServed: {
      "@type": "State",
      name: "Punjab, India",
    },
    openingHours: settings.business_hours,
    email: settings.support_email,
    address: {
      "@type": "PostalAddress",
      addressRegion: "Punjab",
      addressCountry: "IN",
      streetAddress: settings.office_address,
    },
  };

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-[#0B1B3A]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
