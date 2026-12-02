import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui";

const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1668952135120-7d997b1b3778?auto=format&fit=crop&w=1400&q=85";

/**
 * Full-bleed framed editorial hero section introducing Shopora's signature aesthetic.
 */
export function HeroSection() {
  return (
    <section className="border-b border-border bg-background py-10 sm:py-14 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Copy */}
          <div className="space-y-8 lg:col-span-6">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-3">
                <span className="h-px w-8 bg-accent" aria-hidden="true" />
                <span className="text-[11px] uppercase tracking-[0.2em] text-secondary">
                  Edition I · Autumn / Winter
                </span>
              </div>

              <h1 className="text-4xl font-normal tracking-tight text-primary sm:text-5xl lg:text-6xl xl:text-[4.25rem] xl:leading-[1.03]">
                Style That Speaks.
              </h1>

              <p className="max-w-md text-base leading-relaxed text-secondary sm:text-lg">
                Discover timeless pieces designed for everyday living.
              </p>
            </div>

            <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
              <Link
                href="/shop"
                className="group inline-flex h-12 items-center justify-center gap-2.5 bg-primary px-7 text-xs font-medium uppercase tracking-[0.16em] text-background transition-colors duration-200 hover:bg-primary/90"
              >
                <span>Explore Collection</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </Link>

              <Link
                href="#brand-story"
                className="inline-flex h-12 items-center justify-center border border-border px-7 text-xs font-medium uppercase tracking-[0.16em] text-primary transition-colors duration-200 hover:border-primary hover:bg-surface"
              >
                Discover Our Story
              </Link>
            </div>

            {/* Subtle Editorial Pillars */}
            <div className="grid grid-cols-3 gap-6 border-t border-border pt-7">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                  01
                </p>
                <p className="mt-1 text-xs font-medium text-primary">
                  Natural Textiles
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                  02
                </p>
                <p className="mt-1 text-xs font-medium text-primary">
                  Tailored Form
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                  03
                </p>
                <p className="mt-1 text-xs font-medium text-primary">
                  Everyday Living
                </p>
              </div>
            </div>
          </div>

          {/* Right Editorial Photography */}
          <div className="lg:col-span-6">
            <div className="group relative aspect-[4/5] w-full overflow-hidden border border-border bg-surface">
              <Image
                src={HERO_IMAGE_URL}
                alt="Editorial portrait featuring tailored minimalist outerwear"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/15 bg-primary/40 px-5 py-3.5 text-background backdrop-blur-sm">
                <span className="text-[10px] uppercase tracking-[0.18em]">
                  Shopora Studio Lookbook
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-background/85">
                  01 / 2026
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
