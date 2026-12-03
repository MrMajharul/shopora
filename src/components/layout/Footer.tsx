import Link from "next/link";
import { FOOTER_COLUMNS } from "@/data";
import { SITE_CONFIG } from "@/lib";
import { Container } from "@/components/ui";
import { NewsletterForm } from "./NewsletterForm";
import { SocialLinks } from "./SocialLinks";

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

            <div className="pt-1">
              <SocialLinks />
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
