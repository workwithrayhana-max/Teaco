/**
 * Central Brand, Contact & WhatsApp Configuration for Fico Tea.
 * Update WHATSAPP_NUMBER (digits with country code, e.g. "919876543210" or "971501234567")
 * and contact details before production deployment.
 */

export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "YOUR_WHATSAPP_NUMBER";

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello Fico Tea, I am interested in your Samovar Black Tea Powder. Please share the product details and wholesale pricing.";

export function getWhatsAppUrl(customMessage?: string): string {
  const cleaned = WHATSAPP_NUMBER.replace(/[^0-9]/g, "");
  const target = cleaned.length > 0 ? cleaned : WHATSAPP_NUMBER;
  const text = encodeURIComponent(customMessage ?? DEFAULT_WHATSAPP_MESSAGE);
  return `https://wa.me/${target}?text=${text}`;
}

export const SITE_CONFIG = {
  brandName: "Fico Tea",
  productName: "Fico Tea – Black Tea Powder",
  productSubtitle: "Traditional Blend • Samovar Tea Powder",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ficotea.com",
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "enquiries@ficotea.com",
  markets: ["Kerala, India", "United Arab Emirates"],
  socialLinks: [
    {
      name: "Instagram",
      href: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://instagram.com",
      ariaLabel: "Fico Tea on Instagram",
    },
    {
      name: "Facebook",
      href: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "https://facebook.com",
      ariaLabel: "Fico Tea on Facebook",
    },
    {
      name: "LinkedIn",
      href: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "https://linkedin.com",
      ariaLabel: "Fico Tea on LinkedIn",
    },
  ],
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Product", href: "#product" },
  { label: "Why Fico Tea", href: "#why-fico-tea" },
  { label: "Contact", href: "#contact" },
] as const;

export const WHATSAPP_MESSAGES = {
  general: DEFAULT_WHATSAPP_MESSAGE,
  wholesalePrice:
    "Hello Fico Tea, I would like to enquire about wholesale pricing for Samovar Black Tea Powder.",
  productEnquiry:
    "Hello Fico Tea, please share more details about Fico Tea – Black Tea Powder (Traditional Blend) for business supply.",
  keralaEnquiry:
    "Hello Fico Tea, I am contacting from Kerala regarding business and wholesale tea powder supply.",
  uaeEnquiry:
    "Hello Fico Tea, I am contacting from the UAE regarding business and wholesale tea powder supply.",
  requirements:
    "Hello Fico Tea, I would like to discuss my business tea supply requirements and wholesale pricing.",
} as const;
