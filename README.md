# IRISH Digital — Digital Services & Doorstep Support Platform

**Tagline:** *Your Digital Needs, Delivered to Your Doorstep.*  
**Primary Market:** Punjab, India

A production-ready, mobile-first Next.js (App Router) + TypeScript + Tailwind CSS full-stack web application built for **IRISH Digital**, featuring a searchable service catalog, dedicated SEO service detail pages, online & doorstep service booking, Request ID tracking, configurable WhatsApp click-to-chat, and a protected Admin Dashboard CMS.

---

## Project Structure

```text
c:\Irish Digital\
├── supabase/
│   └── schema.sql                       # PostgreSQL / Supabase schema & RLS policies
├── src/
│   ├── app/
│   │   ├── page.tsx                     # Complete 9-section Homepage
│   │   ├── layout.tsx                   # Root layout, Google Fonts, SEO & LocalBusiness JSON-LD
│   │   ├── globals.css                  # Brand tokens & animations
│   │   ├── sitemap.ts                   # Dynamic XML sitemap
│   │   ├── robots.ts                    # Search crawler directives
│   │   ├── services/
│   │   │   ├── page.tsx                 # Full searchable/filterable service directory
│   │   │   └── [slug]/page.tsx          # Dedicated SEO service detail page
│   │   ├── book/page.tsx                # Service booking wizard & confirmation
│   │   ├── track/page.tsx               # Secure Request ID + mobile verification tracker
│   │   ├── about/page.tsx               # About IRISH Digital
│   │   ├── contact/page.tsx             # Contact & Customer Enquiry page
│   │   ├── legal/                       # Privacy Policy, Terms, Refund Policy, Disclaimer
│   │   ├── admin/
│   │   │   ├── login/page.tsx           # Admin sign-in page
│   │   │   └── page.tsx                 # Protected Admin Dashboard
│   │   └── api/
│   │       ├── catalog/route.ts         # Public catalog endpoint
│   │       ├── bookings/route.ts        # Public booking submission (Zod + rate limit + honeypot)
│   │       ├── enquiries/route.ts       # Public enquiry submission
│   │       ├── track/route.ts           # Secure request tracking API
│   │       └── admin/                   # Protected CRUD, stats, settings & CSV export APIs
│   ├── components/
│   │   ├── BrandLogo.tsx                # Custom SVG logo
│   │   ├── HeroIllustration.tsx         # Custom blue & cyan digital tech SVG illustration
│   │   ├── SiteHeader.tsx               # Sticky responsive navbar
│   │   ├── SiteFooter.tsx               # Navy footer with disclaimers & legal links
│   │   ├── ServiceCatalogBrowser.tsx    # Search + category filter grid
│   │   ├── DoorstepRequestSection.tsx   # Location-aware doorstep booking form
│   │   ├── CustomerEnquirySection.tsx   # Enquiry form + pre-filled WhatsApp action
│   │   ├── BookingWizard.tsx            # Multi-step service booking + confirmation
│   │   ├── TrackRequestClient.tsx       # Request status stepper UI
│   │   ├── FaqAccordion.tsx             # Accessible expandable FAQ list
│   │   └── admin/                       # Modular Admin Dashboard managers
│   └── lib/
│       ├── db.ts                        # SQLite (node:sqlite) database & seed initialization
│       ├── seed-data.ts                 # 7 categories, 15 services, Punjab doorstep zones, 8 FAQs
│       ├── security.ts                  # scrypt password hashing, HMAC sessions, rate limiter, CSV sanitizer
│       ├── validation.ts                # Zod schemas for all public & admin endpoints
│       ├── whatsapp.ts                  # Click-to-chat URL & message builders
│       └── types.ts                     # TypeScript domain types
└── tests/
    └── run-tests.ts                     # Automated functional & security verification suite
```

---

## Setup & Local Development

### Prerequisites
- **Node.js 22.5+ / 26 LTS** (uses built-in `node:sqlite` for zero-config local database persistence)

### 1. Configure Environment Variables
Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Update at minimum:
- `ADMIN_SESSION_SECRET`: Generate a strong random 32+ character string (`node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`).
- `ADMIN_BOOTSTRAP_EMAIL` & `ADMIN_BOOTSTRAP_PASSWORD`: Your initial administrator credentials.

### 2. Install & Run
```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

---

## Backend & Database Configuration

### Built-in Local Database (Works Immediately)
Out of the box, the app uses Node.js built-in `node:sqlite` (`data/irish_digital.db`) and automatically seeds:
- **7 Service Categories** (PAN Card, Aadhaar Assistance, Voter Services, Driving Licence, Government Documents, Student Services, Other Digital Services)
- **15 Service Detail Pages** with editable fees, eligibility, document checklists, disclaimers, and FAQs
- **Punjab Doorstep Cities** with configurable availability and visit fees
- **8 Homepage FAQs** & **Site Settings**
- **Initial Admin Account** from `ADMIN_BOOTSTRAP_EMAIL` / `ADMIN_BOOTSTRAP_PASSWORD`

### Production Supabase (PostgreSQL) Setup
When deploying to a serverless host (such as Vercel) where a persistent local disk is not mounted:
1. Create a Supabase project at [supabase.com](https://supabase.com).
2. Run [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL Editor to create all tables and Row-Level Security (RLS) policies.
3. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` to your hosting environment variables.
4. Connect a PostgreSQL/Supabase client inside `src/lib/db.ts` (keep `SUPABASE_SERVICE_ROLE_KEY` strictly on the server).

