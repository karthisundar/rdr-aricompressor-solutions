import { businessConfig } from "@/config/business";
import { siteConfig } from "@/config/site";

export function generateWhatsAppUrl(message: string): string {
  const phoneNumber = businessConfig.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

// Alias for backward compatibility with existing imports
export const whatsappUrl = generateWhatsAppUrl;

export const whatsappMessages = {
  general: [
    "Hello RDR Air Solutions,",
    "",
    "I would like to enquire about your industrial air compressor solutions and service support.",
    "",
    "Please share more details.",
    "Thank you.",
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
      "Thank you."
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
      "Please contact me regarding service availability and support.",
      "Thank you."
    );
    return lines.join("\n");
  },

  rental: [
    "Hello RDR Air Solutions,",
    "",
    "I would like to enquire about industrial air compressor rental options.",
    "Please share availability and pricing.",
    "Thank you.",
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
      "Please share availability, compatibility guidance, and pricing.",
      "Thank you."
    );
    return lines.join("\n");
  },

  contactEnquiry: (data: {
    name: string;
    company?: string;
    mobile: string;
    email?: string;
    category?: string;
    productName?: string;
    message: string;
  }) => {
    const lines = [
      "Hello RDR Air Solutions,",
      "",
      "I would like to submit an enquiry:",
      `Name: ${data.name}`,
    ];
    if (data.company) lines.push(`Company: ${data.company}`);
    lines.push(`Mobile: ${data.mobile}`);
    if (data.email) lines.push(`Email: ${data.email}`);
    if (data.category) lines.push(`Product Category: ${data.category}`);
    if (data.productName) lines.push(`Product / Service: ${data.productName}`);
    lines.push(`Message: ${data.message}`, "", "Please contact me with further details.", "Thank you.");
    return lines.join("\n");
  },
};
