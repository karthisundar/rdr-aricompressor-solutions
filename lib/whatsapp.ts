import { businessConfig } from "@/config/business";
import { siteConfig } from "@/config/site";

export const WHATSAPP_NUMBER = businessConfig.whatsappNumber.replace(/\D/g, "");
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const createWhatsAppEnquiryUrl = (message: string): string => {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
};

export function generateWhatsAppUrl(message: string): string {
  return createWhatsAppEnquiryUrl(message);
}

// Alias for backward compatibility with existing imports
export const whatsappUrl = createWhatsAppEnquiryUrl;

export const whatsappMessages = {
  general: [
    "Hello RDR Air Solutions,",
    "",
    "I would like to make an enquiry about your industrial air compressor solutions and service support.",
    "",
    "Please contact me regarding this enquiry.",
  ].join("\n"),

  product: (productName: string, category?: string, slug?: string) => {
    const lines = [
      "Hello RDR Air Solutions,",
      "",
      "I am interested in the following product:",
      `Product Name: ${productName}`,
    ];
    if (category) lines.push(`Product Category: ${category}`);
    if (slug) lines.push(`Product Page: ${siteConfig.url}/products/${slug}/`);
    lines.push(
      "",
      "Please share the specifications, pricing, and availability.",
      "Please contact me regarding this enquiry."
    );
    return lines.join("\n");
  },

  service: (serviceType: string, compressorType?: string) => {
    const lines = [
      "Hello RDR Air Solutions,",
      "",
      "I would like to request compressor service assistance.",
      `Service Type: ${serviceType}`,
    ];
    if (compressorType) lines.push(`Compressor Type: ${compressorType}`);
    lines.push(
      "",
      "Please contact me regarding service availability and support."
    );
    return lines.join("\n");
  },

  rental: [
    "Hello RDR Air Solutions,",
    "",
    "I would like to enquire about industrial air compressor rental options.",
    "Please share availability and pricing.",
  ].join("\n"),

  spareParts: (partCategory?: string, productName?: string) => {
    const lines = [
      "Hello RDR Air Solutions,",
      "",
      "I would like to enquire about compressor spare parts.",
    ];
    if (partCategory) lines.push(`Part Category: ${partCategory}`);
    if (productName) lines.push(`Part / Item: ${productName}`);
    lines.push(
      "",
      "Please share availability, compatibility guidance, and pricing."
    );
    return lines.join("\n");
  },

  contactEnquiry: (data: {
    name: string;
    company?: string;
    mobile: string;
    email?: string;
    location?: string;
    category?: string;
    productName?: string;
    message: string;
  }) => {
    const lines = [
      "Hello RDR Air Solutions,",
      "",
      "I would like to make an enquiry.",
      "",
      `Name: ${data.name}`,
      `Company: ${data.company || "-"}`,
      `Mobile: ${data.mobile}`,
      `Email: ${data.email || "-"}`,
      `Location: ${data.location || "-"}`,
      `Product / Service: ${data.productName ? `${data.category || ""} — ${data.productName}`.trim() : data.category || "-"}`,
      `Enquiry: ${data.message}`,
      "",
      "Please contact me regarding this enquiry.",
    ];
    return lines.join("\n");
  },
};
