import { businessConfig } from "@/config/business";

export function whatsappUrl(message: string): string {
  return `https://wa.me/${businessConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const whatsappMessages = {
  general:
    "Hello RDR Air Solutions, I would like to enquire about your air compressor services.",
  product: (product: string) =>
    `Hello RDR Air Solutions, I would like to enquire about ${product}.`,
  service: (service: string) =>
    `Hello RDR Air Solutions, I need help with ${service}. Could you please assist?`,
  rental:
    "Hello RDR Air Solutions, I would like to enquire about compressor rental options.",
  spareParts:
    "Hello RDR Air Solutions, I would like to enquire about compressor spare parts.",
};
