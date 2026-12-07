export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const digits = phoneNumber.replace(/\D/g, "");
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${normalized}?text=${encoded}`;
}

export function buildServiceWhatsAppMessage(params: {
  serviceTitle: string;
  customerName?: string;
  cityLocation?: string;
}): string {
  const lines = [
    `Hello IRISH Digital,`,
    `I would like assistance with: *${params.serviceTitle}*`,
  ];
  if (params.customerName) lines.push(`Name: ${params.customerName}`);
  if (params.cityLocation) lines.push(`City/Location: ${params.cityLocation}`);
  lines.push(`Please share the required document checklist and next steps.`);
  return lines.join("\n");
}

export function buildBookingWhatsAppMessage(params: {
  requestId: string;
  serviceTitle: string;
  customerName: string;
  cityLocation: string;
  serviceMode: string;
}): string {
  return [
    `Hello IRISH Digital,`,
    `I have submitted a service booking request.`,
    `Request Reference: *${params.requestId}*`,
    `Service: ${params.serviceTitle}`,
    `Mode: ${params.serviceMode === "doorstep" ? "Doorstep Assistance" : "Online Assistance"}`,
    `Name: ${params.customerName}`,
    `Location: ${params.cityLocation}`,
    `Please confirm the next steps.`,
  ].join("\n");
}

export function buildEnquiryWhatsAppMessage(params: {
  customerName?: string;
  serviceCategory?: string;
  serviceName?: string;
  cityLocation?: string;
  enquiryDetails?: string;
  referenceId?: string;
}): string {
  const lines = [`Hello IRISH Digital, I have a digital service enquiry.`];
  if (params.referenceId) lines.push(`Reference ID: *${params.referenceId}*`);
  if (params.customerName) lines.push(`Name: ${params.customerName}`);
  if (params.serviceCategory) lines.push(`Category: ${params.serviceCategory}`);
  if (params.serviceName) lines.push(`Service: ${params.serviceName}`);
  if (params.cityLocation) lines.push(`City/Location: ${params.cityLocation}`);
  if (params.enquiryDetails) lines.push(`Details: ${params.enquiryDetails}`);
  return lines.join("\n");
}
