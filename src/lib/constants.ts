import type { SiteConfig } from "@/types";

export const SITE_CONFIG: SiteConfig = {
  name: "SHOPORA",
  tagline: "Architectural minimalism in fine natural textiles.",
  description:
    "Curated contemporary wardrobe essentials crafted with quiet luxury, sculptural silhouettes, and enduring materials.",
  currency: "USD",
  locale: "en-US",
  freeShippingThreshold: 100,
};

export const STANDARD_SHIPPING_FEE = 12;
export const EXPRESS_SHIPPING_FEE = 24;

export const DESIGN_TOKENS = {
  background: "#FAF9F6",
  primary: "#171717",
  secondary: "#777777",
  accent: "#C49A6C",
  surface: "#F3F1EC",
  border: "#E6E2DA",
} as const;
