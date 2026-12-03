import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui";

/**
 * Custom 404 view for unknown or unavailable product slugs.
 */
export default function ProductNotFound() {
  return (
    <div className="py-20 sm:py-28 lg:py-36">
      <Container>
        <div className="mx-auto max-w-lg border border-border bg-surface/50 px-8 py-14 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            404 · Unavailable Piece
          </p>
          <h1 className="mt-3 text-3xl font-normal tracking-tight text-primary sm:text-4xl">
            Product not found.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-secondary">
            The piece you are looking for may have sold out, moved to archive,
            or the link may be incorrect.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/shop"
              className="inline-flex h-11 items-center justify-center gap-2 bg-primary px-6 text-xs font-medium uppercase tracking-[0.16em] text-background transition-colors hover:bg-primary/90"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Back to Collection</span>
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
