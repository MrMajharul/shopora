import type { FooterColumn, NavItem } from "@/types";

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "Shop", href: "/shop" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Customer Service",
    links: [
      { label: "Shipping & Delivery", href: "/contact#shipping" },
      { label: "Returns & Exchanges", href: "/contact#returns" },
      { label: "Size & Fit Guide", href: "/about#size-guide" },
      { label: "Care Instructions", href: "/about#care" },
      { label: "Client Concierge", href: "/contact" },
    ],
  },
];
