-- ==============================================================================
-- IRISH Digital — Supabase / PostgreSQL Schema
-- Run this script in your Supabase SQL Editor when deploying with Supabase.
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Admin Users (RBAC)
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'staff')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Service Categories
CREATE TABLE IF NOT EXISTS service_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  icon_name TEXT NOT NULL DEFAULT 'FileText',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Services
CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID NOT NULL REFERENCES service_categories(id) ON DELETE CASCADE,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  short_description TEXT NOT NULL,
  full_description TEXT NOT NULL,
  eligibility TEXT NOT NULL DEFAULT '',
  required_documents JSONB NOT NULL DEFAULT '[]'::jsonb,
  application_process JSONB NOT NULL DEFAULT '[]'::jsonb,
  expected_processing TEXT NOT NULL,
  assistance_fee_inr INTEGER NOT NULL DEFAULT 0,
  govt_fee_inr INTEGER,
  govt_fee_note TEXT NOT NULL DEFAULT '',
  disclaimers JSONB NOT NULL DEFAULT '[]'::jsonb,
  faqs JSONB NOT NULL DEFAULT '[]'::jsonb,
  doorstep_available BOOLEAN NOT NULL DEFAULT TRUE,
  is_popular BOOLEAN NOT NULL DEFAULT FALSE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Doorstep Locations / Zones
CREATE TABLE IF NOT EXISTS doorstep_locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  city_name TEXT UNIQUE NOT NULL,
  area_coverage TEXT NOT NULL DEFAULT '',
  is_available BOOLEAN NOT NULL DEFAULT TRUE,
  doorstep_fee_inr INTEGER NOT NULL DEFAULT 99,
  estimated_visit_window TEXT NOT NULL DEFAULT 'Same day or next working day',
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- 5. Bookings & Doorstep Requests
CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id TEXT UNIQUE NOT NULL,
  service_id UUID REFERENCES services(id) ON DELETE SET NULL,
  service_title TEXT NOT NULL,
  category_name TEXT NOT NULL,
  customer_name TEXT NOT NULL,
  mobile_number TEXT NOT NULL,
  mobile_last4 TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  city_location TEXT NOT NULL,
  address_summary TEXT NOT NULL DEFAULT '',
  service_mode TEXT NOT NULL CHECK (service_mode IN ('online', 'doorstep')),
  preferred_date TEXT NOT NULL DEFAULT '',
  preferred_time_slot TEXT NOT NULL DEFAULT '',
  customer_notes TEXT NOT NULL DEFAULT '',
  assistance_fee_inr INTEGER NOT NULL DEFAULT 0,
  doorstep_fee_inr INTEGER NOT NULL DEFAULT 0,
  govt_fee_note TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'New Request' CHECK (
    status IN ('New Request', 'Contacted', 'Documents Pending', 'In Progress', 'Completed', 'Cancelled')
  ),
  public_status_note TEXT NOT NULL DEFAULT '',
  internal_notes TEXT NOT NULL DEFAULT '',
  consent_given BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Customer Enquiries
CREATE TABLE IF NOT EXISTS enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_id TEXT UNIQUE NOT NULL,
  customer_name TEXT NOT NULL,
  mobile_number TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  service_category TEXT NOT NULL,
  service_name TEXT NOT NULL,
  city_location TEXT NOT NULL,
  preferred_contact_method TEXT NOT NULL CHECK (preferred_contact_method IN ('WhatsApp', 'Phone Call', 'Email')),
  enquiry_details TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Resolved', 'Archived')),
  internal_notes TEXT NOT NULL DEFAULT '',
  consent_given BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. FAQs
CREATE TABLE IF NOT EXISTS faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE
);

-- 8. Site & Homepage Settings (Key-Value JSON)
CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE doorstep_locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Public Read Policies for Catalog, Locations, FAQs, Settings
CREATE POLICY "Public can read active categories" ON service_categories
  FOR SELECT USING (is_active = TRUE);

CREATE POLICY "Public can read published services" ON services
  FOR SELECT USING (is_published = TRUE);

CREATE POLICY "Public can read doorstep locations" ON doorstep_locations
  FOR SELECT USING (TRUE);

CREATE POLICY "Public can read published faqs" ON faqs
  FOR SELECT USING (is_published = TRUE);

CREATE POLICY "Public can read site settings" ON site_settings
  FOR SELECT USING (TRUE);

-- Note: Bookings, enquiries, and admin_users must only be accessed via
-- server-side API routes using SUPABASE_SERVICE_ROLE_KEY (never exposed to browser).
