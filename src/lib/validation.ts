import { z } from "zod";
import { normalizeIndianMobile } from "./security";

const indianMobileSchema = z
  .string()
  .trim()
  .transform((val) => normalizeIndianMobile(val))
  .refine((val) => /^[6-9]\d{9}$/.test(val), {
    message: "Please enter a valid 10-digit Indian mobile number.",
  });

const optionalEmailSchema = z
  .string()
  .trim()
  .max(120)
  .optional()
  .default("")
  .refine((val) => !val || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
    message: "Please enter a valid email address.",
  });

export const bookingCreateSchema = z.object({
  service_id: z.string().trim().min(1, "Please select a service."),
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name is too long."),
  mobile_number: indianMobileSchema,
  email: optionalEmailSchema,
  city_location: z
    .string()
    .trim()
    .min(2, "Please select or enter your city / location.")
    .max(100),
  address_summary: z.string().trim().max(260).optional().default(""),
  service_mode: z.enum(["online", "doorstep"]),
  preferred_date: z.string().trim().max(40).optional().default(""),
  preferred_time_slot: z.string().trim().max(60).optional().default(""),
  customer_notes: z.string().trim().max(800).optional().default(""),
  consent_given: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm consent so our team can contact you regarding your request.",
    }),
  }),
  // Honeypot anti-spam trap (must stay empty)
  website_url: z.string().max(0, "Invalid submission.").optional().default(""),
});

export const enquiryCreateSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100),
  mobile_number: indianMobileSchema,
  email: optionalEmailSchema,
  service_category: z.string().trim().min(1, "Please select a category.").max(100),
  service_name: z.string().trim().min(1, "Please select a service.").max(140),
  city_location: z.string().trim().min(2, "Please enter your city or location.").max(100),
  preferred_contact_method: z.enum(["WhatsApp", "Phone Call", "Email"]),
  enquiry_details: z
    .string()
    .trim()
    .min(8, "Please briefly describe what assistance you need (minimum 8 characters).")
    .max(1000),
  consent_given: z.literal(true, {
    errorMap: () => ({
      message: "Please agree to the privacy notice so we can respond to your enquiry.",
    }),
  }),
  website_url: z.string().max(0, "Invalid submission.").optional().default(""),
});

export const trackQuerySchema = z.object({
  request_id: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^IRISH-\d{8}-[A-Z0-9]{4,8}$/, "Enter a valid Request ID (e.g., IRISH-20261207-A1B2)."),
  mobile_verification: z
    .string()
    .trim()
    .transform((v) => v.replace(/\D/g, ""))
    .refine((v) => v.length === 4 || v.length === 10, {
      message: "Enter your 10-digit mobile number or its last 4 digits.",
    }),
});

export const adminLoginSchema = z.object({
  email: z.string().trim().email("Enter a valid administrator email."),
  password: z.string().min(6, "Password is required.").max(128),
});

export const bookingUpdateSchema = z.object({
  status: z.enum([
    "New Request",
    "Contacted",
    "Documents Pending",
    "In Progress",
    "Completed",
    "Cancelled",
  ]),
  public_status_note: z.string().trim().max(500).optional().default(""),
  internal_notes: z.string().trim().max(1500).optional().default(""),
});

export const enquiryUpdateSchema = z.object({
  status: z.enum(["New", "Contacted", "Resolved", "Archived"]),
  internal_notes: z.string().trim().max(1500).optional().default(""),
});

export const serviceInputSchema = z.object({
  category_id: z.string().trim().min(1),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens.")
    .min(2)
    .max(100),
  title: z.string().trim().min(3).max(140),
  short_description: z.string().trim().min(10).max(280),
  full_description: z.string().trim().min(15).max(3000),
  eligibility: z.string().trim().max(1500).optional().default(""),
  required_documents: z.array(z.string().trim().min(1)).max(30),
  application_process: z.array(z.string().trim().min(1)).max(20),
  expected_processing: z.string().trim().min(3).max(400),
  assistance_fee_inr: z.coerce.number().int().min(0).max(100000),
  govt_fee_inr: z.union([z.coerce.number().int().min(0).max(100000), z.null()]).optional().default(null),
  govt_fee_note: z.string().trim().max(400).optional().default(""),
  disclaimers: z.array(z.string().trim().min(1)).max(15),
  faqs: z
    .array(
      z.object({
        question: z.string().trim().min(3).max(300),
        answer: z.string().trim().min(3).max(1200),
      })
    )
    .max(15),
  doorstep_available: z.boolean(),
  is_popular: z.boolean(),
  is_published: z.boolean(),
  sort_order: z.coerce.number().int().min(0).max(9999).default(0),
});

export const categoryInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9-]+$/)
    .min(2)
    .max(80),
  name: z.string().trim().min(2).max(100),
  description: z.string().trim().max(300).optional().default(""),
  icon_name: z.string().trim().min(1).max(40).default("FileText"),
  sort_order: z.coerce.number().int().min(0).max(999).default(0),
  is_active: z.boolean().default(true),
});

export const doorstepLocationSchema = z.object({
  city_name: z.string().trim().min(2).max(100),
  area_coverage: z.string().trim().max(240).optional().default(""),
  is_available: z.boolean(),
  doorstep_fee_inr: z.coerce.number().int().min(0).max(10000),
  estimated_visit_window: z.string().trim().min(2).max(120),
  sort_order: z.coerce.number().int().min(0).max(999).default(0),
});

export const faqInputSchema = z.object({
  question: z.string().trim().min(5).max(300),
  answer: z.string().trim().min(10).max(1500),
  sort_order: z.coerce.number().int().min(0).max(999).default(0),
  is_published: z.boolean().default(true),
});

export const siteSettingsSchema = z.object({
  brand_name: z.string().trim().min(2).max(80),
  tagline: z.string().trim().min(5).max(180),
  hero_headline: z.string().trim().min(5).max(200),
  hero_description: z.string().trim().min(10).max(400),
  doorstep_headline: z.string().trim().min(5).max(180),
  doorstep_description: z.string().trim().min(10).max(400),
  whatsapp_number: z
    .string()
    .trim()
    .transform((v) => v.replace(/\D/g, ""))
    .refine((v) => v.length >= 10 && v.length <= 15, {
      message: "Enter WhatsApp number with country code (e.g., 919876500000).",
    }),
  support_phone: z.string().trim().min(6).max(60),
  support_email: z.string().trim().email(),
  office_address: z.string().trim().min(5).max(260),
  business_hours: z.string().trim().min(3).max(120),
  service_region: z.string().trim().min(2).max(100),
  default_disclaimer: z.string().trim().min(10).max(800),
});
