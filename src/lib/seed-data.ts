import type { SiteSettings } from "./types";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brand_name: "IRISH Digital",
  tagline: "Your Digital Needs, Delivered to Your Doorstep.",
  hero_headline: "Your Digital Needs,\nDelivered to Your Doorstep.",
  hero_description:
    "Professional digital assistance, online services, and convenient doorstep support. Everything you need, made simple.",
  doorstep_headline: "Digital Services at Your Doorstep.",
  doorstep_description:
    "Can't visit a service center? Contact IRISH Digital to request convenient assistance from your home.",
  whatsapp_number: "919876500000",
  support_phone: "+91 98765 00000 (Placeholder — edit in Admin)",
  support_email: "support@irishdigital.example",
  office_address:
    "SCO 12, Sector 60, Mohali, Punjab 160059 (Placeholder Address — edit in Admin)",
  business_hours: "Mon – Sat, 9:30 AM – 7:00 PM IST",
  service_region: "Punjab, India",
  default_disclaimer:
    "IRISH Digital is a private digital documentation and application assistance provider. We are not a government department or an official government portal. Application approval, verification, and processing timelines are solely decided by the respective government authority or institution.",
};

export const SEED_CATEGORIES = [
  {
    id: "cat-pan-card",
    slug: "pan-card",
    name: "PAN Card",
    description: "New PAN application, correction, and reprint assistance.",
    icon_name: "CreditCard",
    sort_order: 1,
    is_active: true,
  },
  {
    id: "cat-aadhaar",
    slug: "aadhaar-assistance",
    name: "Aadhaar Assistance",
    description:
      "Process guidance, document checklist, and authorized center appointment assistance.",
    icon_name: "Fingerprint",
    sort_order: 2,
    is_active: true,
  },
  {
    id: "cat-voter",
    slug: "voter-services",
    name: "Voter Services",
    description:
      "New voter registration, correction guidance, and application status assistance.",
    icon_name: "Vote",
    sort_order: 3,
    is_active: true,
  },
  {
    id: "cat-dl",
    slug: "driving-licence",
    name: "Driving Licence",
    description:
      "Learner's licence, driving licence, renewal, correction, and RTO appointment assistance.",
    icon_name: "Car",
    sort_order: 4,
    is_active: true,
  },
  {
    id: "cat-govt-docs",
    slug: "government-documents",
    name: "Government Documents",
    description:
      "Income, residence, caste, birth certificate, and Punjab state document assistance.",
    icon_name: "Landmark",
    sort_order: 5,
    is_active: true,
  },
  {
    id: "cat-student",
    slug: "student-services",
    name: "Student Services",
    description:
      "Scholarship forms, college/university admissions, and exam registration assistance.",
    icon_name: "GraduationCap",
    sort_order: 6,
    is_active: true,
  },
  {
    id: "cat-other",
    slug: "other-digital-services",
    name: "Other Digital Services",
    description:
      "Online form filling, scanning/printing, PDF editing, passport photos, and resumes.",
    icon_name: "Laptop",
    sort_order: 7,
    is_active: true,
  },
];

const STANDARD_DISCLAIMER =
  "IRISH Digital is an independent digital assistance service and is not a government department. Approval, verification, and processing timelines depend solely on the concerned authority.";
const VERIFY_DOCS_NOTE =
  "Document lists are indicative guidance—please verify current requirements on the official portal (our team also confirms them before submission).";

