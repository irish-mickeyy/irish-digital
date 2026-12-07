import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { hashPassword, verifyPassword } from "./security";
import {
  DEFAULT_SITE_SETTINGS,
  SEED_CATEGORIES,
  SEED_DOORSTEP_LOCATIONS,
  SEED_FAQS,
  SEED_SERVICES,
} from "./seed-data";
import type {
  AdminUser,
  BookingRecord,
  BookingStatus,
  DashboardStats,
  DoorstepLocation,
  EnquiryRecord,
  EnquiryStatus,
  FaqItem,
  PublicTrackedBooking,
  ServiceCategory,
  ServiceItem,
  SiteSettings,
} from "./types";

const globalForDb = globalThis as unknown as {
  __irishSqliteDb?: DatabaseSync;
  __irishDbInitialized?: boolean;
};

function getDbPath(): string {
  const configured = process.env.SQLITE_DB_PATH?.trim();
  if (configured) {
    return path.isAbsolute(configured)
      ? configured
      : path.join(process.cwd(), configured);
  }
  return path.join(process.cwd(), "data", "irish_digital.db");
}

function getDb(): DatabaseSync {
  if (!globalForDb.__irishSqliteDb) {
    const dbPath = getDbPath();
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
    const db = new DatabaseSync(dbPath);
    db.exec("PRAGMA journal_mode = WAL;");
    db.exec("PRAGMA foreign_keys = ON;");
    globalForDb.__irishSqliteDb = db;
  }

  if (!globalForDb.__irishDbInitialized) {
    initializeSchemaAndSeed(globalForDb.__irishSqliteDb);
    globalForDb.__irishDbInitialized = true;
  }

  return globalForDb.__irishSqliteDb;
}

