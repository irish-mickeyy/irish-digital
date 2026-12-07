export type BookingStatus =
  | "New Request"
  | "Contacted"
  | "Documents Pending"
  | "In Progress"
  | "Completed"
  | "Cancelled";

export type EnquiryStatus = "New" | "Contacted" | "Resolved" | "Archived";

export type ServiceMode = "online" | "doorstep";

export type ContactMethod = "WhatsApp" | "Phone Call" | "Email";

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon_name: string;
  sort_order: number;
  is_active: boolean;
}

export interface ServiceItem {
  id: string;
  category_id: string;
  category_slug?: string;
  category_name?: string;
  slug: string;
  title: string;
  short_description: string;
  full_description: string;
  eligibility: string;
  required_documents: string[];
  application_process: string[];
  expected_processing: string;
  assistance_fee_inr: number;
  govt_fee_inr: number | null;
  govt_fee_note: string;
  disclaimers: string[];
  faqs: ServiceFaq[];
  doorstep_available: boolean;
  is_popular: boolean;
  is_published: boolean;
  sort_order: number;
  updated_at: string;
}

export interface DoorstepLocation {
  id: string;
  city_name: string;
  area_coverage: string;
  is_available: boolean;
  doorstep_fee_inr: number;
  estimated_visit_window: string;
  sort_order: number;
}

export interface BookingRecord {
  id: string;
  request_id: string;
  service_id: string | null;
  service_title: string;
  category_name: string;
  customer_name: string;
  mobile_number: string;
  mobile_last4: string;
  email: string;
  city_location: string;
  address_summary: string;
  service_mode: ServiceMode;
  preferred_date: string;
  preferred_time_slot: string;
  customer_notes: string;
  assistance_fee_inr: number;
  doorstep_fee_inr: number;
  govt_fee_note: string;
  status: BookingStatus;
  public_status_note: string;
  internal_notes: string;
  consent_given: boolean;
  created_at: string;
  updated_at: string;
}

export interface PublicTrackedBooking {
  request_id: string;
  service_title: string;
  category_name: string;
  customer_name: string;
  city_location: string;
  service_mode: ServiceMode;
  preferred_date: string;
  preferred_time_slot: string;
  assistance_fee_inr: number;
  doorstep_fee_inr: number;
  govt_fee_note: string;
  status: BookingStatus;
  public_status_note: string;
  created_at: string;
  updated_at: string;
}

export interface EnquiryRecord {
  id: string;
  reference_id: string;
  customer_name: string;
  mobile_number: string;
  email: string;
  service_category: string;
  service_name: string;
  city_location: string;
  preferred_contact_method: ContactMethod;
  enquiry_details: string;
  status: EnquiryStatus;
  internal_notes: string;
  consent_given: boolean;
  created_at: string;
  updated_at: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  sort_order: number;
  is_published: boolean;
}

export interface SiteSettings {
  brand_name: string;
  tagline: string;
  hero_headline: string;
  hero_description: string;
  doorstep_headline: string;
  doorstep_description: string;
  whatsapp_number: string;
  support_phone: string;
  support_email: string;
  office_address: string;
  business_hours: string;
  service_region: string;
  default_disclaimer: string;
}

export interface AdminUser {
  id: string;
  email: string;
  full_name: string;
  role: "admin" | "staff";
  is_active: boolean;
}

export interface DashboardStats {
  total_enquiries: number;
  new_bookings: number;
  pending_requests: number;
  completed_requests: number;
  total_services: number;
  published_services: number;
}