export const SEED_SERVICES = [
  {
    id: "svc-pan-new",
    category_id: "cat-pan-card",
    slug: "new-pan-card-application-assistance",
    title: "New PAN Card Application Assistance",
    short_description:
      "Complete form preparation, photo/signature sizing, and guided submission for your first PAN card.",
    full_description:
      "We help first-time applicants, students, and professionals prepare and submit Form 49A cleanly through authorized PAN portals, minimizing photo/signature dimension rejections and clerical mistakes.",
    eligibility:
      "Individuals and Indian citizens who do not already hold an allotted PAN card. Minors apply through a parent or guardian.",
    required_documents: [
      "Valid Proof of Identity (as listed on the official Protean / UTIITSL portal)",
      "Valid Proof of Address (as listed on the official portal)",
      "Valid Proof of Date of Birth",
      "Passport-size photographs & signature scan (prepared by our team)",
      VERIFY_DOCS_NOTE,
    ],
    application_process: [
      "Book the service online or request doorstep document review.",
      "Our specialist verifies your supporting document list and prepares photo/signature specifications.",
      "Review all form details before guided submission on the official PAN portal.",
      "Receive your official acknowledgement number to track dispatch.",
    ],
    expected_processing:
      "Typically 7 to 15 working days for e-PAN / physical dispatch as per official agency schedules.",
    assistance_fee_inr: 199,
    govt_fee_inr: 107,
    govt_fee_note:
      "Standard statutory PAN fee (approx. ₹107 for Indian address via official portal) is payable separately at actuals.",
    disclaimers: [
      STANDARD_DISCLAIMER,
      "PAN allotment is decided solely by the Income Tax Department / authorized PAN agencies.",
    ],
    faqs: [
      {
        question: "Do I have to upload my documents on this website?",
        answer:
          "No. For privacy and security, we do not collect identity document uploads through public website forms.",
      },
      {
        question: "Are government portal fees included in ₹199?",
        answer:
          "No. ₹199 is IRISH Digital's assistance fee. Statutory portal fees are shown separately and paid at actuals.",
      },
    ],
    doorstep_available: true,
    is_popular: true,
    is_published: true,
    sort_order: 1,
  },
  {
    id: "svc-pan-correction",
    category_id: "cat-pan-card",
    slug: "pan-card-correction-assistance",
    title: "PAN Card Correction Assistance",
    short_description:
      "Guided support for name, date of birth, father's name, photo, or signature updates on your existing PAN.",
    full_description:
      "If your PAN card has a spelling error, outdated photo, or mismatched demographic details, IRISH Digital prepares your correction form accurately and guides supporting proof formatting.",
    eligibility: "Existing PAN card holders requiring demographic or photo/signature updates.",
    required_documents: [
      "Existing PAN reference details",
      "Valid supporting proof matching the requested change (as accepted by the official portal)",
      "Identity & address proof as applicable",
      VERIFY_DOCS_NOTE,
    ],
    application_process: [
      "Book PAN Correction Assistance online or at your doorstep.",
      "Confirm the exact correction fields and required supporting proof.",
      "Review prepared form and submit via authorized PAN facilitation channel.",
      "Track official acknowledgement status until card dispatch.",
    ],
    expected_processing:
      "Usually 10 to 20 working days depending on verification by the issuing agency.",
    assistance_fee_inr: 199,
    govt_fee_inr: 107,
    govt_fee_note: "Official PAN correction portal fee is payable separately at actuals.",
    disclaimers: [STANDARD_DISCLAIMER],
    faqs: [
      {
        question: "Can you guarantee approval of a name change?",
        answer:
          "We ensure accurate application filing and supporting proof guidance; approval remains with the Income Tax Department / PAN agency.",
      },
    ],
    doorstep_available: true,
    is_popular: false,
    is_published: true,
    sort_order: 2,
  },
  {
    id: "svc-pan-reprint",
    category_id: "cat-pan-card",
    slug: "pan-card-reprint-assistance",
    title: "PAN Card Reprint Assistance",
    short_description:
      "Quick assistance for re-ordering a physical PAN card if yours is lost, damaged, or unreadable.",
    full_description:
      "Need a replacement physical PAN card without changing existing details? We guide you through the official PAN reprint request and delivery tracking.",
    eligibility: "Existing PAN holders whose PAN details are already accurate and active.",
    required_documents: [
      "Existing PAN number & date of birth reference",
      "Access to Aadhaar/mobile verification if required directly on the official portal during your session",
      VERIFY_DOCS_NOTE,
    ],
    application_process: [
      "Submit a booking request for PAN Reprint Assistance.",
      "Our team verifies eligibility and walks you through the official reprint portal steps.",
      "Complete payment of statutory reprint fee directly as applicable and receive dispatch tracking.",
    ],
    expected_processing:
      "Typically 7 to 14 working days for speed post dispatch by the PAN agency.",
    assistance_fee_inr: 129,
    govt_fee_inr: 50,
    govt_fee_note:
      "Official PAN reprint fee (approx. ₹50 within India) is payable separately as per current portal charges.",
    disclaimers: [STANDARD_DISCLAIMER, "We never store your OTPs or passwords."],
    faqs: [
      {
        question: "Can I update my address during a reprint?",
        answer:
          "Reprint sends the card to your existing address on record. Choose PAN Correction Assistance if your address needs updating.",
      },
    ],
    doorstep_available: true,
    is_popular: false,
    is_published: true,
    sort_order: 3,
  },
  {
    id: "svc-aadhaar-guidance",
    category_id: "cat-aadhaar",
    slug: "aadhaar-update-guidance-and-appointment-assistance",
    title: "Aadhaar Update Guidance & Appointment Assistance",
    short_description:
      "Process guidance, document checklist verification, and authorized Aadhaar Seva Kendra appointment booking.",
    full_description:
      "We help residents understand Aadhaar update rules, verify supporting documents against UIDAI's official list, and schedule appointments at authorized Aadhaar Seva Kendras or bank/post office enrollment centers.",
    eligibility:
      "Residents seeking clarity on Aadhaar address updates, mobile linking, or biometric updates.",
    required_documents: [
      "Valid Proof of Identity / Address as listed in the official UIDAI document list",
      "Active mobile number (for center appointment or self-service OTP where applicable)",
      VERIFY_DOCS_NOTE,
    ],
    application_process: [
      "Book Aadhaar Assistance online or request a call/doorstep checklist check.",
      "We clarify whether your update can be done via myAadhaar or requires an authorized center visit.",
      "We verify your supporting document checklist and assist with appointment scheduling.",
      "Visit the authorized UIDAI channel to complete biometric or demographic verification.",
    ],
    expected_processing:
      "Appointment scheduling is immediate; Aadhaar update processing is solely handled by UIDAI (typically 7 to 30 days).",
    assistance_fee_inr: 99,
    govt_fee_inr: 50,
    govt_fee_note:
      "UIDAI center fees (e.g., ₹50 demographic / ₹100 biometric as notified by UIDAI) are paid directly at the authorized center.",
    disclaimers: [
      "Mandatory Notice: Biometric updates, mobile number updates, and restricted demographic updates MUST be completed in person through authorized UIDAI channels (Aadhaar Seva Kendra / authorized centers).",
      "IRISH Digital NEVER requests, stores, or processes Aadhaar biometrics, passwords, or OTPs.",
      STANDARD_DISCLAIMER,
    ],
    faqs: [
      {
        question: "Can IRISH Digital update my Aadhaar biometrics or mobile number from home?",
        answer:
          "No. Biometric and mobile updates must be completed directly at an authorized UIDAI center. We assist with process guidance, document readiness, and appointment booking.",
      },
    ],
    doorstep_available: true,
    is_popular: true,
    is_published: true,
    sort_order: 4,
  },
  {
    id: "svc-voter-new",
    category_id: "cat-voter",
    slug: "new-voter-registration-assistance",
    title: "New Voter Registration Assistance",
    short_description:
      "Guided Form 6 preparation and online submission for first-time voters in Punjab.",
    full_description:
      "Turning 18 or registering for the first time? IRISH Digital prepares your photograph specifications, checks residence and age document readiness, and guides your Form 6 submission on the official Voters' Service Portal.",
    eligibility:
      "Indian citizens aged 18+ on the qualifying date residing ordinarily in a Punjab assembly constituency.",
    required_documents: [
      "Recent passport-size photograph",
      "Proof of Date of Birth / Age (as accepted on official Voters' Service Portal)",
      "Proof of Ordinary Residence in Punjab",
      VERIFY_DOCS_NOTE,
    ],
    application_process: [
      "Submit a booking online or request doorstep support.",
      "Our team checks your document list and prepares your photograph to portal specs.",
      "Guided submission on the official Election Commission portal with reference number.",
      "Track BLO verification and assist with e-EPIC download guidance later.",
    ],
    expected_processing:
      "Subject to BLO field verification and Electoral Registration Officer (ERO) approval schedules (typically 3 to 8 weeks).",
    assistance_fee_inr: 129,
    govt_fee_inr: 0,
    govt_fee_note: "No government fee applies to online voter registration.",
    disclaimers: [
      STANDARD_DISCLAIMER,
      "Electoral roll inclusion depends on official BLO and ERO verification.",
    ],
    faqs: [
      {
        question: "Can students living in hostels or rented accommodation apply?",
        answer:
          "Yes, subject to ordinary residence rules and valid proof accepted on the Voters' Service Portal.",
      },
    ],
    doorstep_available: true,
    is_popular: true,
    is_published: true,
    sort_order: 5,
  },
  {
    id: "svc-voter-correction",
    category_id: "cat-voter",
    slug: "voter-correction-and-status-assistance",
    title: "Voter ID Correction & Status Assistance",
    short_description:
      "Guidance for constituency shifting, name/address corrections (Form 8), and application status tracking.",
    full_description:
      "Moved to a new address in Punjab or noticed an error on your Voter ID? We guide your Form 8 correction/shifting request and help check existing application statuses.",
    eligibility: "Existing registered voters needing demographic updates, replacement card, or status guidance.",
    required_documents: [
      "Existing EPIC (Voter ID) number",
      "Supporting proof for correction or new residence (per official portal list)",
      VERIFY_DOCS_NOTE,
    ],
    application_process: [
      "Book Voter Correction & Status Assistance.",
      "Confirm whether you need correction, constituency shifting, or status checking.",
      "Guided portal filing and reference number sharing.",
    ],
    expected_processing:
      "Status checks are instant; Form 8 corrections depend on ERO/BLO verification schedules.",
    assistance_fee_inr: 129,
    govt_fee_inr: 0,
    govt_fee_note: "No statutory government fee applies.",
    disclaimers: [STANDARD_DISCLAIMER],
    faqs: [
      {
        question: "Can senior citizens get doorstep assistance for voter corrections?",
        answer:
          "Yes, doorstep assistance is available across supported Punjab cities.",
      },
    ],
    doorstep_available: true,
    is_popular: false,
    is_published: true,
    sort_order: 6,
  },
  {
    id: "svc-dl-learners",
    category_id: "cat-dl",
    slug: "learners-licence-application-assistance",
    title: "Learner's Licence Application Assistance",
    short_description:
      "Sarathi Parivahan form filling, Form 1/1A guidance, and RTO learner test slot booking.",
    full_description:
      "Applying for your first Learner's Licence? IRISH Digital guides you through Sarathi Parivahan application preparation, photo/signature formatting, document checklist, and RTO appointment scheduling.",
    eligibility:
      "Applicants meeting statutory age and medical eligibility for the chosen vehicle category.",
    required_documents: [
      "Age and Address Proof acceptable on Parivahan Sarathi portal",
      "Passport photograph & signature scan",
      "Medical Form 1 / 1A (where applicable by age/class)",
      VERIFY_DOCS_NOTE,
    ],
    application_process: [
      "Select Learner's Licence Assistance and your city.",
      "We review document readiness and prepare your online Sarathi application.",
      "Schedule your RTO appointment / online learner test workflow as applicable.",
      "Receive confirmation slip and RTO visit checklist.",
    ],
    expected_processing:
      "Application & slot booking completed promptly; test scheduling and issuance depend on Punjab RTO availability.",
    assistance_fee_inr: 249,
    govt_fee_inr: null,
    govt_fee_note:
      "Official Parivahan / RTO fees vary by vehicle class and are paid separately as per official challan.",
    disclaimers: [
      STANDARD_DISCLAIMER,
      "Passing the official learner test and complying with RTO verification is mandatory.",
    ],
    faqs: [
      {
        question: "Do I have to take the learner test myself?",
        answer: "Yes, every applicant must personally complete the official test as required by the transport authority.",
      },
    ],
    doorstep_available: true,
    is_popular: true,
    is_published: true,
    sort_order: 7,
  },
  {
    id: "svc-dl-permanent",
    category_id: "cat-dl",
    slug: "driving-licence-renewal-and-correction-assistance",
    title: "Driving Licence, Renewal & Correction Assistance",
    short_description:
      "Permanent DL application, DL renewal, address/name correction, and RTO appointment support.",
    full_description:
      "Complete form and appointment assistance for permanent Driving Licence after holding a valid Learner's Licence, timely DL renewal, or demographic corrections on Parivahan Sarathi.",
    eligibility:
      "Holders of an eligible Learner's Licence (at least 30 days old) or existing Driving Licence holders.",
    required_documents: [
      "Valid Learner's Licence or existing Driving Licence details",
      "Address / identity proof and Medical Form 1A (for age 40+ or commercial class as per norms)",
      VERIFY_DOCS_NOTE,
    ],
    application_process: [
      "Share whether you need a Permanent DL, Renewal, or Correction.",
      "We prepare the Sarathi form, annexure checklist, and book your RTO track/biometric slot.",
      "Attend the RTO appointment with original documents as guided.",
    ],
    expected_processing:
      "Slot booking is immediate; driving test approval and smart card dispatch depend on the concerned RTO.",
    assistance_fee_inr: 299,
    govt_fee_inr: null,
    govt_fee_note:
      "Official RTO and smart card fees vary by service and are payable separately at actuals.",
    disclaimers: [
      STANDARD_DISCLAIMER,
      "Physical driving skill test and biometric capture must be completed personally at the RTO.",
    ],
    faqs: [
      {
        question: "Can IRISH Digital help reschedule a missed RTO slot?",
        answer: "Yes, we assist with slot rescheduling as permitted by the Parivahan portal rules.",
      },
    ],
    doorstep_available: true,
    is_popular: false,
    is_published: true,
    sort_order: 8,
  },
  {
    id: "svc-govt-income-residence",
    category_id: "cat-govt-docs",
    slug: "income-and-residence-certificate-assistance",
    title: "Income & Residence Certificate Assistance",
    short_description:
      "Punjab Income and Residence (Domicile) certificate application preparation and proforma support.",
    full_description:
      "Essential for college admissions, scholarships, and state recruitment—our team helps prepare error-free Punjab e-District / Sewa applications, self-declarations, and organized document sets.",
    eligibility: "Residents of Punjab requiring Income or Residence certificates.",
    required_documents: [
      "Identity and Punjab Address Proof",
      "Self-declaration / family income details as required on Punjab Sewa forms",
      VERIFY_DOCS_NOTE,
    ],
    application_process: [
      "Choose Income, Residence, or both when booking.",
      "Our team prepares the required proformas and verifies document completeness.",
      "Guided filing / Sewa Kendra readiness kit and acknowledgement tracking.",
    ],
    expected_processing:
      "Typically 7 to 21 working days depending on Tehsildar / Patwari field verification.",
    assistance_fee_inr: 199,
    govt_fee_inr: null,
    govt_fee_note:
      "Official Punjab Sewa / e-District statutory fees are separate and paid at actuals.",
    disclaimers: [
      STANDARD_DISCLAIMER,
      "Issuance depends on verification by the competent revenue authority.",
    ],
    faqs: [
      {
        question: "Do you help prepare the self-declaration format?",
        answer: "Yes, we prepare the standard declaration format and document checklist for your application.",
      },
    ],
    doorstep_available: true,
    is_popular: true,
    is_published: true,
    sort_order: 9,
  },
  {
    id: "svc-govt-caste-birth",
    category_id: "cat-govt-docs",
    slug: "caste-birth-and-state-certificate-guidance",
    title: "Caste, Birth & State Document Assistance",
    short_description:
      "Guided application support for Caste certificates, Birth certificate corrections/copies, and Punjab state docs.",
    full_description:
      "Whether applying for a Caste certificate, guiding a municipal Birth certificate application/correction, or handling state-specific documentation in Punjab, IRISH Digital organizes your paperwork cleanly.",
    eligibility: "Punjab residents needing state certificate documentation guidance.",
    required_documents: [
      "Applicant Identity & Address Proof",
      "Supporting municipal, hospital, or family lineage records (as applicable to certificate type)",
      VERIFY_DOCS_NOTE,
    ],
    application_process: [
      "Tell us the exact state certificate you need.",
      "We verify applicable supporting document requirements and format declarations.",
      "Guided online submission or Sewa/Municipal readiness preparation.",
    ],
    expected_processing:
      "Depends on Municipal Corporation / Tehsil / Registrar of Births & Deaths verification timelines.",
    assistance_fee_inr: 229,
    govt_fee_inr: null,
    govt_fee_note: "Statutory Sewa or Municipal fees apply separately at actuals.",
    disclaimers: [STANDARD_DISCLAIMER],
    faqs: [
      {
        question: "Do you cover other Punjab state-specific forms too?",
        answer: "Yes, share your specific certificate requirement in the booking notes and our team will confirm scope and charges.",
      },
    ],
    doorstep_available: true,
    is_popular: false,
    is_published: true,
    sort_order: 10,
  },
  {
    id: "svc-student-scholarship-admission",
    category_id: "cat-student",
    slug: "scholarship-and-college-admission-form-assistance",
    title: "Scholarship & College Admission Form Assistance",
    short_description:
      "Accurate online form filling for scholarships, university portals, and college admissions.",
    full_description:
      "Avoid deadline panic and upload rejections. We assist students with National/State Scholarship Portal forms, university admissions, photo/signature resizing, and PDF document bundling.",
    eligibility: "School, college, and postgraduate students applying within official portal deadlines.",
    required_documents: [
      "Academic marksheets and admission/bonafide details",
      "Passport photo & signature scan",
      "Income/Caste/Residence certificate references (if applicable)",
      VERIFY_DOCS_NOTE,
    ],
    application_process: [
      "Share the scholarship or university portal details when booking.",
      "We format all PDFs and photos to exact KB/pixel requirements.",
      "Review every field live with you before final lock & submission.",
    ],
    expected_processing:
      "Same-day form preparation; scholarship sanction or admission allotment depends on the institution/department.",
    assistance_fee_inr: 149,
    govt_fee_inr: null,
    govt_fee_note: "Any institutional application fee is paid separately by the student.",
    disclaimers: [
      STANDARD_DISCLAIMER,
      "Scholarship approval and admission selection are governed strictly by the institution or awarding authority.",
    ],
    faqs: [
      {
        question: "Do you support Punjab university and state scholarship portals?",
        answer: "Yes, we assist with central, state, and university admission/scholarship portals.",
      },
    ],
    doorstep_available: true,
    is_popular: true,
    is_published: true,
    sort_order: 11,
  },
  {
    id: "svc-student-exam",
    category_id: "cat-student",
    slug: "examination-registration-assistance",
    title: "Examination Registration Assistance",
    short_description:
      "Clean, verified online registration for competitive exams, entrance tests, and board portals.",
    full_description:
      "We help aspirants complete examination forms accurately—handling strict photograph background/date rules, signature crops, PDF merges, and fee receipt downloads.",
    eligibility: "Students and job aspirants registering for notified examinations.",
    required_documents: [
      "Academic qualifications & personal details per exam notification",
      "Photo, signature, and thumb/declaration scans if mandated by the exam portal",
      VERIFY_DOCS_NOTE,
    ],
    application_process: [
      "Book at least 2–3 days before the exam deadline where possible.",
      "Prepare formatted uploads and verify category/center preferences.",
      "Confirm preview and download confirmation page.",
    ],
    expected_processing: "Completed within hours (subject to official exam portal availability).",
    assistance_fee_inr: 149,
    govt_fee_inr: null,
    govt_fee_note: "Official examination fees are separate and paid at actuals.",
    disclaimers: [
      STANDARD_DISCLAIMER,
      "Exam eligibility and admit card issuance rest solely with the conducting board/commission.",
    ],
    faqs: [
      {
        question: "Can you resize photos to strict 20KB–50KB limits?",
        answer: "Yes, exact image and PDF sizing is included.",
      },
    ],
    doorstep_available: true,
    is_popular: false,
    is_published: true,
    sort_order: 12,
  },
  {
    id: "svc-other-form-status",
    category_id: "cat-other",
    slug: "online-form-filling-and-status-guidance",
    title: "Online Form Filling & Application Status Guidance",
    short_description:
      "General online form filling support and step-by-step guidance to check pending application statuses.",
    full_description:
      "Need help filling an unfamiliar online portal form or checking the current status of a submitted government/institutional application? Our team walks you through clearly.",
    eligibility: "Citizens, senior citizens, and professionals needing guided online form assistance.",
    required_documents: [
      "Portal URL / form details or existing acknowledgement/application reference number",
    ],
    application_process: [
      "Book the service and describe the form or status check needed.",
      "Our specialist reviews requirements and assists online or at your doorstep.",
      "Receive your confirmation PDF or clear status summary.",
    ],
    expected_processing: "Same day.",
    assistance_fee_inr: 99,
    govt_fee_inr: 0,
    govt_fee_note: "Any third-party portal fee (if applicable) is separate.",
    disclaimers: [STANDARD_DISCLAIMER],
    faqs: [
      {
        question: "Is this helpful for senior citizens who find portals confusing?",
        answer: "Yes! We explain every step in plain language and offer doorstep visits in covered cities.",
      },
    ],
    doorstep_available: true,
    is_popular: true,
    is_published: true,
    sort_order: 13,
  },
  {
    id: "svc-other-pdf-scan",
    category_id: "cat-other",
    slug: "document-scanning-printing-and-pdf-editing",
    title: "Document Scanning, Printing & PDF Editing",
    short_description:
      "High-clarity scanning, color/B&W printing, PDF merging, splitting, and size compression.",
    full_description:
      "Portals rejecting your PDFs for being too large or multi-page? We scan, crop, brighten, merge, reorder, and compress PDFs cleanly while keeping text crisp and readable.",
    eligibility: "Open to all individuals, students, and businesses.",
    required_documents: ["Physical documents (for scanning/printing) or digital files for PDF editing"],
    application_process: [
      "Book online or request doorstep pickup/print delivery in serviceable zones.",
      "Files are scanned/edited to your required page order and KB size.",
      "Delivered digitally or as crisp prints.",
    ],
    expected_processing: "Usually completed within a few hours.",
    assistance_fee_inr: 79,
    govt_fee_inr: 0,
    govt_fee_note: "No government fee applies. Printing volume charges (if bulk) confirmed upfront.",
    disclaimers: ["Bulk printing rates are quoted transparently before processing."],
    faqs: [
      {
        question: "Will compressed PDFs remain readable?",
        answer: "Yes, we optimize resolution and contrast so text remains sharp under strict upload limits.",
      },
    ],
    doorstep_available: true,
    is_popular: false,
    is_published: true,
    sort_order: 14,
  },
  {
    id: "svc-other-photo-resume",
    category_id: "cat-other",
    slug: "passport-photo-preparation-and-resume-creation",
    title: "Passport Photo Preparation & Resume / CV Creation",
    short_description:
      "Portal-ready passport photo sizing and modern, clean professional Resume / CV design.",
    full_description:
      "Get cleanly formatted passport-size photo sheets (digital or print-ready) for visa/exam/ID portals, or work with us to build a clear, modern Resume / CV tailored to your career goals.",
    eligibility: "Job seekers, students, and applicants needing photo formatting or CV creation.",
    required_documents: [
      "High-resolution portrait photo (for photo prep) or education/work history details (for CV)",
    ],
    application_process: [
      "Book online and choose Photo Preparation, Resume Creation, or both.",
      "Share your career summary or photo requirements with our specialist.",
      "Review the draft and receive final PDF / Word / print-ready image files.",
    ],
    expected_processing: "Photo prep in 1–2 hours; Resume/CV within 24 hours.",
    assistance_fee_inr: 149,
    govt_fee_inr: 0,
    govt_fee_note: "No government fee applies.",
    disclaimers: ["Up to 2 revision rounds included for Resume / CV drafting."],
    faqs: [
      {
        question: "Do I get both PDF and editable formats for my Resume?",
        answer: "Yes, we provide a clean ATS-friendly PDF along with an editable document copy.",
      },
    ],
    doorstep_available: true,
    is_popular: true,
    is_published: true,
    sort_order: 15,
  },
];