---

## Admin Login Setup

- **URL:** `/admin/login`
- **Default local bootstrap credentials (if `.env.local` is not set):**
  - Email: `admin@irishdigital.example`
  - Password: `IrishAdmin@2026`
- **Important:** Set `ADMIN_BOOTSTRAP_EMAIL`, `ADMIN_BOOTSTRAP_PASSWORD`, and `ADMIN_SESSION_SECRET` in `.env.local` before first boot in any shared or production environment.
- From `/admin`, you can edit placeholder phone/address details, configure the WhatsApp business number, publish/edit services and prices, manage doorstep locations, update booking statuses, and export CSV reports.

---

### Hostinger Node.js Web App Hosting (From GitHub)
1. In Hostinger **hPanel** → **Websites** → **Create / Add Website** → choose **Node.js Web App** (available on Hostinger Business/Cloud plans with Node.js support, or use Hostinger VPS).
2. Connect your GitHub account and select `irish-mickeyy/irish-digital` (`main` branch).
3. Configure build & runtime settings:
   - **Root Directory**: `./`
   - **Node.js Version**: `22` (matches `.nvmrc` and `engines.node >=22.5.0`, required for built-in `node:sqlite`)
   - **Build Command**: `npm run build`
   - **Start Command**: `npm run start`
4. Add environment variables in Hostinger hPanel:
   - `NODE_ENV=production`
   - `NEXT_PUBLIC_SITE_URL=https://your-domain.com`
   - `ADMIN_SESSION_SECRET=<random-32+-char-secret>`
   - `ADMIN_BOOTSTRAP_EMAIL=<your-admin-email>`
   - `ADMIN_BOOTSTRAP_PASSWORD=<your-strong-password>`
5. Deploy, then sign in at `https://your-domain.com/admin/login` to update placeholder contact details and WhatsApp number.

### Other Deployment Instructions (Production)

1. Provision persistent storage (or wire `supabase/schema.sql` to Supabase PostgreSQL).
2. Set `NEXT_PUBLIC_SITE_URL=https://your-domain.com`, `NODE_ENV=production`, and a strong `ADMIN_SESSION_SECRET`.
3. Run `npm run build` and `npm start` behind HTTPS (Vercel, Railway, Render, or Nginx reverse proxy with TLS).
4. Verify `/sitemap.xml`, `/robots.txt`, and update placeholder contact information in `/admin` → **FAQs & Site Content**.

---

## Features Implemented vs. External Configuration Required

### Implemented & Ready Out-of-the-Box
- Complete 9-section mobile-first Homepage with custom SVG illustrations and brand palette (`#155EEF`, `#0B1B3A`, `#00C6E8`, `#F5F8FF`).
- Searchable & category-filterable service catalog + dedicated `/services/[slug]` pages.
- Separate display of IRISH Digital assistance charges, doorstep visit fees, and statutory portal fees.
- Full booking workflow generating `IRISH-YYYYMMDD-XXXX` Request IDs.
- Location-aware Doorstep Service request workflow with configurable city fees.
- Request Tracking portal (`/track`) protected by mobile digit verification and rate limiting.
- Customer Enquiry form with dynamic category→service filtering and click-to-chat WhatsApp integration.
- Protected Admin Dashboard (`/admin`) with Overview KPIs, Bookings & Enquiries management, Service/Category/Doorstep/FAQ/Site Content editors, and CSV injection-safe export.
- Security controls: `scrypt` password hashing, HMAC-SHA256 HTTP-only cookies, Zod validation, honeypot spam trap, rate limiting, security HTTP headers, and privacy-first data rules.
- SEO: Dynamic metadata, Open Graph, JSON-LD (`LocalBusiness` & `Service`), `sitemap.xml`, `robots.txt`.

### Requires External Credentials / Owner Configuration
- **Official WhatsApp Business Number & Contact Details:** Replace placeholder Punjab contact info and `919876500000` in Admin → **FAQs & Site Content**.
- **Production Environment Secrets:** Configure `ADMIN_SESSION_SECRET`, `ADMIN_BOOTSTRAP_EMAIL`, `ADMIN_BOOTSTRAP_PASSWORD`, and `NEXT_PUBLIC_SITE_URL` in `.env.local` / hosting dashboard.
- **Managed Cloud Database (for serverless platforms):** Configure Supabase credentials (`NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`) if deploying to stateless serverless environments without a persistent filesystem.
- **Content Verification:** Review each service's document checklist and statutory fee notes in `/admin` against current official government portals before publishing live.
