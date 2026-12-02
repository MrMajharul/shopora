export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  currency: "USD" | "EUR";
  locale: string;
  freeShippingThreshold: number;
}
