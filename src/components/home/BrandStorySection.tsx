import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui";

const BRAND_STORY_PRIMARY_IMAGE =
  "https://images.unsplash.com/photo-1637102146382-21577c55720c?auto=format&fit=crop&w=1200&q=80";

const BRAND_STORY_DETAIL_IMAGE =
  "https://images.unsplash.com/photo-1663296673701-6264044a9d73?auto=format&fit=crop&w=1000&q=80";

/**
 * Editorial Brand Story split section highlighting Shopora's atelier philosophy and craft.
 */
export function BrandStorySection() {
  return (
    <section
      id="brand-story"
      className="border-t border-border bg-background py-16 sm:py-20 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Image Composition */}
          <div className="grid grid-cols-12 gap-4 lg:col-span-6">
            <div className="col-span-8 overflow-hidden border border-border bg-surface">
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src={BRAND_STORY_PRIMARY_IMAGE}
                  alt="Editorial fashion portrait inside minimalist sunlit studio"
                  fill
                  sizes="(min-width: 1024px) 33vw, 66vw"
                  className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="col-span-4 flex flex-col justify-end gap-4">
              <div className="overflow-hidden border border-border bg-surface">
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src={BRAND_STORY_DETAIL_IMAGE}
                    alt="Sculptural stoneware vessels crafted for Shopora Home & Living"
                    fill
                    sizes="(min-width: 1024px) 16vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                </div>
              </div>
              <div className="border border-border bg-surface p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                  Est. 2026
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-secondary">
                  Designed in small seasonal editions.
                </p>
              </div>
            </div>
          </div>

          {/* Right Brand Narrative */}
          <div className="space-y-7 lg:col-span-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-secondary">
                <span className="font-mono text-accent">04</span>
                <span>Brand Story</span>
              </div>

              <h2 className="text-3xl font-normal tracking-tight text-primary sm:text-4xl lg:leading-[1.12]">
                Designed with restraint, crafted to outlast seasons.
              </h2>

              <p className="text-sm leading-relaxed text-secondary sm:text-base">
                Shopora began with a quiet conviction: the objects we wear and
                surround ourselves with should bring clarity rather than noise.
                Every collection pairs architectural tailoring with tactile
                natural fibers—virgin wool, Grade-A cashmere, vegetable-tanned
                calfskin, and raw stoneware.
              </p>

              <p className="text-sm leading-relaxed text-secondary sm:text-base">
                Working closely with independent European mills and small-batch
                ceramic workshops, we refine each proportion until only what is
                essential remains.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 border-y border-border py-6 sm:grid-cols-2">
              <div className="space-y-1.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                  01 · Material First
                </p>
                <p className="text-xs leading-relaxed text-secondary">
                  Traceable natural fibers selected for drape, breathability,
                  and longevity.
                </p>
              </div>
              <div className="space-y-1.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                  02 · Cut with Purpose
                </p>
                <p className="text-xs leading-relaxed text-secondary">
                  Clean lines engineered to move effortlessly across everyday
                  moments.
                </p>
              </div>
            </div>

            <div>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-primary transition-colors duration-200 hover:text-accent"
              >
                <span>Read Our Philosophy</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
