import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getProductsByCategory } from "@/data";
import { Container, SectionHeader } from "@/components/ui";
import type { ProductCategory } from "@/types";

interface CategoryCardItem {
  category: ProductCategory;
  subtitle: string;
  image: string;
  alt: string;
}

const CATEGORY_CARDS: CategoryCardItem[] = [
  {
    category: "Clothing",
    subtitle: "Architectural tailoring & fine knits",
    image:
      "https://images.unsplash.com/photo-1718748246730-2c068f78d836?auto=format&fit=crop&w=1000&q=80",
    alt: "Model wearing tailored trench coat from the Clothing collection",
  },
  {
    category: "Accessories",
    subtitle: "Italian calfskin, eyewear & timepieces",
    image:
      "https://images.unsplash.com/photo-1613482184972-f9c1022d0928?auto=format&fit=crop&w=1000&q=80",
    alt: "Person holding structured leather handbag from the Accessories collection",
  },
  {
    category: "Home & Living",
    subtitle: "Stoneware ceramics & Belgian linen",
    image:
      "https://images.unsplash.com/photo-1761330439252-325f2091e88d?auto=format&fit=crop&w=1000&q=80",
    alt: "Minimalist ceramic vase and linen living space from Home & Living",
  },
];

/**
 * Editorial 3-column image category showcase linking into filtered catalog views.
 */
export function FeaturedCategories() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container className="space-y-10">
        <SectionHeader
          index="01"
          eyebrow="Curated Departments"
          title="Featured Categories"
          description="Explore considered essentials across wardrobe silhouettes, leather objects, and serene living spaces."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {CATEGORY_CARDS.map((item) => {
            const count = getProductsByCategory(item.category).length;

            return (
              <Link
                key={item.category}
                href={`/shop?category=${encodeURIComponent(item.category)}`}
                className="group block border border-border bg-surface-elevated transition-colors duration-300 hover:border-primary/40"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="flex items-center justify-between border-t border-border px-5 py-4">
                  <div>
                    <p className="text-sm font-medium tracking-wide text-primary">
                      {item.category}
                    </p>
                    <p className="mt-0.5 text-xs text-secondary">
                      {item.subtitle} · {count} pieces
                    </p>
                  </div>
                  <span className="inline-flex h-8 w-8 items-center justify-center border border-border text-primary transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-background">
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
