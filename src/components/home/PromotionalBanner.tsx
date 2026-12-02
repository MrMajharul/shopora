import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui";

const PROMO_BANNER_IMAGE =
  "https://images.unsplash.com/photo-1621788455015-e48161cb187b?auto=format&fit=crop&w=1600&q=85";

/**
 * Full-bleed campaign banner highlighting Shopora's signature seasonal ethos.
 */
export function PromotionalBanner() {
  return (
    <section className="py-6 sm:py-10">
      <Container>
        <div className="group relative overflow-hidden border border-border bg-primary text-background">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Editorial Copy Panel */}
            <div className="relative z-10 flex flex-col justify-between gap-8 p-8 sm:p-12 lg:col-span-5 lg:p-14">
              <div className="space-y-4">
                <span className="inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  Seasonal Campaign
                </span>
                <h2 className="text-3xl font-normal tracking-tight text-background sm:text-4xl lg:leading-[1.1]">
                  The Art of Everyday Style
                </h2>
                <p className="max-w-sm text-sm leading-relaxed text-background/75">
                  Elevated silhouettes, tactile knitwear, and architectural
                  accessories crafted to transition seamlessly from quiet mornings
                  to evening gatherings.
                </p>
              </div>

              <div>
                <Link
                  href="/shop"
                  className="group/btn inline-flex h-11 items-center gap-2.5 border border-background bg-background px-6 text-xs font-medium uppercase tracking-[0.16em] text-primary transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-background"
                >
                  <span>Shop Now</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
                    strokeWidth={1.5}
                  />
                </Link>
              </div>
            </div>

            {/* Banner Photography */}
            <div className="relative aspect-[16/10] w-full overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
              <Image
                src={PROMO_BANNER_IMAGE}
                alt="Editorial model styled in warm camel coat and leather accessories"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-primary/35 via-transparent to-transparent lg:bg-gradient-to-r lg:from-primary/40 lg:via-transparent"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
