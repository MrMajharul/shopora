import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getNewArrivals } from "@/data";
import { ProductGrid } from "@/components/shop";
import { Container, SectionHeader } from "@/components/ui";

/**
 * Showcases 4 newly introduced Shopora pieces for the current season.
 */
export function NewArrivalsSection() {
  const newArrivals = getNewArrivals(4);

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container className="space-y-10">
        <SectionHeader
          index="03"
          eyebrow="Just Landed"
          title="New Arrivals"
          description="Fresh silhouettes, fine-gauge knits, and sculptural home essentials introduced this season."
          action={
            <Link
              href="/shop"
              className="group inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-primary transition-colors duration-200 hover:text-accent"
            >
              <span>Shop New In</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
          }
        />

        <ProductGrid products={newArrivals} columns={4} />
      </Container>
    </section>
  );
}
