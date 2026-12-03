"use client";

import Link from "next/link";
import {
  Check,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { cn, formatPrice, SITE_CONFIG } from "@/lib";
import { useCartStore } from "@/store";
import type { Product, ProductColor, ProductSize } from "@/types";
import { ProductGrid } from "@/components/shop";
import { Container, Divider, SectionHeader } from "@/components/ui";
import { ProductGallery } from "./ProductGallery";

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
}

/**
 * Interactive product detail view with variant selectors, quantity control,
 * Add to Cart validation & feedback, shipping info, and related products.
 */
export function ProductDetailView({
  product,
  relatedProducts,
}: ProductDetailViewProps) {
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);

  const sizes = product.availableSizes ?? [];
  const hasSelectableSizes = sizes.length > 0;

  const [selectedColor, setSelectedColor] = useState<ProductColor>(
    () =>
      product.availableColors[0] ?? {
        name: "Default",
        hex: "#171717",
      },
  );
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(() =>
    sizes.length === 1 ? (sizes[0] ?? null) : null,
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [sizeError, setSizeError] = useState<boolean>(false);
  const [wishlisted, setWishlisted] = useState<boolean>(false);
  const [addedFeedback, setAddedFeedback] = useState<string | null>(null);

  const hasDiscount =
    typeof product.originalPrice === "number" &&
    product.originalPrice > product.price;

  const discountPercentage = hasDiscount
    ? Math.round(
        ((product.originalPrice! - product.price) / product.originalPrice!) *
          100,
      )
    : 0;

  const galleryImages =
    product.images.length > 0 ? product.images : [product.image];

  const handleDecrement = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncrement = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleSelectSize = (size: ProductSize) => {
    setSelectedSize(size);
    setSizeError(false);
  };

  const handleAddToCart = () => {
    if (!product.inStock) return;

    if (hasSelectableSizes && !selectedSize) {
      setSizeError(true);
      setAddedFeedback(null);
      return;
    }

    const finalSize: ProductSize = selectedSize ?? "OS";
    const safeQuantity = Math.max(1, quantity);

    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      currency: SITE_CONFIG.currency,
      image: product.image,
      color: selectedColor,
      size: finalSize,
      quantity: safeQuantity,
    });

    const sizeLabel =
      finalSize === "OS" ? "One Size" : `Size ${finalSize}`;
    setAddedFeedback(
      `Added ${safeQuantity} × ${product.name} (${selectedColor.name}, ${sizeLabel}) to your shopping bag.`,
    );
  };

  return (
    <div className="py-10 sm:py-14 lg:py-16">
      <Container className="space-y-16 lg:space-y-24">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 border-b border-border pb-5 text-[11px] uppercase tracking-[0.16em] text-secondary"
        >
          <Link href="/" className="transition-colors hover:text-primary">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/shop" className="transition-colors hover:text-primary">
            Shop
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={`/shop?category=${encodeURIComponent(product.category)}`}
            className="transition-colors hover:text-primary"
          >
            {product.category}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-primary">{product.name}</span>
        </nav>

        {/* Product Main Two-Column Section */}
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left: Gallery */}
          <div className="lg:col-span-7">
            <ProductGallery
              images={galleryImages}
              productName={product.name}
              discountPercentage={discountPercentage}
            />
          </div>

          {/* Right: Product Info & Variant Selectors */}
          <div className="space-y-7 lg:sticky lg:top-24 lg:col-span-5">
            {/* Category + Stock Availability */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Link
                href={`/shop?category=${encodeURIComponent(product.category)}`}
                className="text-[11px] uppercase tracking-[0.18em] text-secondary transition-colors hover:text-primary"
              >
                {product.category}
              </Link>

              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-primary">
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-2 w-2 rounded-full",
                    product.inStock ? "bg-emerald-600" : "bg-secondary/50",
                  )}
                />
                <span>
                  {product.inStock ? "In Stock · Ready to Ship" : "Out of Stock"}
                </span>
              </span>
            </div>

            {/* Name, Price, Rating */}
            <div className="space-y-3 border-b border-border pb-6">
              <h1 className="text-2xl font-normal tracking-tight text-primary sm:text-3xl lg:text-4xl lg:leading-[1.12]">
                {product.name}
              </h1>

              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-lg font-medium tracking-wide text-primary">
                  {formatPrice(product.price)}
                </span>
                {hasDiscount && (
                  <>
                    <span className="text-sm text-secondary line-through">
                      {formatPrice(product.originalPrice!)}
                    </span>
                    <span className="border border-accent/40 bg-accent/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-accent">
                      Save {discountPercentage}%
                    </span>
                  </>
                )}
              </div>

              {/* Rating & Review Count */}
              <div className="flex items-center gap-2 pt-1">
                <div
                  className="flex items-center gap-0.5 text-accent"
                  aria-label={`Rated ${product.rating} out of 5`}
                >
                  {Array.from({ length: 5 }).map((_, index) => {
                    const filled = index < Math.round(product.rating);
                    return (
                      <Star
                        key={index}
                        className={cn(
                          "h-3.5 w-3.5",
                          filled
                            ? "fill-accent text-accent"
                            : "text-border",
                        )}
                        strokeWidth={1.5}
                      />
                    );
                  })}
                </div>
                <span className="text-xs font-medium text-primary">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-xs text-secondary">
                  ({product.reviewCount}{" "}
                  {product.reviewCount === 1 ? "review" : "reviews"})
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm leading-relaxed text-secondary">
              {product.description}
            </p>

            {/* Color Selection */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.14em] text-secondary">
                  Color
                </span>
                <span className="font-medium text-primary">
                  {selectedColor.name}
                </span>
              </div>

              <div
                className="flex flex-wrap items-center gap-3"
                role="group"
                aria-label="Select color"
              >
                {product.availableColors.map((color) => {
                  const isSelected = selectedColor.name === color.name;

                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      aria-label={`Select color ${color.name}`}
                      aria-pressed={isSelected}
                      title={color.name}
                      className={cn(
                        "relative flex h-9 w-9 items-center justify-center rounded-full border transition-all cursor-pointer",
                        isSelected
                          ? "border-primary ring-2 ring-primary ring-offset-2 ring-offset-background"
                          : "border-border hover:border-primary/60",
                      )}
                    >
                      <span
                        className="h-6 w-6 rounded-full border border-black/10"
                        style={{ backgroundColor: color.hex }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selection (when applicable) */}
            {hasSelectableSizes && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="uppercase tracking-[0.14em] text-secondary">
                    Size{" "}
                    {sizes.length > 1 && (
                      <span className="text-[10px] text-accent">
                        · Required
                      </span>
                    )}
                  </span>
                  <span className="font-medium text-primary">
                    {selectedSize
                      ? selectedSize === "OS"
                        ? "One Size"
                        : selectedSize
                      : "Select a size"}
                  </span>
                </div>

                <div
                  className={cn(
                    "grid grid-cols-4 gap-2 sm:grid-cols-5",
                    sizeError && "ring-1 ring-red-600/70 ring-offset-4 ring-offset-background",
                  )}
                  role="group"
                  aria-label="Select size"
                >
                  {sizes.map((size) => {
                    const isSelected = selectedSize === size;

                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => handleSelectSize(size)}
                        aria-pressed={isSelected}
                        className={cn(
                          "flex h-10 items-center justify-center border text-xs uppercase tracking-[0.12em] transition-colors cursor-pointer",
                          isSelected
                            ? "border-primary bg-primary font-medium text-background"
                            : "border-border bg-background text-primary hover:border-primary",
                        )}
                      >
                        {size === "OS" ? "One Size" : size}
                      </button>
                    );
                  })}
                </div>

                {sizeError && (
                  <p role="alert" className="text-xs text-red-700">
                    Please select a size before adding this piece to your bag.
                  </p>
                )}
              </div>
            )}

            {/* Quantity & Add to Cart Row */}
            <div className="space-y-3 pt-1">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
                {/* Quantity Selector */}
                <div className="inline-flex h-12 items-center justify-between border border-border bg-background px-1 sm:w-36">
                  <button
                    type="button"
                    onClick={handleDecrement}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="flex h-10 w-10 items-center justify-center text-primary transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                  <span
                    aria-live="polite"
                    className="min-w-8 text-center font-mono text-xs font-medium text-primary"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={handleIncrement}
                    aria-label="Increase quantity"
                    className="flex h-10 w-10 items-center justify-center text-primary transition-colors hover:bg-surface cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                </div>

                {/* Add to Cart CTA */}
                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={handleAddToCart}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 bg-primary px-6 text-xs font-medium uppercase tracking-[0.16em] text-background transition-colors duration-200 hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                >
                  <span>
                    {product.inStock ? "Add to Cart" : "Currently Unavailable"}
                  </span>
                </button>

                {/* Visual Wishlist Toggle */}
                <button
                  type="button"
                  onClick={() => setWishlisted((prev) => !prev)}
                  aria-label={
                    wishlisted ? "Remove from wishlist" : "Save to wishlist"
                  }
                  aria-pressed={wishlisted}
                  className="inline-flex h-12 w-full items-center justify-center border border-border bg-background text-primary transition-colors hover:border-primary sm:w-12 cursor-pointer"
                >
                  <Heart
                    className={cn(
                      "h-4 w-4",
                      wishlisted ? "fill-accent text-accent" : "text-primary",
                    )}
                    strokeWidth={1.5}
                  />
                </button>
              </div>

              {/* Success Message after Adding */}
              {addedFeedback && (
                <div
                  role="status"
                  className="flex flex-col gap-2.5 border border-accent/40 bg-surface p-4 text-xs text-primary sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      strokeWidth={1.75}
                    />
                    <span className="leading-relaxed">{addedFeedback}</span>
                  </div>
                  <button
                    type="button"
                    onClick={openCart}
                    className="shrink-0 text-left text-[11px] font-medium uppercase tracking-[0.14em] text-primary underline underline-offset-4 transition-colors hover:text-accent cursor-pointer"
                  >
                    View Bag
                  </button>
                </div>
              )}
            </div>

            {/* Shipping & Client Care Details */}
            <div className="divide-y divide-border border border-border bg-surface/50">
              <div className="flex items-start gap-3 px-4 py-3.5">
                <Truck
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-xs font-medium text-primary">
                    Complimentary Shipping Over $100
                  </p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-secondary">
                    Standard delivery in 3–5 business days. Express courier
                    available at checkout.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 px-4 py-3.5">
                <RotateCcw
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-xs font-medium text-primary">
                    30-Day Returns &amp; Exchanges
                  </p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-secondary">
                    Complimentary returns on unworn pieces in original atelier
                    packaging.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 px-4 py-3.5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-xs font-medium text-primary">
                    Shopora Craft Guarantee
                  </p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-secondary">
                    Every piece is inspected for stitch precision, material
                    integrity, and finish.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Divider />

        {/* Related Products */}
        <section className="space-y-10">
          <SectionHeader
            index="02"
            eyebrow="Curated Pairing"
            title="Related Products"
            description={`Explore complementary pieces selected from ${product.category} and across the atelier.`}
            action={
              <Link
                href={`/shop?category=${encodeURIComponent(product.category)}`}
                className="text-[11px] font-medium uppercase tracking-[0.16em] text-primary underline underline-offset-4 transition-colors hover:text-accent"
              >
                View {product.category}
              </Link>
            }
          />

          <ProductGrid products={relatedProducts} columns={4} />
        </section>
      </Container>
    </div>
  );
}
