import { siteConfig } from "./site";
import { businessConfig } from "./business";

export const seoConfig = {
  siteName: siteConfig.name,
  baseUrl: siteConfig.url,
  defaultTitle: siteConfig.defaultTitle,
  defaultDescription: siteConfig.defaultDescription,
  defaultKeywords: [...siteConfig.defaultKeywords],
  company: siteConfig.name,
  logoUrl: siteConfig.url + siteConfig.logo,
  defaultOgImage: siteConfig.url + siteConfig.ogImage,
  phone: businessConfig.phone,
  email: businessConfig.email,
  address: businessConfig.address,
  city: businessConfig.address.city,
  state: businessConfig.address.state,
  country: businessConfig.address.country,
  postalCode: businessConfig.address.postalCode,
  businessType: "LocalBusiness",
  socialLinks: [] as string[],
};
