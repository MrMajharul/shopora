import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { formatPrice } from "@/lib";
import { Divider } from "@/components/ui";
import type { CartItem } from "@/types";
import type { DeliveryMethod } from "./CheckoutOrderSummary";

export interface ConfirmedDemoOrder {
  orderNumber: string;
  contact: {
    fullName: string;
    email: string;
    phone: string;
  };
  address: {
    street: string;
    city: string;
    postalCode: string;
    country: string;
  };
  deliveryMethod: DeliveryMethod;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
}

interface CheckoutConfirmationProps {
  order: ConfirmedDemoOrder;
}

/**
 * Editorial confirmation receipt displayed after a successful demo checkout submission.
 */
export function CheckoutConfirmation({ order }: CheckoutConfirmationProps) {
  return (
    <div className="mx-auto max-w-3xl border border-border bg-surface-elevated p-6 sm:p-10 lg:p-12">
      <div className="space-y-4 border-b border-border pb-8 text-center">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center border border-accent/40 bg-accent/10 text-accent">
          <CheckCircle2 className="h-6 w-6" strokeWidth={1.5} />
        </div>

        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
          Demo Order Confirmed · {order.orderNumber}
        </p>

        <h1 className="text-3xl font-normal tracking-tight text-primary sm:text-4xl">
          Thank you, {order.contact.fullName}.
        </h1>

        <p className="mx-auto max-w-md text-sm leading-relaxed text-secondary">
          Your portfolio demonstration order has been recorded and your shopping
          bag has been cleared. No payment was processed.
        </p>
      </div>

      {/* Contact & Shipping Summary */}
      <div className="grid grid-cols-1 gap-8 border-b border-border py-8 sm:grid-cols-2">
        <div className="space-y-2">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-secondary">
            Contact &amp; Delivery
          </p>
          <p className="text-xs font-medium text-primary">
            {order.contact.fullName}
          </p>
          <p className="text-xs text-secondary">{order.contact.email}</p>
          <p className="text-xs text-secondary">{order.contact.phone}</p>
          <p className="pt-1 text-xs text-primary">
            {order.deliveryMethod === "express"
              ? "Express Delivery (1–2 business days)"
              : "Standard Delivery (3–5 business days)"}
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-secondary">
            Shipping Address
          </p>
          <p className="text-xs text-primary">{order.address.street}</p>
          <p className="text-xs text-primary">
            {order.address.city}, {order.address.postalCode}
          </p>
          <p className="text-xs text-primary">{order.address.country}</p>
        </div>
      </div>

      {/* Items Recap */}
      <div className="space-y-5 py-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-secondary">
          Items Ordered
        </p>

        <ul className="divide-y divide-border border-y border-border">
          {order.items.map((item) => (
            <li key={item.key} className="flex items-center gap-4 py-4">
              <div className="relative h-16 w-14 shrink-0 overflow-hidden border border-border bg-surface">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-primary">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-[11px] text-secondary">
                    {item.color.name} ·{" "}
                    {item.size === "OS" ? "One Size" : `Size ${item.size}`} ·
                    Qty {item.quantity}
                  </p>
                </div>
                <span className="text-xs font-medium text-primary">
                  {formatPrice(item.price * item.quantity, item.currency)}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <div className="space-y-2.5 pt-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-secondary">Subtotal</span>
            <span className="text-primary">{formatPrice(order.subtotal)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-secondary">Shipping</span>
            <span className="text-primary">
              {order.shipping === 0
                ? "Complimentary"
                : formatPrice(order.shipping)}
            </span>
          </div>
          <Divider className="my-2" />
          <div className="flex items-baseline justify-between text-sm font-medium text-primary">
            <span className="text-xs uppercase tracking-[0.16em]">Total</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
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
  );
}
