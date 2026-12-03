import Image from "next/image";
import Link from "next/link";
import { Check, Lock } from "lucide-react";
import { cn, formatItemCount, formatPrice } from "@/lib";
import { Divider } from "@/components/ui";
import type { CartItem } from "@/types";

export type DeliveryMethod = "standard" | "express";

interface CheckoutOrderSummaryProps {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  shipping: number;
  total: number;
  deliveryMethod: DeliveryMethod;
  formId: string;
  disabled?: boolean;
}

/**
 * Sticky checkout order summary card showing line items, dynamic shipping,
 * order total, and the Place Demo Order submit button.
 */
export function CheckoutOrderSummary({
  items,
  itemCount,
  subtotal,
  shipping,
  total,
  deliveryMethod,
  formId,
  disabled = false,
}: CheckoutOrderSummaryProps) {
  return (
    <aside
      aria-label="Order Summary"
      className="lg:sticky lg:top-24 lg:col-span-5"
    >
      <div className="space-y-6 border border-border bg-surface p-6 sm:p-8">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
            Order Summary
          </h2>
          <span className="font-mono text-[11px] text-secondary">
            {formatItemCount(itemCount)}
          </span>
        </div>

        {/* Line Items */}
        <ul className="divide-y divide-border">
          {items.map((item) => (
            <li key={item.key} className="flex items-start gap-4 py-4 first:pt-0">
              <div className="relative h-20 w-16 shrink-0 overflow-hidden border border-border bg-background">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
                <span className="absolute right-1 top-1 flex h-5 min-w-5 items-center justify-center bg-primary px-1 font-mono text-[10px] font-medium text-background">
                  {item.quantity}
                </span>
              </div>

              <div className="flex flex-1 items-start justify-between gap-3">
                <div className="space-y-1">
                  <Link
                    href={`/product/${item.slug}`}
                    className="text-xs font-medium text-primary transition-colors hover:text-accent"
                  >
                    {item.name}
                  </Link>
                  <p className="text-[11px] text-secondary">
                    {item.color.name} ·{" "}
                    {item.size === "OS" ? "One Size" : `Size ${item.size}`}
                  </p>
                  <p className="text-[11px] text-secondary">
                    Qty: {item.quantity} ×{" "}
                    {formatPrice(item.price, item.currency)}
                  </p>
                </div>

                <span className="text-xs font-medium text-primary">
                  {formatPrice(item.price * item.quantity, item.currency)}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <Divider />

        {/* Totals */}
        <dl className="space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <dt className="text-secondary">Subtotal</dt>
            <dd className="font-medium text-primary">
              {formatPrice(subtotal)}
            </dd>
          </div>

          <div className="flex items-center justify-between">
            <dt className="text-secondary">
              Shipping (
              {deliveryMethod === "express" ? "Express" : "Standard"})
            </dt>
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
          <span className="text-xl font-medium tracking-wide text-primary">
            {formatPrice(total)}
          </span>
        </div>

        <button
          type="submit"
          form={formId}
          disabled={disabled}
          className="inline-flex h-12 w-full items-center justify-center gap-2 bg-primary px-6 text-xs font-medium uppercase tracking-[0.16em] text-background transition-colors duration-200 hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
        >
          <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>Place Demo Order</span>
        </button>

        <div className="flex items-center justify-center gap-2 pt-1 text-[11px] text-secondary">
          <Lock className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
          <span>Demo checkout only · No payment details collected</span>
        </div>
      </div>
    </aside>
  );
}
