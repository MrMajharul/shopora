import { ArrowUpRight } from "lucide-react";
import { getFeaturedProducts } from "@/data";
import { DESIGN_TOKENS, SITE_CONFIG } from "@/lib";
import { ProductGrid } from "@/components/shop";
import { Badge, Container, Divider, SectionHeader } from "@/components/ui";

const TOKEN_SWATCHES = [
  { label: "Background", token: "bg-background", hex: DESIGN_TOKENS.background },
  { label: "Primary", token: "bg-primary", hex: DESIGN_TOKENS.primary },
  { label: "Secondary", token: "bg-secondary", hex: DESIGN_TOKENS.secondary },
  { label: "Accent", token: "bg-accent", hex: DESIGN_TOKENS.accent },
] as const;

/**
 * Editorial home shell showcasing the Shopora design system and featured product grid.
 */
export function FoundationShell() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="py-12 sm:py-16 lg:py-24">
      <Container className="space-y-16 lg:space-y-24">
        {/* Editorial Hero Shell */}
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex items-center gap-3">
              <Badge variant="accent">Edition I / 2026</Badge>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-secondary">
                01 / 04 · Atelier
              </span>
            </div>

            <h1 className="max-w-2xl text-4xl font-normal tracking-tight text-primary sm:text-5xl lg:text-6xl lg:leading-[1.06]">
              Quiet luxury shaped by architectural proportion.
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-secondary sm:text-base">
              {SITE_CONFIG.description}
            </p>
          </div>

          <div className="border border-border bg-surface p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-secondary">
                Collection Summary
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-primary">
                <span>14 Curated Pieces</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
              </span>
            </div>
            <dl className="mt-5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <dt className="text-secondary">Categories</dt>
                <dd className="font-medium text-primary">
                  Clothing · Accessories · Home &amp; Living
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-secondary">State</dt>
                <dd className="font-medium text-primary">Zustand Persistent Bag</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-secondary">Shipping</dt>
                <dd className="font-medium text-primary">
                  Complimentary over ${SITE_CONFIG.freeShippingThreshold}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <Divider />

        {/* Featured Products Preview */}
        <section className="space-y-8">
          <SectionHeader
            index="02 / 04"
            eyebrow="Featured Selection"
            title="Curated Atelier Objects"
            description="Selected garments, leather goods, and architectural home pieces crafted in natural materials."
          />

          <ProductGrid products={featuredProducts} columns={4} />
        </section>

        <Divider />

        {/* Design System Tokens Preview */}
        <section className="space-y-8">
          <SectionHeader
            index="03 / 04"
            eyebrow="Design System"
            title="Shopora Visual Foundation"
            description="Warm ivory canvas paired with obsidian ink, muted stone secondary typography, and brushed camel accents."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TOKEN_SWATCHES.map((swatch) => (
              <div
                key={swatch.label}
                className="flex items-center justify-between border border-border bg-surface-elevated p-4"
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`h-10 w-10 shrink-0 border border-border ${swatch.token}`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-primary">
                      {swatch.label}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-secondary">
                      {swatch.hex}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}
