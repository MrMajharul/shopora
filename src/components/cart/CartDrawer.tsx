"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect } from "react";
import { cn, formatPrice, SITE_CONFIG } from "@/lib";
import {
  isProductAvailable,
  selectCartCount,
  selectCartSubtotal,
  selectCartTotal,
  selectEstimatedShipping,
  useCartStore,
  useToastStore,
} from "@/store";

/**
 * Slide-over shopping bag drawer backed by the persistent Zustand cart store.
 */
export function CartDrawer() {
  const isOpen = useCartStore((state) => state.isOpen);
  const items = useCartStore((state) => state.items);
  const hasHydrated = useCartStore((state) => state.hasHydrated);
  const closeCart = useCartStore((state) => state.closeCart);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const showToast = useToastStore((state) => state.showToast);

  const itemCount = useCartStore(selectCartCount);
  const subtotal = useCartStore(selectCartSubtotal);
  const shipping = useCartStore(selectEstimatedShipping);
  const total = useCartStore(selectCartTotal);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeCart();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeCart]);

  if (!isOpen) {
    return null;
  }

  const remainingForFreeShipping = Math.max(
    0,
    SITE_CONFIG.freeShippingThreshold - subtotal,
  );
  const freeShippingProgress = Math.min(
    100,
    (subtotal / SITE_CONFIG.freeShippingThreshold) * 100,
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-primary/30 backdrop-blur-[2px]"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-border bg-background">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-primary" strokeWidth={1.5} />
            <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
              Shopping Bag ({itemCount})
            </h2>
          </div>

          <div className="flex items-center gap-3">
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
                className="text-[10px] uppercase tracking-[0.14em] text-secondary transition-colors hover:text-primary cursor-pointer"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={closeCart}
              aria-label="Close shopping bag"
              className="inline-flex h-8 w-8 items-center justify-center text-primary transition-colors hover:text-accent cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Shipping Progress */}
        <div className="border-b border-border bg-surface/60 px-6 py-3.5">
          <p className="text-[11px] uppercase tracking-[0.12em] text-secondary">
            {remainingForFreeShipping === 0
              ? "Complimentary shipping unlocked"
              : `${formatPrice(remainingForFreeShipping)} away from complimentary shipping`}
          </p>
          <div className="mt-2 h-1 w-full bg-border">
            <div
              className="h-full bg-accent transition-all duration-300"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {!hasHydrated || items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag
                className="mb-4 h-8 w-8 text-secondary/60"
                strokeWidth={1.25}
              />
              <p className="text-sm font-medium text-primary">
                Your shopping bag is empty
              </p>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-secondary">
                Explore the Shopora collection to add curated wardrobe pieces.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="mt-6 inline-flex h-9 items-center justify-center border border-primary px-4 text-[11px] font-medium uppercase tracking-[0.14em] text-primary transition-colors duration-200 hover:bg-primary hover:text-background"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {items.map((item) => {
                const available = isProductAvailable(
                  item.productId,
                  item.size,
                );

                return (
                  <li key={item.key} className="flex gap-4 py-5 first:pt-0">
                    <Link
                      href={`/product/${item.slug}`}
                      onClick={closeCart}
                      className="relative h-24 w-20 shrink-0 overflow-hidden border border-border bg-surface"
                    >
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center text-[10px] uppercase tracking-[0.12em] text-secondary">
                          {item.size}
                        </span>
                      )}
                    </Link>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            href={`/product/${item.slug}`}
                            onClick={closeCart}
                            className="text-xs font-medium text-primary transition-colors hover:text-accent"
                          >
                            {item.name}
                          </Link>
                          <p className="mt-1 text-[11px] text-secondary">
                            {item.color.name} ·{" "}
                            {item.size === "OS"
                              ? "One Size"
                              : `Size ${item.size}`}
                          </p>
                          {!available && (
                            <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-red-700">
                              Currently unavailable
                            </p>
                          )}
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
                          aria-label={`Remove ${item.name}`}
                          className="text-secondary transition-colors hover:text-primary cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-border">
                          <button
                            type="button"
                            disabled={item.quantity <= 1}
                            onClick={() => decreaseQuantity(item.key)}
                            aria-label="Decrease quantity"
                            className="flex h-7 w-7 items-center justify-center text-primary transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                          >
                            <Minus className="h-3 w-3" strokeWidth={1.5} />
                          </button>
                          <span className="min-w-7 text-center font-mono text-xs text-primary">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => increaseQuantity(item.key)}
                            aria-label="Increase quantity"
                            className="flex h-7 w-7 items-center justify-center text-primary transition-colors hover:bg-surface cursor-pointer"
                          >
                            <Plus className="h-3 w-3" strokeWidth={1.5} />
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="text-xs font-medium text-primary">
                            {formatPrice(
                              item.price * item.quantity,
                              item.currency,
                            )}
                          </span>
                          {item.quantity > 1 && (
                            <p className="text-[10px] text-secondary">
                              {formatPrice(item.price, item.currency)} each
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer */}
        {hasHydrated && items.length > 0 && (
          <div className="space-y-4 border-t border-border bg-background px-6 py-5">
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-secondary">Subtotal</span>
                <span className="text-primary">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-secondary">Estimated Shipping</span>
                <span
                  className={cn(
                    shipping === 0 ? "text-accent" : "text-primary",
                  )}
                >
                  {shipping === 0 ? "Complimentary" : formatPrice(shipping)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-border pt-2.5 text-xs uppercase tracking-[0.14em]">
                <span className="font-medium text-primary">Total</span>
                <span className="font-medium text-primary">
                  {formatPrice(total)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              <Link
                href="/checkout"
                onClick={closeCart}
                className="inline-flex h-11 w-full items-center justify-center bg-primary px-6 text-xs font-medium uppercase tracking-[0.14em] text-background transition-colors hover:bg-primary/90"
              >
                Proceed to Checkout
              </Link>
              <Link
                href="/cart"
                onClick={closeCart}
                className="inline-flex h-10 w-full items-center justify-center border border-border bg-background px-6 text-[11px] font-medium uppercase tracking-[0.14em] text-primary transition-colors hover:border-primary"
              >
                View Shopping Bag
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
