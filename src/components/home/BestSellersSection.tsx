import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getBestSellers } from "@/data";
import { ProductGrid } from "@/components/shop";
import { Container, SectionHeader } from "@/components/ui";

/**
 * Showcases 4 top-rated Shopora pieces using the reusable ProductGrid and ProductCard.
 */
export function BestSellersSection() {
  const bestSellers = getBestSellers(4);

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container className="space-y-10">
        <SectionHeader
          index="02"
          eyebrow="Client Favorites"
          title="Best Sellers"
          description="Enduring wardrobe staples and home objects most favored by our community."
          action={
            <Link
              href="/shop?sort=featured"
              className="group inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-primary transition-colors duration-200 hover:text-accent"
            >
              <span>View All</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
          }
        />

        <ProductGrid products={bestSellers} columns={4} />
      </Container>
    </section>
  );
}
