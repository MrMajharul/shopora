import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui";

/**
 * Branded global 404 page for unmatched routes.
 */
export default function NotFound() {
  return (
    <div className="py-20 sm:py-28 lg:py-36">
      <Container>
        <div className="mx-auto max-w-lg border border-border bg-surface/50 px-8 py-14 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            404 · Page Not Found
          </p>
          <h1 className="mt-3 text-3xl font-normal tracking-tight text-primary sm:text-4xl">
            We couldn&apos;t find that page.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-secondary">
            Explore our latest curated garments, leather goods, and home objects
            in the Shopora collection.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/shop"
              className="inline-flex h-11 items-center justify-center gap-2 bg-primary px-6 text-xs font-medium uppercase tracking-[0.16em] text-background transition-colors hover:bg-primary/90"
            >
              <span>Explore Collection</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center border border-border bg-background px-6 text-xs font-medium uppercase tracking-[0.16em] text-primary transition-colors hover:border-primary"
            >
              Return Home
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