function initializeSchemaAndSeed(db: DatabaseSync) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      full_name TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS service_categories (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      icon_name TEXT NOT NULL DEFAULT 'FileText',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS services (
      id TEXT PRIMARY KEY,
      category_id TEXT NOT NULL REFERENCES service_categories(id) ON DELETE CASCADE,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      short_description TEXT NOT NULL,
      full_description TEXT NOT NULL,
      eligibility TEXT NOT NULL DEFAULT '',
      required_documents TEXT NOT NULL DEFAULT '[]',
      application_process TEXT NOT NULL DEFAULT '[]',
      expected_processing TEXT NOT NULL,
      assistance_fee_inr INTEGER NOT NULL DEFAULT 0,
      govt_fee_inr INTEGER,
      govt_fee_note TEXT NOT NULL DEFAULT '',
      disclaimers TEXT NOT NULL DEFAULT '[]',
      faqs TEXT NOT NULL DEFAULT '[]',
      doorstep_available INTEGER NOT NULL DEFAULT 1,
      is_popular INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS doorstep_locations (
      id TEXT PRIMARY KEY,
      city_name TEXT UNIQUE NOT NULL,
      area_coverage TEXT NOT NULL DEFAULT '',
      is_available INTEGER NOT NULL DEFAULT 1,
      doorstep_fee_inr INTEGER NOT NULL DEFAULT 99,
      estimated_visit_window TEXT NOT NULL DEFAULT 'Same day or next working day',
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id TEXT PRIMARY KEY,
      request_id TEXT UNIQUE NOT NULL,
      service_id TEXT REFERENCES services(id) ON DELETE SET NULL,
      service_title TEXT NOT NULL,
      category_name TEXT NOT NULL,
      customer_name TEXT NOT NULL,
      mobile_number TEXT NOT NULL,
      mobile_last4 TEXT NOT NULL,
      email TEXT NOT NULL DEFAULT '',
      city_location TEXT NOT NULL,
      address_summary TEXT NOT NULL DEFAULT '',
      service_mode TEXT NOT NULL,
      preferred_date TEXT NOT NULL DEFAULT '',
      preferred_time_slot TEXT NOT NULL DEFAULT '',
      customer_notes TEXT NOT NULL DEFAULT '',
      assistance_fee_inr INTEGER NOT NULL DEFAULT 0,
      doorstep_fee_inr INTEGER NOT NULL DEFAULT 0,
      govt_fee_note TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'New Request',
      public_status_note TEXT NOT NULL DEFAULT '',
      internal_notes TEXT NOT NULL DEFAULT '',
      consent_given INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id TEXT PRIMARY KEY,
      reference_id TEXT UNIQUE NOT NULL,
      customer_name TEXT NOT NULL,
      mobile_number TEXT NOT NULL,
      email TEXT NOT NULL DEFAULT '',
      service_category TEXT NOT NULL,
      service_name TEXT NOT NULL,
      city_location TEXT NOT NULL,
      preferred_contact_method TEXT NOT NULL,
      enquiry_details TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'New',
      internal_notes TEXT NOT NULL DEFAULT '',
      consent_given INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS faqs (
      id TEXT PRIMARY KEY,
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);

  const now = new Date().toISOString();

  // Bootstrap initial admin if none exists
  const adminCount = (db.prepare("SELECT COUNT(*) as cnt FROM admin_users").get() as { cnt: number }).cnt;
  if (adminCount === 0) {
    const bootstrapEmail = (
      process.env.ADMIN_BOOTSTRAP_EMAIL?.trim() || "admin@irishdigital.example"
    ).toLowerCase();
    const bootstrapPassword =
      process.env.ADMIN_BOOTSTRAP_PASSWORD?.trim() || "IrishAdmin@2026";
    db.prepare(
      `INSERT INTO admin_users (id, email, password_hash, full_name, role, is_active, created_at, updated_at)
       VALUES (?, ?, ?, ?, 'admin', 1, ?, ?)`
    ).run(
      crypto.randomUUID(),
      bootstrapEmail,
      hashPassword(bootstrapPassword),
      "IRISH Digital Administrator",
      now,
      now
    );
  }

  // Seed categories if empty
  const catCount = (db.prepare("SELECT COUNT(*) as cnt FROM service_categories").get() as { cnt: number }).cnt;
  if (catCount === 0) {
    const insertCat = db.prepare(
      `INSERT INTO service_categories (id, slug, name, description, icon_name, sort_order, is_active, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const c of SEED_CATEGORIES) {
      insertCat.run(c.id, c.slug, c.name, c.description, c.icon_name, c.sort_order, c.is_active ? 1 : 0, now);
    }
  }

  // Seed services if empty
  const svcCount = (db.prepare("SELECT COUNT(*) as cnt FROM services").get() as { cnt: number }).cnt;
  if (svcCount === 0) {
    const insertSvc = db.prepare(
      `INSERT INTO services (
        id, category_id, slug, title, short_description, full_description, eligibility,
        required_documents, application_process, expected_processing,
        assistance_fee_inr, govt_fee_inr, govt_fee_note, disclaimers, faqs,
        doorstep_available, is_popular, is_published, sort_order, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const s of SEED_SERVICES) {
      insertSvc.run(
        s.id,
        s.category_id,
        s.slug,
        s.title,
        s.short_description,
        s.full_description,
        s.eligibility,
        JSON.stringify(s.required_documents),
        JSON.stringify(s.application_process),
        s.expected_processing,
        s.assistance_fee_inr,
        s.govt_fee_inr,
        s.govt_fee_note,
        JSON.stringify(s.disclaimers),
        JSON.stringify(s.faqs),
        s.doorstep_available ? 1 : 0,
        s.is_popular ? 1 : 0,
        s.is_published ? 1 : 0,
        s.sort_order,
        now,
        now
      );
    }
  }

  // Seed doorstep locations if empty
  const locCount = (db.prepare("SELECT COUNT(*) as cnt FROM doorstep_locations").get() as { cnt: number }).cnt;
  if (locCount === 0) {
    const insertLoc = db.prepare(
      `INSERT INTO doorstep_locations (id, city_name, area_coverage, is_available, doorstep_fee_inr, estimated_visit_window, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    );
    for (const l of SEED_DOORSTEP_LOCATIONS) {
      insertLoc.run(
        l.id,
        l.city_name,
        l.area_coverage,
        l.is_available ? 1 : 0,
        l.doorstep_fee_inr,
        l.estimated_visit_window,
        l.sort_order
      );
    }
  }

  // Seed FAQs if empty
  const faqCount = (db.prepare("SELECT COUNT(*) as cnt FROM faqs").get() as { cnt: number }).cnt;
  if (faqCount === 0) {
    const insertFaq = db.prepare(
      `INSERT INTO faqs (id, question, answer, sort_order, is_published) VALUES (?, ?, ?, ?, ?)`
    );
    for (const f of SEED_FAQS) {
      insertFaq.run(f.id, f.question, f.answer, f.sort_order, f.is_published ? 1 : 0);
    }
  }

  // Seed default site settings if empty
  const settingRow = db.prepare("SELECT value FROM site_settings WHERE key = ?").get("main");
  if (!settingRow) {
    db.prepare("INSERT INTO site_settings (key, value, updated_at) VALUES (?, ?, ?)").run(
      "main",
      JSON.stringify(DEFAULT_SITE_SETTINGS),
      now
    );
  }
}

function safeJsonParse<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function mapCategory(row: Record<string, unknown>): ServiceCategory {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    description: String(row.description ?? ""),
    icon_name: String(row.icon_name ?? "FileText"),
    sort_order: Number(row.sort_order ?? 0),
    is_active: Boolean(row.is_active),
  };
}

function mapService(row: Record<string, unknown>): ServiceItem {
  return {
    id: String(row.id),
    category_id: String(row.category_id),
    category_slug: row.category_slug ? String(row.category_slug) : undefined,
    category_name: row.category_name ? String(row.category_name) : undefined,
    slug: String(row.slug),
    title: String(row.title),
    short_description: String(row.short_description),
    full_description: String(row.full_description),
    eligibility: String(row.eligibility ?? ""),
    required_documents: safeJsonParse<string[]>(String(row.required_documents ?? "[]"), []),
    application_process: safeJsonParse<string[]>(String(row.application_process ?? "[]"), []),
    expected_processing: String(row.expected_processing),
    assistance_fee_inr: Number(row.assistance_fee_inr ?? 0),
    govt_fee_inr: row.govt_fee_inr === null || row.govt_fee_inr === undefined ? null : Number(row.govt_fee_inr),
    govt_fee_note: String(row.govt_fee_note ?? ""),
    disclaimers: safeJsonParse<string[]>(String(row.disclaimers ?? "[]"), []),
    faqs: safeJsonParse(String(row.faqs ?? "[]"), []),
    doorstep_available: Boolean(row.doorstep_available),
    is_popular: Boolean(row.is_popular),
    is_published: Boolean(row.is_published),
    sort_order: Number(row.sort_order ?? 0),
    updated_at: String(row.updated_at ?? ""),
  };
}

function mapDoorstepLocation(row: Record<string, unknown>): DoorstepLocation {
  return {
    id: String(row.id),
    city_name: String(row.city_name),
    area_coverage: String(row.area_coverage ?? ""),
    is_available: Boolean(row.is_available),
    doorstep_fee_inr: Number(row.doorstep_fee_inr ?? 0),
    estimated_visit_window: String(row.estimated_visit_window ?? ""),
    sort_order: Number(row.sort_order ?? 0),
  };
}

function mapBooking(row: Record<string, unknown>): BookingRecord {
  return {
    id: String(row.id),
    request_id: String(row.request_id),
    service_id: row.service_id ? String(row.service_id) : null,
    service_title: String(row.service_title),
    category_name: String(row.category_name),
    customer_name: String(row.customer_name),
    mobile_number: String(row.mobile_number),
    mobile_last4: String(row.mobile_last4),
    email: String(row.email ?? ""),
    city_location: String(row.city_location),
    address_summary: String(row.address_summary ?? ""),
    service_mode: row.service_mode === "doorstep" ? "doorstep" : "online",
    preferred_date: String(row.preferred_date ?? ""),
    preferred_time_slot: String(row.preferred_time_slot ?? ""),
    customer_notes: String(row.customer_notes ?? ""),
    assistance_fee_inr: Number(row.assistance_fee_inr ?? 0),
    doorstep_fee_inr: Number(row.doorstep_fee_inr ?? 0),
    govt_fee_note: String(row.govt_fee_note ?? ""),
    status: String(row.status) as BookingStatus,
    public_status_note: String(row.public_status_note ?? ""),
    internal_notes: String(row.internal_notes ?? ""),
    consent_given: Boolean(row.consent_given),
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}

function mapEnquiry(row: Record<string, unknown>): EnquiryRecord {
  return {
    id: String(row.id),
    reference_id: String(row.reference_id),
    customer_name: String(row.customer_name),
    mobile_number: String(row.mobile_number),
    email: String(row.email ?? ""),
    service_category: String(row.service_category),
    service_name: String(row.service_name),
    city_location: String(row.city_location),
    preferred_contact_method: String(row.preferred_contact_method) as EnquiryRecord["preferred_contact_method"],
    enquiry_details: String(row.enquiry_details),
    status: String(row.status) as EnquiryStatus,
    internal_notes: String(row.internal_notes ?? ""),
    consent_given: Boolean(row.consent_given),
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}

function generateReferenceId(prefix: "IRISH" | "ENQ"): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `${prefix}-${y}${m}${d}-${rand}`;
}

// ---------- Public Read Queries ----------

export function getSiteSettings(): SiteSettings {
  const db = getDb();
  const row = db.prepare("SELECT value FROM site_settings WHERE key = ?").get("main") as
    | { value: string }
    | undefined;
  if (!row) return DEFAULT_SITE_SETTINGS;
  return { ...DEFAULT_SITE_SETTINGS, ...safeJsonParse<Partial<SiteSettings>>(row.value, {}) };
}

export function getCategories(includeInactive = false): ServiceCategory[] {
  const db = getDb();
  const sql = includeInactive
    ? "SELECT * FROM service_categories ORDER BY sort_order ASC, name ASC"
    : "SELECT * FROM service_categories WHERE is_active = 1 ORDER BY sort_order ASC, name ASC";
  const rows = db.prepare(sql).all() as Record<string, unknown>[];
  return rows.map(mapCategory);
}

export function getServices(includeUnpublished = false): ServiceItem[] {
  const db = getDb();
  const whereClause = includeUnpublished
    ? ""
    : "WHERE s.is_published = 1 AND c.is_active = 1";
  const rows = db
    .prepare(
      `SELECT s.*, c.slug AS category_slug, c.name AS category_name
       FROM services s
       JOIN service_categories c ON s.category_id = c.id
       ${whereClause}
       ORDER BY s.sort_order ASC, s.title ASC`
    )
    .all() as Record<string, unknown>[];
  return rows.map(mapService);
}

export function getServiceBySlug(slug: string, includeUnpublished = false): ServiceItem | null {
  const db = getDb();
  const extra = includeUnpublished ? "" : "AND s.is_published = 1 AND c.is_active = 1";
  const row = db
    .prepare(
      `SELECT s.*, c.slug AS category_slug, c.name AS category_name
       FROM services s
       JOIN service_categories c ON s.category_id = c.id
       WHERE s.slug = ? ${extra}
       LIMIT 1`
    )
    .get(slug) as Record<string, unknown> | undefined;
  return row ? mapService(row) : null;
}

export function getServiceById(id: string): ServiceItem | null {
  const db = getDb();
  const row = db
    .prepare(
      `SELECT s.*, c.slug AS category_slug, c.name AS category_name
       FROM services s
       JOIN service_categories c ON s.category_id = c.id
       WHERE s.id = ?
       LIMIT 1`
    )
    .get(id) as Record<string, unknown> | undefined;
  return row ? mapService(row) : null;
}

export function getDoorstepLocations(): DoorstepLocation[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM doorstep_locations ORDER BY sort_order ASC, city_name ASC")
    .all() as Record<string, unknown>[];
  return rows.map(mapDoorstepLocation);
}

export function getFaqs(includeUnpublished = false): FaqItem[] {
  const db = getDb();
  const sql = includeUnpublished
    ? "SELECT * FROM faqs ORDER BY sort_order ASC"
    : "SELECT * FROM faqs WHERE is_published = 1 ORDER BY sort_order ASC";
  const rows = db.prepare(sql).all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    question: String(r.question),
    answer: String(r.answer),
    sort_order: Number(r.sort_order ?? 0),
    is_published: Boolean(r.is_published),
  }));
}

// ---------- Bookings & Tracking ----------

export function createBooking(input: {
  service_id: string;
  customer_name: string;
  mobile_number: string;
  email: string;
  city_location: string;
  address_summary: string;
  service_mode: "online" | "doorstep";
  preferred_date: string;
  preferred_time_slot: string;
  customer_notes: string;
  consent_given: boolean;
}): BookingRecord {
  const db = getDb();
  const service = getServiceById(input.service_id);
  if (!service || !service.is_published) {
    throw new Error("Selected service is not currently available.");
  }

  let doorstepFee = 0;
  if (input.service_mode === "doorstep") {
    if (!service.doorstep_available) {
      throw new Error("Doorstep assistance is not available for the selected service.");
    }
    const loc = db
      .prepare("SELECT * FROM doorstep_locations WHERE LOWER(city_name) = LOWER(?) LIMIT 1")
      .get(input.city_location) as Record<string, unknown> | undefined;
    if (loc) {
      if (!Boolean(loc.is_available)) {
        throw new Error(
          `Doorstep visits are currently not active in ${String(loc.city_name)}. Please select Online Assistance instead.`
        );
      }
      doorstepFee = Number(loc.doorstep_fee_inr ?? 0);
    } else {
      doorstepFee = 149; // fallback for custom Punjab location when doorstep requested
    }
  }

  const now = new Date().toISOString();
  const id = crypto.randomUUID();
  let requestId = generateReferenceId("IRISH");
  while (db.prepare("SELECT 1 FROM bookings WHERE request_id = ?").get(requestId)) {
    requestId = generateReferenceId("IRISH");
  }

  const mobileLast4 = input.mobile_number.slice(-4);
  const publicNote =
    input.service_mode === "doorstep"
      ? "Booking received. Our coordinator will call you to confirm the doorstep visit slot and document checklist."
      : "Booking received. Our specialist will reach out shortly with your document checklist and next steps.";

  db.prepare(
    `INSERT INTO bookings (
      id, request_id, service_id, service_title, category_name,
      customer_name, mobile_number, mobile_last4, email,
      city_location, address_summary, service_mode, preferred_date, preferred_time_slot,
      customer_notes, assistance_fee_inr, doorstep_fee_inr, govt_fee_note,
      status, public_status_note, internal_notes, consent_given, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New Request', ?, '', ?, ?, ?)`
  ).run(
    id,
    requestId,
    service.id,
    service.title,
    service.category_name ?? "Digital Service",
    input.customer_name,
    input.mobile_number,
    mobileLast4,
    input.email,
    input.city_location,
    input.address_summary,
    input.service_mode,
    input.preferred_date,
    input.preferred_time_slot,
    input.customer_notes,
    service.assistance_fee_inr,
    doorstepFee,
    service.govt_fee_note,
    publicNote,
    input.consent_given ? 1 : 0,
    now,
    now
  );

  const created = db.prepare("SELECT * FROM bookings WHERE id = ?").get(id) as Record<string, unknown>;
  return mapBooking(created);
}

export function trackBooking(
  requestId: string,
  mobileVerification: string
): PublicTrackedBooking | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM bookings WHERE UPPER(request_id) = UPPER(?) LIMIT 1")
    .get(requestId) as Record<string, unknown> | undefined;
  if (!row) return null;

  const fullMobile = String(row.mobile_number);
  const last4 = String(row.mobile_last4);
  const matches =
    mobileVerification.length === 4
      ? mobileVerification === last4
      : mobileVerification === fullMobile;

  if (!matches) return null;

  return {
    request_id: String(row.request_id),
    service_title: String(row.service_title),
    category_name: String(row.category_name),
    customer_name: String(row.customer_name),
    city_location: String(row.city_location),
    service_mode: row.service_mode === "doorstep" ? "doorstep" : "online",
    preferred_date: String(row.preferred_date ?? ""),
    preferred_time_slot: String(row.preferred_time_slot ?? ""),
    assistance_fee_inr: Number(row.assistance_fee_inr ?? 0),
    doorstep_fee_inr: Number(row.doorstep_fee_inr ?? 0),
    govt_fee_note: String(row.govt_fee_note ?? ""),
    status: String(row.status) as BookingStatus,
    public_status_note: String(row.public_status_note ?? ""),
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}

// ---------- Enquiries ----------

export function createEnquiry(input: {
  customer_name: string;
  mobile_number: string;
  email: string;
  service_category: string;
  service_name: string;
  city_location: string;
  preferred_contact_method: "WhatsApp" | "Phone Call" | "Email";
  enquiry_details: string;
  consent_given: boolean;
}): EnquiryRecord {
  const db = getDb();
  const now = new Date().toISOString();
  const id = crypto.randomUUID();
  let referenceId = generateReferenceId("ENQ");
  while (db.prepare("SELECT 1 FROM enquiries WHERE reference_id = ?").get(referenceId)) {
    referenceId = generateReferenceId("ENQ");
  }

  db.prepare(
    `INSERT INTO enquiries (
      id, reference_id, customer_name, mobile_number, email,
      service_category, service_name, city_location,
      preferred_contact_method, enquiry_details, status, internal_notes,
      consent_given, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New', '', ?, ?, ?)`
  ).run(
    id,
    referenceId,
    input.customer_name,
    input.mobile_number,
    input.email,
    input.service_category,
    input.service_name,
    input.city_location,
    input.preferred_contact_method,
    input.enquiry_details,
    input.consent_given ? 1 : 0,
    now,
    now
  );

  const row = db.prepare("SELECT * FROM enquiries WHERE id = ?").get(id) as Record<string, unknown>;
  return mapEnquiry(row);
}

// ---------- Admin Auth & Dashboard ----------

export function authenticateAdmin(email: string, password: string): AdminUser | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM admin_users WHERE LOWER(email) = LOWER(?) AND is_active = 1 LIMIT 1")
    .get(email) as Record<string, unknown> | undefined;
  if (!row) return null;

  const valid = verifyPassword(password, String(row.password_hash));
  if (!valid) return null;

  return {
    id: String(row.id),
    email: String(row.email),
    full_name: String(row.full_name),
    role: row.role === "staff" ? "staff" : "admin",
    is_active: Boolean(row.is_active),
  };
}

export function getDashboardStats(): DashboardStats {
  const db = getDb();
  const totalEnquiries = (db.prepare("SELECT COUNT(*) as c FROM enquiries").get() as { c: number }).c;
  const newBookings = (
    db.prepare("SELECT COUNT(*) as c FROM bookings WHERE status = 'New Request'").get() as { c: number }
  ).c;
  const pendingRequests = (
    db
      .prepare(
        "SELECT COUNT(*) as c FROM bookings WHERE status IN ('New Request', 'Contacted', 'Documents Pending', 'In Progress')"
      )
      .get() as { c: number }
  ).c;
  const completedRequests = (
    db.prepare("SELECT COUNT(*) as c FROM bookings WHERE status = 'Completed'").get() as { c: number }
  ).c;
  const totalServices = (db.prepare("SELECT COUNT(*) as c FROM services").get() as { c: number }).c;
  const publishedServices = (
    db.prepare("SELECT COUNT(*) as c FROM services WHERE is_published = 1").get() as { c: number }
  ).c;

  return {
    total_enquiries: totalEnquiries,
    new_bookings: newBookings,
    pending_requests: pendingRequests,
    completed_requests: completedRequests,
    total_services: totalServices,
    published_services: publishedServices,
  };
}

export function listBookings(filters?: { status?: string; search?: string }): BookingRecord[] {
  const db = getDb();
  const clauses: string[] = [];
  const params: string[] = [];

  if (filters?.status && filters.status !== "ALL") {
    clauses.push("status = ?");
    params.push(filters.status);
  }
  if (filters?.search?.trim()) {
    const q = `%${filters.search.trim()}%`;
    clauses.push(
      "(request_id LIKE ? OR customer_name LIKE ? OR mobile_number LIKE ? OR service_title LIKE ? OR city_location LIKE ?)"
    );
    params.push(q, q, q, q, q);
  }

  const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
  const rows = db
    .prepare(`SELECT * FROM bookings ${where} ORDER BY created_at DESC`)
    .all(...params) as Record<string, unknown>[];
  return rows.map(mapBooking);
}

export function updateBooking(
  id: string,
  input: { status: BookingStatus; public_status_note: string; internal_notes: string }
): BookingRecord | null {
  const db = getDb();
  const now = new Date().toISOString();
  const res = db
    .prepare(
      `UPDATE bookings
       SET status = ?, public_status_note = ?, internal_notes = ?, updated_at = ?
       WHERE id = ?`
    )
    .run(input.status, input.public_status_note, input.internal_notes, now, id);
  if (res.changes === 0) return null;
  const row = db.prepare("SELECT * FROM bookings WHERE id = ?").get(id) as Record<string, unknown>;
  return mapBooking(row);
}

export function deleteBooking(id: string): boolean {
  const db = getDb();
  const res = db.prepare("DELETE FROM bookings WHERE id = ?").run(id);
  return res.changes > 0;
}

export function listEnquiries(): EnquiryRecord[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM enquiries ORDER BY created_at DESC")
    .all() as Record<string, unknown>[];
  return rows.map(mapEnquiry);
}

export function updateEnquiry(
  id: string,
  input: { status: EnquiryStatus; internal_notes: string }
): EnquiryRecord | null {
  const db = getDb();
  const now = new Date().toISOString();
  const res = db
    .prepare("UPDATE enquiries SET status = ?, internal_notes = ?, updated_at = ? WHERE id = ?")
    .run(input.status, input.internal_notes, now, id);
  if (res.changes === 0) return null;
  const row = db.prepare("SELECT * FROM enquiries WHERE id = ?").get(id) as Record<string, unknown>;
  return mapEnquiry(row);
}

export function upsertService(
  input: Omit<ServiceItem, "id" | "updated_at" | "category_slug" | "category_name">,
  existingId?: string
): ServiceItem {
  const db = getDb();
  const now = new Date().toISOString();

  if (existingId) {
    db.prepare(
      `UPDATE services SET
        category_id = ?, slug = ?, title = ?, short_description = ?, full_description = ?,
        eligibility = ?, required_documents = ?, application_process = ?, expected_processing = ?,
        assistance_fee_inr = ?, govt_fee_inr = ?, govt_fee_note = ?, disclaimers = ?, faqs = ?,
        doorstep_available = ?, is_popular = ?, is_published = ?, sort_order = ?, updated_at = ?
       WHERE id = ?`
    ).run(
      input.category_id,
      input.slug,
      input.title,
      input.short_description,
      input.full_description,
      input.eligibility,
      JSON.stringify(input.required_documents),
      JSON.stringify(input.application_process),
      input.expected_processing,
      input.assistance_fee_inr,
      input.govt_fee_inr,
      input.govt_fee_note,
      JSON.stringify(input.disclaimers),
      JSON.stringify(input.faqs),
      input.doorstep_available ? 1 : 0,
      input.is_popular ? 1 : 0,
      input.is_published ? 1 : 0,
      input.sort_order,
      now,
      existingId
    );
    const updated = getServiceById(existingId);
    if (!updated) throw new Error("Service not found after update.");
    return updated;
  }

  const id = `svc-${crypto.randomUUID().slice(0, 8)}`;
  db.prepare(
    `INSERT INTO services (
      id, category_id, slug, title, short_description, full_description, eligibility,
      required_documents, application_process, expected_processing,
      assistance_fee_inr, govt_fee_inr, govt_fee_note, disclaimers, faqs,
      doorstep_available, is_popular, is_published, sort_order, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    input.category_id,
    input.slug,
    input.title,
    input.short_description,
    input.full_description,
    input.eligibility,
    JSON.stringify(input.required_documents),
    JSON.stringify(input.application_process),
    input.expected_processing,
    input.assistance_fee_inr,
    input.govt_fee_inr,
    input.govt_fee_note,
    JSON.stringify(input.disclaimers),
    JSON.stringify(input.faqs),
    input.doorstep_available ? 1 : 0,
    input.is_popular ? 1 : 0,
    input.is_published ? 1 : 0,
    input.sort_order,
    now,
    now
  );

  const created = getServiceById(id);
  if (!created) throw new Error("Service creation failed.");
  return created;
}

export function deleteService(id: string): boolean {
  const db = getDb();
  const res = db.prepare("DELETE FROM services WHERE id = ?").run(id);
  return res.changes > 0;
}

export function upsertCategory(
  input: Omit<ServiceCategory, "id">,
  existingId?: string
): ServiceCategory {
  const db = getDb();
  const now = new Date().toISOString();
  if (existingId) {
    db.prepare(
      `UPDATE service_categories SET slug = ?, name = ?, description = ?, icon_name = ?, sort_order = ?, is_active = ? WHERE id = ?`
    ).run(
      input.slug,
      input.name,
      input.description,
      input.icon_name,
      input.sort_order,
      input.is_active ? 1 : 0,
      existingId
    );
    const row = db
      .prepare("SELECT * FROM service_categories WHERE id = ?")
      .get(existingId) as Record<string, unknown>;
    return mapCategory(row);
  }
  const id = `cat-${crypto.randomUUID().slice(0, 8)}`;
  db.prepare(
    `INSERT INTO service_categories (id, slug, name, description, icon_name, sort_order, is_active, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    input.slug,
    input.name,
    input.description,
    input.icon_name,
    input.sort_order,
    input.is_active ? 1 : 0,
    now
  );
  const row = db.prepare("SELECT * FROM service_categories WHERE id = ?").get(id) as Record<
    string,
    unknown
  >;
  return mapCategory(row);
}

export function deleteCategory(id: string): boolean {
  const db = getDb();
  const res = db.prepare("DELETE FROM service_categories WHERE id = ?").run(id);
  return res.changes > 0;
}

export function upsertDoorstepLocation(
  input: Omit<DoorstepLocation, "id">,
  existingId?: string
): DoorstepLocation {
  const db = getDb();
  if (existingId) {
    db.prepare(
      `UPDATE doorstep_locations
       SET city_name = ?, area_coverage = ?, is_available = ?, doorstep_fee_inr = ?, estimated_visit_window = ?, sort_order = ?
       WHERE id = ?`
    ).run(
      input.city_name,
      input.area_coverage,
      input.is_available ? 1 : 0,
      input.doorstep_fee_inr,
      input.estimated_visit_window,
      input.sort_order,
      existingId
    );
    const row = db
      .prepare("SELECT * FROM doorstep_locations WHERE id = ?")
      .get(existingId) as Record<string, unknown>;
    return mapDoorstepLocation(row);
  }
  const id = `loc-${crypto.randomUUID().slice(0, 8)}`;
  db.prepare(
    `INSERT INTO doorstep_locations (id, city_name, area_coverage, is_available, doorstep_fee_inr, estimated_visit_window, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    input.city_name,
    input.area_coverage,
    input.is_available ? 1 : 0,
    input.doorstep_fee_inr,
    input.estimated_visit_window,
    input.sort_order
  );
  const row = db
    .prepare("SELECT * FROM doorstep_locations WHERE id = ?")
    .get(id) as Record<string, unknown>;
  return mapDoorstepLocation(row);
}

export function deleteDoorstepLocation(id: string): boolean {
  const db = getDb();
  const res = db.prepare("DELETE FROM doorstep_locations WHERE id = ?").run(id);
  return res.changes > 0;
}

export function upsertFaq(input: Omit<FaqItem, "id">, existingId?: string): FaqItem {
  const db = getDb();
  if (existingId) {
    db.prepare(
      "UPDATE faqs SET question = ?, answer = ?, sort_order = ?, is_published = ? WHERE id = ?"
    ).run(
      input.question,
      input.answer,
      input.sort_order,
      input.is_published ? 1 : 0,
      existingId
    );
    const row = db.prepare("SELECT * FROM faqs WHERE id = ?").get(existingId) as Record<
      string,
      unknown
    >;
    return {
      id: String(row.id),
      question: String(row.question),
      answer: String(row.answer),
      sort_order: Number(row.sort_order),
      is_published: Boolean(row.is_published),
    };
  }
  const id = `faq-${crypto.randomUUID().slice(0, 8)}`;
  db.prepare(
    "INSERT INTO faqs (id, question, answer, sort_order, is_published) VALUES (?, ?, ?, ?, ?)"
  ).run(id, input.question, input.answer, input.sort_order, input.is_published ? 1 : 0);
  const row = db.prepare("SELECT * FROM faqs WHERE id = ?").get(id) as Record<string, unknown>;
  return {
    id: String(row.id),
    question: String(row.question),
    answer: String(row.answer),
    sort_order: Number(row.sort_order),
    is_published: Boolean(row.is_published),
  };
}

export function deleteFaq(id: string): boolean {
  const db = getDb();
  const res = db.prepare("DELETE FROM faqs WHERE id = ?").run(id);
  return res.changes > 0;
}

export function updateSiteSettings(input: SiteSettings): SiteSettings {
  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO site_settings (key, value, updated_at) VALUES ('main', ?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`
  ).run(JSON.stringify(input), now);
  return getSiteSettings();
}
