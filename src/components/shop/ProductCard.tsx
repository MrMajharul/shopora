"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Heart, Plus } from "lucide-react";
import { useState } from "react";
import { cn, formatPrice, SITE_CONFIG } from "@/lib";
import { useCartStore, useToastStore } from "@/store";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  className?: string;
}

/**
 * Reusable editorial product card with consistent 3:4 imagery, hover zoom,
 * wishlist toggle (visual demo), optional discount pricing, and quick add action.
 */
export function ProductCard({
  product,
  priority = false,
  className,
}: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);
  const showToast = useToastStore((state) => state.showToast);

  const hasDiscount =
    typeof product.originalPrice === "number" &&
    product.originalPrice > product.price;

  const discountPercentage = hasDiscount
    ? Math.round(
        ((product.originalPrice! - product.price) / product.originalPrice!) *
          100,
      )
    : 0;

  const handleQuickAdd = () => {
    if (!product.inStock) return;

    const defaultColor = product.availableColors[0] ?? {
      name: "Default",
      hex: "#171717",
    };
    const defaultSize = product.availableSizes?.[0] ?? "OS";

    const added = addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      currency: SITE_CONFIG.currency,
      image: product.image,
      color: defaultColor,
      size: defaultSize,
      quantity: 1,
    });

    if (added) {
      setJustAdded(true);
      showToast({
        title: "Added to shopping bag",
        description: `${product.name} · ${defaultColor.name}`,
        variant: "success",
        action: {
          label: "View Bag",
          onClick: openCart,
        },
      });
      window.setTimeout(() => setJustAdded(false), 1400);
    }
  };

  const handleToggleWishlist = () => {
    const next = !wishlisted;
    setWishlisted(next);
    showToast({
      title: next ? "Saved to wishlist (demo)" : "Removed from wishlist",
      description: product.name,
      variant: "neutral",
    });
  };

  return (
    <article className={cn("group flex flex-col", className)}>
      {/* Product Media Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden border border-border bg-surface">
        <Link
          href={`/product/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="block h-full w-full"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Top-left discount or stock badge */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {hasDiscount && (
            <span className="border border-border bg-background/95 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-accent backdrop-blur-sm">
              -{discountPercentage}%
            </span>
          )}
          {!product.inStock && (
            <span className="border border-border bg-background/95 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-secondary backdrop-blur-sm">
              Sold Out
            </span>
          )}
        </div>

        {/* Top-right visual wishlist heart */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          aria-pressed={wishlisted}
          className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center border border-border/80 bg-background/85 text-primary backdrop-blur-sm transition-colors duration-200 hover:border-primary hover:bg-background cursor-pointer"
        >
          <Heart
            className={cn(
              "h-3.5 w-3.5 transition-colors duration-200",
              wishlisted
                ? "fill-accent text-accent"
                : "text-primary/80 hover:text-primary",
            )}
            strokeWidth={1.5}
          />
        </button>

        {/* Bottom Quick Add Bar (visible on mobile & tablet touch, reveal on hover on desktop) */}
        <div className="absolute inset-x-3 bottom-3 transition-all duration-300 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100">
          <button
            type="button"
            disabled={!product.inStock}
            onClick={handleQuickAdd}
            className={cn(
              "flex h-9 w-full items-center justify-center gap-1.5 border px-3 text-[11px] font-medium uppercase tracking-[0.16em] backdrop-blur-md transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50",
              justAdded
                ? "border-primary bg-primary text-background"
                : "border-border bg-background/95 text-primary hover:border-primary hover:bg-primary hover:text-background",
            )}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Added to Bag</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>{product.inStock ? "Quick Add" : "Unavailable"}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Product Metadata */}
      <div className="mt-3.5 flex flex-1 flex-col justify-between gap-2">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] uppercase tracking-[0.16em] text-secondary">
              {product.category}
            </span>

            {product.availableColors.length > 0 && (
              <div
                className="flex items-center gap-1"
                aria-label={`${product.availableColors.length} available colors`}
              >
                {product.availableColors.map((color) => (
                  <span
                    key={color.name}
                    title={color.name}
                    className="h-2.5 w-2.5 rounded-full border border-border"
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            )}
          </div>

          <h3 className="text-sm font-normal leading-snug text-primary transition-colors duration-200 group-hover:text-primary/80">
            <Link href={`/product/${product.slug}`} className="line-clamp-1">
              {product.name}
            </Link>
          </h3>
        </div>

        {/* Price Row */}
        <div className="flex items-baseline gap-2.5">
          <span className="text-xs font-medium tracking-wide text-primary">
            {formatPrice(product.price)}
          </span>
          {hasDiscount && (
            <>
              <span className="text-xs text-secondary line-through">
                {formatPrice(product.originalPrice!)}
              </span>
              <span className="text-[10px] uppercase tracking-[0.12em] text-accent">
                Save {discountPercentage}%
              </span>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