export const SEED_DOORSTEP_LOCATIONS = [
  {
    id: "loc-mohali",
    city_name: "Mohali (SAS Nagar)",
    area_coverage: "Phases 1–11, Sectors 56–88, Kharar Road, Zirakpur border",
    is_available: true,
    doorstep_fee_inr: 99,
    estimated_visit_window: "Same day or next working day",
    sort_order: 1,
  },
  {
    id: "loc-chandigarh",
    city_name: "Chandigarh Tricity & Zirakpur",
    area_coverage: "Chandigarh Sectors, Zirakpur, Panchkula urban areas",
    is_available: true,
    doorstep_fee_inr: 129,
    estimated_visit_window: "Within 24 hours",
    sort_order: 2,
  },
  {
    id: "loc-ludhiana",
    city_name: "Ludhiana",
    area_coverage: "Model Town, Sarabha Nagar, Civil Lines, Dugri, Ferozepur Road",
    is_available: true,
    doorstep_fee_inr: 149,
    estimated_visit_window: "Next working day",
    sort_order: 3,
  },
  {
    id: "loc-jalandhar",
    city_name: "Jalandhar",
    area_coverage: "Model Town, Urban Estate, Civil Lines, Cantt Road",
    is_available: true,
    doorstep_fee_inr: 149,
    estimated_visit_window: "Next working day",
    sort_order: 4,
  },
  {
    id: "loc-amritsar",
    city_name: "Amritsar",
    area_coverage: "Ranjit Avenue, Mall Road, Majitha Road, Civil Lines",
    is_available: true,
    doorstep_fee_inr: 149,
    estimated_visit_window: "1–2 working days",
    sort_order: 5,
  },
  {
    id: "loc-patiala",
    city_name: "Patiala",
    area_coverage: "Urban Estate, Model Town, Leela Bhawan, Tripuri",
    is_available: true,
    doorstep_fee_inr: 149,
    estimated_visit_window: "1–2 working days",
    sort_order: 6,
  },
  {
    id: "loc-other-punjab",
    city_name: "Other Punjab Cities (Online / On Request)",
    area_coverage: "Remote online assistance available across all Punjab districts",
    is_available: false,
    doorstep_fee_inr: 0,
    estimated_visit_window: "Online support immediately; doorstep subject to confirmation",
    sort_order: 7,
  },
];

