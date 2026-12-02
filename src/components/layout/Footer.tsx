import Link from "next/link";
import { FOOTER_COLUMNS } from "@/data";
import { SITE_CONFIG } from "@/lib";
import { Container } from "@/components/ui";
import { NewsletterForm } from "./NewsletterForm";

interface SocialItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const SOCIAL_LINKS: SocialItem[] = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
        <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3v6Z" />
      </svg>
    ),
  },
];

/**
 * Editorial multi-column footer with brand overview, quick & customer service links,
 * demo newsletter subscription, social links, and copyright notice.
 */
export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <Container className="py-14 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Description & Social Media */}
          <div className="space-y-6 lg:col-span-4">
            <div className="space-y-3">
              <Link
                href="/"
                className="inline-block text-sm font-medium uppercase tracking-[0.28em] text-primary transition-opacity duration-200 hover:opacity-75"
              >
                {SITE_CONFIG.name}
              </Link>
              <p className="max-w-xs text-sm leading-relaxed text-secondary">
                {SITE_CONFIG.description}
              </p>
            </div>

            <div className="flex items-center gap-3 pt-1">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center border border-border text-primary/80 transition-colors duration-200 hover:border-primary hover:text-accent"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links & Customer Service */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title} className="space-y-4">
                <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-primary">
                  {column.title}
                </h3>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-xs text-secondary transition-colors duration-200 hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter Subscription (Demo) */}
          <div className="space-y-4 md:col-span-2 lg:col-span-4">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-primary">
              Newsletter
            </h3>
            <p className="max-w-sm text-xs leading-relaxed text-secondary">
              Receive private invitations to seasonal editions, editorial notes,
              and atelier releases.
            </p>
            <div className="max-w-sm pt-1">
              <NewsletterForm />
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-6 text-[11px] uppercase tracking-[0.14em] text-secondary sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {SITE_CONFIG.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/contact#privacy"
              className="transition-colors duration-200 hover:text-primary"
            >
              Privacy Policy
            </Link>
            <Link
              href="/contact#terms"
              className="transition-colors duration-200 hover:text-primary"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
