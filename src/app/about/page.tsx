import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, Divider, SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "Discover the story, architectural design philosophy, and core values behind Shopora.",
};

const ABOUT_HERO_IMAGE =
  "https://images.unsplash.com/photo-1752074210694-d7ad6293cd58?auto=format&fit=crop&w=1400&q=85";

const ABOUT_CRAFT_IMAGE =
  "https://images.unsplash.com/photo-1772442364499-52f96e8fc4d4?auto=format&fit=crop&w=1200&q=80";

const ABOUT_ATELIER_IMAGE =
  "https://images.unsplash.com/photo-1627042493632-fa4d12ff3b01?auto=format&fit=crop&w=1200&q=80";

const BRAND_VALUES = [
  {
    index: "01",
    title: "Material Honesty",
    description:
      "We prioritize unblended natural fibers—virgin wool, Grade-A cashmere, organic cotton poplin, and vegetable-tanned leather—chosen for breathability and longevity.",
  },
  {
    index: "02",
    title: "Architectural Form",
    description:
      "Every garment and home object is proportioned for quiet confidence, balancing clean structural lines with effortless movement.",
  },
  {
    index: "03",
    title: "Small-Edition Craft",
    description:
      "Rather than chasing rapid seasonal turnover, we release thoughtful editions designed to integrate seamlessly into an enduring wardrobe.",
  },
  {
    index: "04",
    title: "Everyday Living",
    description:
      "From tailored outerwear to wheel-thrown stoneware, our pieces are conceived to elevate daily rituals without unnecessary ornament.",
  },
] as const;

export default function AboutPage() {
  return (
    <div className="py-10 sm:py-14 lg:py-20">
      <Container className="space-y-16 lg:space-y-24">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 border-b border-border pb-5 text-[11px] uppercase tracking-[0.16em] text-secondary"
        >
          <Link href="/" className="transition-colors hover:text-primary">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-primary">About</span>
        </nav>

        {/* 1. Editorial Hero Section */}
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.2em] text-secondary">
                The Maison
              </span>
            </div>

            <h1 className="text-4xl font-normal tracking-tight text-primary sm:text-5xl lg:text-6xl lg:leading-[1.06]">
              Quiet luxury shaped for contemporary living.
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-secondary">
              Shopora is a fictional contemporary fashion and home house
              dedicated to restraint, architectural proportion, and tactile
              natural materials.
            </p>

            <div className="pt-2">
              <Link
                href="/shop"
                className="group inline-flex h-12 items-center gap-2.5 bg-primary px-7 text-xs font-medium uppercase tracking-[0.16em] text-background transition-colors duration-200 hover:bg-primary/90"
              >
                <span>Explore Collection</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-border bg-surface">
              <Image
                src={ABOUT_HERO_IMAGE}
                alt="Editorial portrait in sunlit minimalist neutral-toned wardrobe"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <Divider />

        {/* 2. Brand Story (Image & Text) */}
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-border bg-surface">
              <Image
                src={ABOUT_CRAFT_IMAGE}
                alt="Textured ceramic vessels arranged in natural daylight"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="order-1 space-y-6 lg:order-2 lg:col-span-6">
            <SectionHeader
              index="01"
              eyebrow="Brand Story"
              title="From wardrobe essentials to serene spaces."
              className="border-none pb-0"
            />

            <div className="space-y-4 text-sm leading-relaxed text-secondary sm:text-base">
              <p>
                Conceived as an exploration of calm utility, Shopora brings
                together garments, leather goods, and architectural home objects
                under one cohesive visual language. Each piece is designed to
                feel grounded, unhurried, and immediately familiar.
              </p>
              <p>
                Instead of transient trends, our collections focus on timeless
                neutrals—warm ivory, obsidian, sandstone, and camel—allowing
                silhouettes and textures to carry the expression.
              </p>
            </div>
          </div>
        </section>

        <Divider />

        {/* 3. Brand Philosophy & Material Care (Text & Image) */}
        <section
          id="care"
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
        >
          <div className="space-y-6 lg:col-span-6">
            <SectionHeader
              index="02"
              eyebrow="Brand Philosophy"
              title="Less noise, greater longevity."
              className="border-none pb-0"
            />

            <div className="space-y-4 text-sm leading-relaxed text-secondary sm:text-base">
              <p>
                We believe true elegance resides in what is thoughtfully
                omitted. Clean concealed plackets, double-faced wool seams,
                and unglazed stoneware surfaces invite touch while remaining
                effortlessly functional.
              </p>
              <p>
                Proper care extends the life of every piece: air wool coats
                between wears, hand-wash fine cashmere in cool water, condition
                vegetable-tanned leather gently, and wipe matte ceramics with a
                soft damp cloth.
              </p>
            </div>

            <div
              id="size-guide"
              className="border-l-2 border-accent pl-5 space-y-2"
            >
              <p className="text-sm italic leading-relaxed text-primary">
                &ldquo;Objects made with care become companions to everyday
                living rather than seasonal replacements.&rdquo;
              </p>
              <p className="text-xs leading-relaxed text-secondary">
                <span className="font-medium text-primary">
                  Size &amp; Fit Note:
                </span>{" "}
                Outerwear and knitwear feature a relaxed architectural drape;
                choose your usual size for intended volume or size down for a
                closer line.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-border bg-surface">
              <Image
                src={ABOUT_ATELIER_IMAGE}
                alt="Minimalist ceramic vessel resting on linen hardcover books"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <Divider />

        {/* 4. Our Values */}
        <section className="space-y-10">
          <SectionHeader
            index="03"
            eyebrow="Principles"
            title="Our Values"
            description="Four foundational commitments guiding every silhouette and home object in the collection."
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BRAND_VALUES.map((value) => (
              <div
                key={value.index}
                className="flex flex-col justify-between gap-4 border border-border bg-surface-elevated p-6"
              >
                <div className="space-y-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    {value.index}
                  </span>
                  <h3 className="text-base font-medium text-primary">
                    {value.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-secondary">
                    {value.description}
                  </p>
                </div>
                <span className="h-px w-10 bg-border" aria-hidden="true" />
              </div>
            ))}
          </div>
        </section>

        {/* 5. CTA to Shop */}
        <section className="border border-border bg-surface px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="mx-auto max-w-xl space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              Discover the Collection
            </p>
            <h2 className="text-2xl font-normal tracking-tight text-primary sm:text-3xl">
              Explore pieces designed for everyday living.
            </h2>
            <p className="text-sm leading-relaxed text-secondary">
              Browse our curated selection across Clothing, Accessories, and
              Home &amp; Living.
            </p>
            <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
              <Link
                href="/shop"
                className="group inline-flex h-11 items-center justify-center gap-2 bg-primary px-7 text-xs font-medium uppercase tracking-[0.16em] text-background transition-colors hover:bg-primary/90"
              >
                <span>Shop Collection</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center border border-border bg-background px-7 text-xs font-medium uppercase tracking-[0.16em] text-primary transition-colors hover:border-primary"
              >
                Contact Atelier
              </Link>
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}