export const SEED_FAQS = [
  {
    id: "faq-1",
    question: "How can I book a service with IRISH Digital?",
    answer:
      "You can click 'Book a Service' or 'Apply Now' on any service card, enter your contact details, choose Online or Doorstep mode, and submit. You immediately receive a unique Request ID (e.g., IRISH-20261207-XXXX) to track progress, and our team contacts you with next steps.",
    sort_order: 1,
    is_published: true,
  },
  {
    id: "faq-2",
    question: "What documents are required for an application?",
    answer:
      "Each service detail page lists an indicative document checklist. Because official departments update requirements periodically, our specialist verifies the exact current list against official portal rules before submission. Public website forms never ask you to upload sensitive ID copies.",
    sort_order: 2,
    is_published: true,
  },
  {
    id: "faq-3",
    question: "How much does a service cost?",
    answer:
      "IRISH Digital's assistance fee is displayed transparently on every service card and detail page. If you select doorstep assistance, the location-based visit fee is shown clearly before booking. Any official government or institutional fees are separate and paid at actuals.",
    sort_order: 3,
    is_published: true,
  },
  {
    id: "faq-4",
    question: "Can I request doorstep assistance in Punjab?",
    answer:
      "Yes. Doorstep assistance is available across supported Punjab cities listed in the Doorstep Service section. Select your city to view availability, visit charges, and book a preferred date and time slot. In non-doorstep towns, immediate online and WhatsApp assistance is available.",
    sort_order: 4,
    is_published: true,
  },
  {
    id: "faq-5",
    question: "How long does processing take?",
    answer:
      "We prepare and submit applications promptly once your documents are ready. However, processing time, verification, and final approval depend solely on the relevant government authority, university, or board—IRISH Digital cannot guarantee approval or expedite official departmental timelines.",
    sort_order: 5,
    is_published: true,
  },
  {
    id: "faq-6",
    question: "Can I track my application or service request?",
    answer:
      "Yes. Visit the 'Track Request' page and enter your Request ID along with your mobile number (or its last 4 digits) to check your real-time status from New Request through Completed.",
    sort_order: 6,
    is_published: true,
  },
  {
    id: "faq-7",
    question: "Are government fees included in the service charges?",
    answer:
      "No. Our displayed charges cover IRISH Digital's professional assistance, document preparation, and support. Official government, RTO, PAN, or exam portal fees are shown separately where applicable and paid at actuals.",
    sort_order: 7,
    is_published: true,
  },
  {
    id: "faq-8",
    question: "Is my personal information secure?",
    answer:
      "Yes. We minimize data collection by only requesting basic contact and service details in online forms. We never collect or store customer passwords, OTPs, or Aadhaar biometrics. All admin operations use encrypted authentication and server-side validation.",
    sort_order: 8,
    is_published: true,
  },
];
