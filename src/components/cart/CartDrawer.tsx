"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect } from "react";
import { formatPrice, SITE_CONFIG } from "@/lib";
import { selectCartSubtotal, useCartStore } from "@/store";
import { Button } from "@/components/ui";

/**
 * Slide-over shopping bag drawer backed by the persistent Zustand cart store.
 */
export function CartDrawer() {
  const isOpen = useCartStore((state) => state.isOpen);
  const items = useCartStore((state) => state.items);
  const hasHydrated = useCartStore((state) => state.hasHydrated);
  const closeCart = useCartStore((state) => state.closeCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const subtotal = useCartStore(selectCartSubtotal);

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
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-primary" strokeWidth={1.5} />
            <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
              Shopping Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close shopping bag"
            className="inline-flex h-8 w-8 items-center justify-center text-primary transition-colors hover:text-accent cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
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
              <Button
                variant="outline"
                size="sm"
                className="mt-6"
                onClick={closeCart}
              >
                Continue Browsing
              </Button>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-5 first:pt-0">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden border border-border bg-surface">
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
                  </div>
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
                          {item.color.name} · {item.size === "OS" ? "One Size" : `Size ${item.size}`}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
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
                          onClick={() =>
                            updateQuantity(item.key, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="flex h-7 w-7 items-center justify-center text-primary transition-colors hover:bg-surface cursor-pointer"
                        >
                          <Minus className="h-3 w-3" strokeWidth={1.5} />
                        </button>
                        <span className="min-w-7 text-center text-xs text-primary">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="flex h-7 w-7 items-center justify-center text-primary transition-colors hover:bg-surface cursor-pointer"
                        >
                          <Plus className="h-3 w-3" strokeWidth={1.5} />
                        </button>
                      </div>
                      <span className="text-xs font-medium text-primary">
                        {formatPrice(item.price * item.quantity, item.currency)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {hasHydrated && items.length > 0 && (
          <div className="space-y-4 border-t border-border bg-background px-6 py-5">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em]">
              <span className="text-secondary">Subtotal</span>
              <span className="font-medium text-primary">
                {formatPrice(subtotal)}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="inline-flex h-11 w-full items-center justify-center bg-primary px-6 text-xs font-medium uppercase tracking-[0.14em] text-background transition-colors hover:bg-primary/90"
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
