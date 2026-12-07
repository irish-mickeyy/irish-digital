import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const PORT = 3105;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const tempDbPath = path.join(os.tmpdir(), `irish-e2e-${Date.now()}.db`);

const env = {
  ...process.env,
  NODE_ENV: "development", // allow http cookie on localhost in test
  SQLITE_DB_PATH: tempDbPath,
  ADMIN_BOOTSTRAP_EMAIL: "e2e-admin@irishdigital.example",
  ADMIN_BOOTSTRAP_PASSWORD: "E2ePassword!2026",
  ADMIN_SESSION_SECRET: "e2e-session-secret-more-than-32-characters",
};

const nextBin = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
const server = spawn(process.execPath, [nextBin, "start", "-p", String(PORT), "-H", "127.0.0.1"], {
  env,
  stdio: ["ignore", "pipe", "pipe"],
});

async function waitForServer(timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${BASE_URL}/api/catalog`);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error("Timed out waiting for Next.js server to start");
}

async function runTests() {
  await waitForServer();

  // 1. Public pages & SEO routes
  for (const route of [
    "/",
    "/services",
    "/services/new-pan-card-application-assistance",
    "/book",
    "/track",
    "/about",
    "/contact",
    "/legal/privacy-policy",
    "/legal/terms",
    "/legal/refund-policy",
    "/legal/disclaimer",
    "/sitemap.xml",
    "/robots.txt",
  ]) {
    const res = await fetch(`${BASE_URL}${route}`);
    assert.equal(res.status, 200, `Expected 200 for ${route}`);
    if (route === "/") {
      assert.equal(res.headers.get("x-frame-options"), "DENY");
      assert.equal(res.headers.get("x-content-type-options"), "nosniff");
      const html = await res.text();
      assert.ok(html.includes("IRISH Digital"), "Homepage should contain brand name");
      assert.ok(html.includes("Your Digital Needs"), "Homepage should contain hero headline");
    }
  }

  // 2. Public catalog API
  const catRes = await fetch(`${BASE_URL}/api/catalog`);
  const catData = await catRes.json();
  assert.equal(catData.ok, true);
  assert.equal(catData.categories.length, 7);
  assert.equal(catData.services.length, 15);
  assert.equal(catData.faqs.length, 8);

  // 3. Reject spam honeypot & invalid mobile on /api/bookings
  const spamRes = await fetch(`${BASE_URL}/api/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: catData.services[0].id,
      customer_name: "Spam Bot",
      mobile_number: "9876543210",
      city_location: "Mohali (SAS Nagar)",
      service_mode: "online",
      consent_given: true,
      website_url: "https://spam.invalid",
    }),
  });
  assert.equal(spamRes.status, 400, "Honeypot submission must be rejected");

  // 4. Create valid doorstep booking
  const bookRes = await fetch(`${BASE_URL}/api/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: catData.services[0].id,
      customer_name: "Harpreet Kaur",
      mobile_number: "9876543210",
      email: "harpreet@example.com",
      city_location: "Mohali (SAS Nagar)",
      address_summary: "Phase 3B2",
      service_mode: "doorstep",
      preferred_date: "2026-12-12",
      preferred_time_slot: "Morning (9:30 AM – 12:30 PM)",
      customer_notes: "First PAN application",
      consent_given: true,
      website_url: "",
    }),
  });
  assert.equal(bookRes.status, 201);
  const bookJson = await bookRes.json();
  assert.match(bookJson.booking.request_id, /^IRISH-\d{8}-[A-Z0-9]{4}$/);
  assert.equal(bookJson.booking.doorstep_fee_inr, 99);

  // 5. Track booking with valid & invalid verification
  const trackBad = await fetch(`${BASE_URL}/api/track`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      request_id: bookJson.booking.request_id,
      mobile_verification: "9999",
    }),
  });
  assert.equal(trackBad.status, 404);

  const trackOk = await fetch(`${BASE_URL}/api/track`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      request_id: bookJson.booking.request_id,
      mobile_verification: "3210",
    }),
  });
  assert.equal(trackOk.status, 200);
  const trackJson = await trackOk.json();
  assert.equal(trackJson.booking.status, "New Request");
  assert.equal("internal_notes" in trackJson.booking, false);

  // 6. Submit customer enquiry
  const enqRes = await fetch(`${BASE_URL}/api/enquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      customer_name: "Manpreet Singh",
      mobile_number: "9811122233",
      email: "",
      service_category: "Student Services",
      service_name: "Scholarship & College Admission Form Assistance",
      city_location: "Ludhiana",
      preferred_contact_method: "WhatsApp",
      enquiry_details: "Need help preparing scholarship PDF documents.",
      consent_given: true,
      website_url: "",
    }),
  });
  assert.equal(enqRes.status, 201);
  const enqJson = await enqRes.json();
  assert.match(enqJson.enquiry.reference_id, /^ENQ-\d{8}-[A-Z0-9]{4}$/);

  // 7. Admin routes must reject unauthenticated requests
  const unauthOverview = await fetch(`${BASE_URL}/api/admin/overview`);
  assert.equal(unauthOverview.status, 401);

  const unauthPage = await fetch(`${BASE_URL}/admin`, { redirect: "manual" });
  assert.equal(unauthPage.status, 307);

  // 8. Admin login & protected operations
  const loginRes = await fetch(`${BASE_URL}/api/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "e2e-admin@irishdigital.example",
      password: "E2ePassword!2026",
    }),
  });
  assert.equal(loginRes.status, 200);
  const setCookie = loginRes.headers.get("set-cookie");
  assert.ok(setCookie, "Expected session cookie on login");
  const cookieHeader = setCookie.split(";")[0];

  const overviewRes = await fetch(`${BASE_URL}/api/admin/overview`, {
    headers: { Cookie: cookieHeader },
  });
  assert.equal(overviewRes.status, 200);
  const overviewJson = await overviewRes.json();
  assert.equal(overviewJson.stats.new_bookings, 1);
  assert.equal(overviewJson.stats.total_enquiries, 1);

  // 9. Admin updates booking status & verifies via /api/track
  const bookingId = overviewJson.bookings[0].id;
  const patchRes = await fetch(`${BASE_URL}/api/admin/bookings/${bookingId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Cookie: cookieHeader,
    },
    body: JSON.stringify({
      status: "In Progress",
      public_status_note: "Document checklist verified with applicant.",
      internal_notes: "Private staff note",
    }),
  });
  assert.equal(patchRes.status, 200);

  const trackUpdated = await fetch(`${BASE_URL}/api/track`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      request_id: bookJson.booking.request_id,
      mobile_verification: "3210",
    }),
  });
  const trackUpdatedJson = await trackUpdated.json();
  assert.equal(trackUpdatedJson.booking.status, "In Progress");
  assert.equal(
    trackUpdatedJson.booking.public_status_note,
    "Document checklist verified with applicant."
  );
  assert.equal("internal_notes" in trackUpdatedJson.booking, false);

  // 10. Admin CSV export
  const csvRes = await fetch(`${BASE_URL}/api/admin/bookings/export`, {
    headers: { Cookie: cookieHeader },
  });
  assert.equal(csvRes.status, 200);
  const csvText = await csvRes.text();
  assert.ok(csvText.includes(bookJson.booking.request_id));

  console.log("E2E VERIFICATION PASSED: All public, booking, tracking, security, SEO, and admin workflows succeeded.");
}

try {
  await runTests();
} finally {
  server.kill();
  for (const suffix of ["", "-wal", "-shm"]) {
    try {
      fs.unlinkSync(`${tempDbPath}${suffix}`);
    } catch {
      // ignore cleanup errors
    }
  }
}
