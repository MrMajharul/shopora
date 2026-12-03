import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PRODUCTS } from "@/data";
import { ShopCatalog } from "@/components/shop";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Explore the complete Shopora collection across Clothing, Accessories, and Home & Living.",
};

function ShopCatalogFallback() {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="hidden space-y-4 lg:col-span-3 lg:block">
        <div className="h-10 border border-border bg-surface/60" />
        <div className="h-44 border border-border bg-surface/40" />
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="aspect-[3/4] border border-border bg-surface/60"
          />
        ))}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <div className="py-10 sm:py-14 lg:py-20">
      <Container className="space-y-10 lg:space-y-12">
        {/* Breadcrumb & Page Heading */}
        <div className="space-y-4 border-b border-border pb-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-secondary"
          >
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-primary">Shop</span>
          </nav>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <h1 className="text-3xl font-normal tracking-tight text-primary sm:text-4xl lg:text-5xl">
                Discover Our Collection
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-secondary">
                Curated garments, leather objects, and serene home essentials
                crafted in natural fibers and raw stoneware.
              </p>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-secondary">
              {PRODUCTS.length} Curated Pieces
            </p>
          </div>
        </div>

        {/* Interactive Catalog */}
        <Suspense fallback={<ShopCatalogFallback />}>
          <ShopCatalog />
        </Suspense>
      </Container>
    </div>
  );
}
