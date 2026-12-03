"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { cn, formatItemCount, formatPrice, SITE_CONFIG } from "@/lib";
import {
  isProductAvailable,
  selectCartCount,
  selectCartSubtotal,
  selectCartTotal,
  selectEstimatedShipping,
  useCartStore,
  useToastStore,
} from "@/store";
import { Container, Divider } from "@/components/ui";

/**
 * Full Shopping Bag page view displaying line items, quantity controls,
 * availability validation, and live order summary.
 */
export function CartPageView() {
  const items = useCartStore((state) => state.items);
  const hasHydrated = useCartStore((state) => state.hasHydrated);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const showToast = useToastStore((state) => state.showToast);

  const itemCount = useCartStore(selectCartCount);
  const subtotal = useCartStore(selectCartSubtotal);
  const shipping = useCartStore(selectEstimatedShipping);
  const total = useCartStore(selectCartTotal);

  const hasUnavailableItems =
    hasHydrated &&
    items.some((item) => !isProductAvailable(item.productId, item.size));

  const remainingForFreeShipping = Math.max(
    0,
    SITE_CONFIG.freeShippingThreshold - subtotal,
  );
  const freeShippingProgress = Math.min(
    100,
    (subtotal / SITE_CONFIG.freeShippingThreshold) * 100,
  );

  return (
    <div className="py-10 sm:py-14 lg:py-20">
      <Container className="space-y-10">
        {/* Top Back Link & Heading */}
        <div className="space-y-4 border-b border-border pb-6">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-secondary transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Continue Shopping</span>
          </Link>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1">
              <h1 className="text-3xl font-normal tracking-tight text-primary sm:text-4xl">
                Shopping Bag
              </h1>
              {hasHydrated && (
                <p className="text-xs text-secondary">
                  {items.length === 0
                    ? "Your bag is currently empty."
                    : `${formatItemCount(itemCount)} selected for your order`}
                </p>
              )}
            </div>

            {hasHydrated && items.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  clearCart();
                  showToast({
                    title: "Shopping bag cleared",
                    variant: "neutral",
                  });
                }}
                className="inline-flex items-center gap-1.5 self-start text-[11px] uppercase tracking-[0.14em] text-secondary underline underline-offset-4 transition-colors hover:text-primary sm:self-auto cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Clear Cart</span>
              </button>
            )}
          </div>
        </div>

        {/* Loading skeleton prior to localStorage rehydration */}
        {!hasHydrated ? (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="h-36 border border-border bg-surface/50" />
              <div className="h-36 border border-border bg-surface/50" />
            </div>
            <div className="h-72 border border-border bg-surface/50 lg:col-span-4" />
          </div>
        ) : items.length === 0 ? (
          /* Empty Cart State */
          <div className="flex min-h-80 flex-col items-center justify-center border border-border bg-surface/50 px-6 py-16 text-center">
            <ShoppingBag
              className="mb-4 h-9 w-9 text-secondary/70"
              strokeWidth={1.25}
            />
            <h2 className="text-xl font-normal tracking-tight text-primary">
              Your shopping bag is empty
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-secondary">
              Explore our curated wardrobe essentials, leather accessories, and
              home objects to begin your order.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/shop"
                className="inline-flex h-11 items-center justify-center gap-2 bg-primary px-7 text-xs font-medium uppercase tracking-[0.16em] text-background transition-colors hover:bg-primary/90"
              >
                <span>Continue Shopping</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
              <Link
                href="/"
                className="inline-flex h-11 items-center justify-center border border-border bg-background px-7 text-xs font-medium uppercase tracking-[0.16em] text-primary transition-colors hover:border-primary"
              >
                Return Home
              </Link>
            </div>
          </div>
        ) : (
          /* Active Cart Grid */
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
            {/* Cart Items List */}
            <div className="lg:col-span-8">
              {hasUnavailableItems && (
                <div
                  role="alert"
                  className="mb-6 flex items-start gap-2.5 border border-red-300 bg-red-50/70 px-4 py-3 text-xs text-red-800"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0"
                    strokeWidth={1.5}
                  />
                  <span>
                    One or more items in your bag are currently out of stock.
                    Please remove unavailable pieces to proceed to checkout.
                  </span>
                </div>
              )}

              <ul className="divide-y divide-border border-b border-border">
                {items.map((item) => {
                  const available = isProductAvailable(
                    item.productId,
                    item.size,
                  );

                  return (
                    <li
                      key={item.key}
                      className="flex flex-col gap-5 py-6 first:pt-0 sm:flex-row sm:items-stretch sm:gap-6"
                    >
                      {/* Thumbnail */}
                      <Link
                        href={`/product/${item.slug}`}
                        className="relative aspect-[3/4] w-28 shrink-0 overflow-hidden border border-border bg-surface sm:w-32"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="128px"
                          className="object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </Link>

                      {/* Line Item Details */}
                      <div className="flex flex-1 flex-col justify-between gap-4">
                        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                          <div className="space-y-1.5">
                            <Link
                              href={`/product/${item.slug}`}
                              className="text-base font-normal text-primary transition-colors hover:text-accent"
                            >
                              {item.name}
                            </Link>

                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-secondary">
                              <span className="inline-flex items-center gap-1.5">
                                <span
                                  aria-hidden="true"
                                  className="h-2.5 w-2.5 rounded-full border border-border"
                                  style={{ backgroundColor: item.color.hex }}
                                />
                                <span>Color: {item.color.name}</span>
                              </span>
                              <span>
                                Size:{" "}
                                {item.size === "OS" ? "One Size" : item.size}
                              </span>
                            </div>

                            <p className="text-xs text-secondary">
                              Unit price:{" "}
                              <span className="text-primary">
                                {formatPrice(item.price, item.currency)}
                              </span>
                            </p>

                            {!available && (
                              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-red-700">
                                Out of stock · Remove to continue
                              </p>
                            )}
                          </div>

                          {/* Line Total */}
                          <p className="text-sm font-medium tracking-wide text-primary sm:text-right">
                            {formatPrice(
                              item.price * item.quantity,
                              item.currency,
                            )}
                          </p>
                        </div>

                        {/* Quantity Controls & Remove Button */}
                        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                          <div className="inline-flex items-center border border-border bg-background">
                            <button
                              type="button"
                              disabled={item.quantity <= 1}
                              onClick={() => decreaseQuantity(item.key)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="flex h-9 w-9 items-center justify-center text-primary transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                            >
                              <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                            </button>
                            <span
                              aria-live="polite"
                              className="min-w-9 text-center font-mono text-xs font-medium text-primary"
                            >
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => increaseQuantity(item.key)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="flex h-9 w-9 items-center justify-center text-primary transition-colors hover:bg-surface cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              removeItem(item.key);
                              showToast({
                                title: "Removed from shopping bag",
                                description: item.name,
                                variant: "neutral",
                              });
                            }}
                            className="inline-flex items-center gap-1.5 text-xs text-secondary transition-colors hover:text-primary cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                            <span className="underline underline-offset-4">
                              Remove
                            </span>
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Order Summary Panel */}
            <aside
              aria-label="Order Summary"
              className="space-y-6 lg:sticky lg:top-24 lg:col-span-4"
            >
              <div className="space-y-6 border border-border bg-surface p-6 sm:p-8">
                <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
                  Order Summary
                </h2>

                {/* Free Shipping Progress */}
                <div className="space-y-2 border-b border-border pb-5">
                  <p className="text-[11px] uppercase tracking-[0.12em] text-secondary">
                    {remainingForFreeShipping === 0
                      ? "Complimentary shipping unlocked"
                      : `Add ${formatPrice(remainingForFreeShipping)} more for complimentary shipping`}
                  </p>
                  <div className="h-1 w-full bg-border">
                    <div
                      className="h-full bg-accent transition-all duration-300"
                      style={{ width: `${freeShippingProgress}%` }}
                    />
                  </div>
                </div>

                {/* Totals */}
                <dl className="space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <dt className="text-secondary">
                      Subtotal ({formatItemCount(itemCount)})
                    </dt>
                    <dd className="font-medium text-primary">
                      {formatPrice(subtotal)}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between">
                    <dt className="text-secondary">Estimated Shipping</dt>
                    <dd
                      className={cn(
                        "font-medium",
                        shipping === 0 ? "text-accent" : "text-primary",
                      )}
                    >
                      {shipping === 0 ? "Complimentary" : formatPrice(shipping)}
                    </dd>
                  </div>
                </dl>

                <Divider />

                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium uppercase tracking-[0.16em] text-primary">
                    Total
                  </span>
                  <span className="text-lg font-medium tracking-wide text-primary">
                    {formatPrice(total)}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3 pt-1">
                  {hasUnavailableItems ? (
                    <button
                      type="button"
                      disabled
                      className="inline-flex h-12 w-full cursor-not-allowed items-center justify-center bg-primary/40 px-6 text-xs font-medium uppercase tracking-[0.16em] text-background"
                    >
                      Proceed to Checkout
                    </button>
                  ) : (
                    <Link
                      href="/checkout"
                      className="inline-flex h-12 w-full items-center justify-center gap-2 bg-primary px-6 text-xs font-medium uppercase tracking-[0.16em] text-background transition-colors hover:bg-primary/90"
                    >
                      <span>Proceed to Checkout</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </Link>
                  )}

                  <Link
                    href="/shop"
                    className="inline-flex h-11 w-full items-center justify-center border border-border bg-background px-6 text-xs font-medium uppercase tracking-[0.16em] text-primary transition-colors hover:border-primary"
                  >
                    Continue Shopping
                  </Link>
                </div>

                <p className="text-center text-[11px] leading-relaxed text-secondary">
                  Enjoy complimentary delivery on orders over $100 and 30-day
                  returns.
                </p>
              </div>

              {/* Client Assistance */}
              <div className="space-y-3 border-t border-border pt-5">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-primary">
                  Need Assistance?
                </p>
                <ul className="space-y-2 text-xs text-secondary">
                  <li>
                    <Link
                      href="/contact#shipping"
                      className="transition-colors hover:text-primary"
                    >
                      Delivery &amp; Returns
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about#care"
                      className="transition-colors hover:text-primary"
                    >
                      Garment &amp; Material Care
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="transition-colors hover:text-primary"
                    >
                      Client Concierge
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        )}
      </Container>
    </div>
  );
}
