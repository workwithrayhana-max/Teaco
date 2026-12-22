import type { Metadata } from "next";
import { SITE_CONFIG } from "./config";

export const SEO_TITLE = "Fico Tea | Traditional Samovar Black Tea Powder";
export const SEO_DESCRIPTION =
  "Discover Fico Tea traditional Samovar black tea powder for restaurants, cafeterias, tea shops, hotels, supermarkets, and grocery businesses in Kerala and UAE.";

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: SEO_TITLE,
    template: "%s | Fico Tea",
  },
  description: SEO_DESCRIPTION,
  keywords: [
    "Samovar tea powder",
    "Black tea powder",
    "Traditional black tea",
    "Tea powder supplier Kerala",
    "Tea powder wholesale Kerala",
    "Tea powder supplier UAE",
    "Wholesale tea powder UAE",
    "Tea powder for restaurants",
    "Tea powder for cafeterias",
    "Tea powder for tea shops",
    "Fico Tea",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [
      {
        url: "/images/fico-tea-packet.jpg",
        width: 828,
        height: 1069,
        alt: "Fico Tea Traditional Blend Samovar Black Tea Powder packaging",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: ["/images/fico-tea-packet.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export function getStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_CONFIG.siteUrl}/#organization`,
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.siteUrl,
        logo: `${SITE_CONFIG.siteUrl}/images/fico-tea-packet.jpg`,
        description: SEO_DESCRIPTION,
        areaServed: [
          {
            "@type": "State",
            name: "Kerala",
            containedInPlace: {
              "@type": "Country",
              name: "India",
            },
          },
          {
            "@type": "Country",
            name: "United Arab Emirates",
          },
        ],
      },
      {
        "@type": "Product",
        "@id": `${SITE_CONFIG.siteUrl}/#product`,
        name: SITE_CONFIG.productName,
        description:
          "Traditional Samovar Black Tea Powder crafted for restaurants, cafeterias, tea shops, hotels, supermarkets, and grocery businesses.",
        brand: {
          "@type": "Brand",
          name: SITE_CONFIG.brandName,
        },
        category: "Black Tea Powder / Samovar Tea",
        image: `${SITE_CONFIG.siteUrl}/images/fico-tea-packet.jpg`,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.siteUrl}/#website`,
        url: SITE_CONFIG.siteUrl,
        name: SITE_CONFIG.brandName,
        publisher: {
          "@id": `${SITE_CONFIG.siteUrl}/#organization`,
        },
      },
    ],
  };
}
