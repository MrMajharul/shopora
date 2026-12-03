"use client";

import Link from "next/link";
import { AlertCircle, ArrowLeft, Info, ShoppingBag, Truck } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import {
  cn,
  EXPRESS_SHIPPING_FEE,
  formatPrice,
  SITE_CONFIG,
} from "@/lib";
import {
  calculateEstimatedShipping,
  isProductAvailable,
  selectCartCount,
  selectCartSubtotal,
  useCartStore,
  useToastStore,
} from "@/store";
import { Container } from "@/components/ui";
import {
  CheckoutConfirmation,
  type ConfirmedDemoOrder,
} from "./CheckoutConfirmation";
import {
  CheckoutOrderSummary,
  type DeliveryMethod,
} from "./CheckoutOrderSummary";

interface CheckoutFormValues {
  fullName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  postalCode: string;
  country: string;
}

type CheckoutFormErrors = Partial<Record<keyof CheckoutFormValues, string>>;

const INITIAL_VALUES: CheckoutFormValues = {
  fullName: "",
  email: "",
  phone: "",
  street: "",
  city: "",
  postalCode: "",
  country: "United States",
};

const COUNTRY_OPTIONS = [
  "United States",
  "Canada",
  "United Kingdom",
  "France",
  "Italy",
  "Germany",
  "Japan",
  "Australia",
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateCheckoutForm(values: CheckoutFormValues): CheckoutFormErrors {
  const errors: CheckoutFormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Full name is required.";
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  if (!values.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address (e.g. name@domain.com).";
  }

  const digitsOnly = values.phone.replace(/\D+/g, "");
  if (!values.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (digitsOnly.length < 7) {
    errors.phone = "Please enter a valid phone number with at least 7 digits.";
  }

  if (!values.street.trim()) {
    errors.street = "Street address is required.";
  }

  if (!values.city.trim()) {
    errors.city = "City is required.";
  }

  if (!values.postalCode.trim()) {
    errors.postalCode = "Postal code is required.";
  }

  if (!values.country.trim()) {
    errors.country = "Country is required.";
  }

  return errors;
}

function createDemoOrderNumber(): string {
  const stamp = Date.now().toString().slice(-6);
  return `SHP-${stamp}`;
}

/**
 * Demo-only checkout experience with contact, shipping, delivery method,
 * form validation, order summary, and confirmation screen.
 */
export function CheckoutPageView() {
  const formId = useId();
  const items = useCartStore((state) => state.items);
  const hasHydrated = useCartStore((state) => state.hasHydrated);
  const clearCart = useCartStore((state) => state.clearCart);
  const showToast = useToastStore((state) => state.showToast);
  const itemCount = useCartStore(selectCartCount);
  const subtotal = useCartStore(selectCartSubtotal);

  const [values, setValues] = useState<CheckoutFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<CheckoutFormErrors>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethod>("standard");
  const [confirmedOrder, setConfirmedOrder] =
    useState<ConfirmedDemoOrder | null>(null);

  const standardShipping = calculateEstimatedShipping(subtotal);
  const activeShipping =
    items.length === 0
      ? 0
      : deliveryMethod === "express"
        ? EXPRESS_SHIPPING_FEE
        : standardShipping;
  const total = subtotal + activeShipping;

  const hasUnavailableItems =
    hasHydrated &&
    items.some((item) => !isProductAvailable(item.productId, item.size));

  const updateField = (field: keyof CheckoutFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitAttempted(true);

    if (items.length === 0 || hasUnavailableItems) {
      return;
    }

    const validationErrors = validateCheckoutForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const orderNumber = createDemoOrderNumber();

    const orderSnapshot: ConfirmedDemoOrder = {
      orderNumber,
      contact: {
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
      },
      address: {
        street: values.street.trim(),
        city: values.city.trim(),
        postalCode: values.postalCode.trim(),
        country: values.country.trim(),
      },
      deliveryMethod,
      items: [...items],
      subtotal,
      shipping: activeShipping,
      total,
    };

    setConfirmedOrder(orderSnapshot);
    clearCart();
    showToast({
      title: `Demo order ${orderNumber} confirmed`,
      description: "Your shopping bag has been cleared.",
      variant: "success",
    });
  };

  const errorCount = Object.keys(errors).length;

  return (
    <div className="py-10 sm:py-14 lg:py-20">
      <Container className="space-y-10">
        {/* Demo Checkout Notice Banner */}
        <div className="flex items-start gap-3 border border-accent/40 bg-surface px-4 py-3.5 text-xs text-primary">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
            strokeWidth={1.5}
          />
          <p className="leading-relaxed">
            <span className="font-medium uppercase tracking-[0.14em]">
              Demo Checkout
            </span>{" "}
            — This checkout is a portfolio demonstration only. No real payments
            are processed and no payment credentials are requested or stored.
          </p>
        </div>

        {confirmedOrder ? (
          <CheckoutConfirmation order={confirmedOrder} />
        ) : !hasHydrated ? (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="h-44 border border-border bg-surface/50" />
              <div className="h-56 border border-border bg-surface/50" />
            </div>
            <div className="h-80 border border-border bg-surface/50 lg:col-span-5" />
          </div>
        ) : items.length === 0 ? (
          <div className="flex min-h-80 flex-col items-center justify-center border border-border bg-surface/50 px-6 py-16 text-center">
            <ShoppingBag
              className="mb-4 h-9 w-9 text-secondary/70"
              strokeWidth={1.25}
            />
            <h1 className="text-2xl font-normal tracking-tight text-primary">
              Your shopping bag is empty
            </h1>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-secondary">
              Add at least one piece to your bag before proceeding to demo
              checkout.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/shop"
                className="inline-flex h-11 items-center justify-center bg-primary px-7 text-xs font-medium uppercase tracking-[0.16em] text-background transition-colors hover:bg-primary/90"
              >
                Explore Collection
              </Link>
              <Link
                href="/cart"
                className="inline-flex h-11 items-center justify-center border border-border bg-background px-7 text-xs font-medium uppercase tracking-[0.16em] text-primary transition-colors hover:border-primary"
              >
                Return to Bag
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* Top Navigation & Page Title */}
            <div className="space-y-4 border-b border-border pb-6">
              <Link
                href="/cart"
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-secondary transition-colors hover:text-primary"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Return to Shopping Bag</span>
              </Link>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <h1 className="text-3xl font-normal tracking-tight text-primary sm:text-4xl">
                  Demo Checkout
                </h1>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-secondary">
                  Portfolio Simulation
                </p>
              </div>
            </div>

            {submitAttempted && errorCount > 0 && (
              <div
                role="alert"
                className="flex items-start gap-2.5 border border-red-300 bg-red-50/70 px-4 py-3 text-xs text-red-800"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0"
                  strokeWidth={1.5}
                />
                <span>
                  Please review the highlighted fields below ({errorCount}{" "}
                  {errorCount === 1 ? "issue" : "issues"} found).
                </span>
              </div>
            )}

            {hasUnavailableItems && (
              <div
                role="alert"
                className="flex items-start gap-2.5 border border-red-300 bg-red-50/70 px-4 py-3 text-xs text-red-800"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0"
                  strokeWidth={1.5}
                />
                <span>
                  One or more items in your bag are currently out of stock.{" "}
                  <Link href="/cart" className="underline underline-offset-4">
                    Return to Shopping Bag
                  </Link>{" "}
                  to update your order.
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
              {/* Left Column: Checkout Form */}
              <form
                id={formId}
                noValidate
                onSubmit={handleSubmit}
                className="space-y-10 lg:col-span-7"
              >
                {/* 1. Contact Information */}
                <section className="space-y-5 border-b border-border pb-8">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                      01
                    </span>
                    <h2 className="text-sm font-medium uppercase tracking-[0.16em] text-primary">
                      Contact Information
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5 sm:col-span-2">
                      <label
                        htmlFor="checkout-full-name"
                        className="block text-[11px] uppercase tracking-[0.14em] text-secondary"
                      >
                        Full Name *
                      </label>
                      <input
                        id="checkout-full-name"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.fullName}
                        onChange={(event) =>
                          updateField("fullName", event.target.value)
                        }
                        aria-invalid={Boolean(errors.fullName)}
                        placeholder="Elena Vance"
                        className={cn(
                          "h-11 w-full border bg-surface-elevated px-3.5 text-xs text-primary placeholder:text-secondary/60 focus:outline-none",
                          errors.fullName
                            ? "border-red-600"
                            : "border-border focus:border-primary",
                        )}
                      />
                      {errors.fullName && (
                        <p className="text-[11px] text-red-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="checkout-email"
                        className="block text-[11px] uppercase tracking-[0.14em] text-secondary"
                      >
                        Email Address *
                      </label>
                      <input
                        id="checkout-email"
                        type="email"
                        autoComplete="email"
                        required
                        value={values.email}
                        onChange={(event) =>
                          updateField("email", event.target.value)
                        }
                        aria-invalid={Boolean(errors.email)}
                        placeholder="elena@example.com"
                        className={cn(
                          "h-11 w-full border bg-surface-elevated px-3.5 text-xs text-primary placeholder:text-secondary/60 focus:outline-none",
                          errors.email
                            ? "border-red-600"
                            : "border-border focus:border-primary",
                        )}
                      />
                      {errors.email && (
                        <p className="text-[11px] text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="checkout-phone"
                        className="block text-[11px] uppercase tracking-[0.14em] text-secondary"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="checkout-phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={values.phone}
                        onChange={(event) =>
                          updateField("phone", event.target.value)
                        }
                        aria-invalid={Boolean(errors.phone)}
                        placeholder="+1 (555) 234-5678"
                        className={cn(
                          "h-11 w-full border bg-surface-elevated px-3.5 text-xs text-primary placeholder:text-secondary/60 focus:outline-none",
                          errors.phone
                            ? "border-red-600"
                            : "border-border focus:border-primary",
                        )}
                      />
                      {errors.phone && (
                        <p className="text-[11px] text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>
                </section>

                {/* 2. Shipping Address */}
                <section className="space-y-5 border-b border-border pb-8">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                      02
                    </span>
                    <h2 className="text-sm font-medium uppercase tracking-[0.16em] text-primary">
                      Shipping Address
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5 sm:col-span-2">
                      <label
                        htmlFor="checkout-street"
                        className="block text-[11px] uppercase tracking-[0.14em] text-secondary"
                      >
                        Street Address *
                      </label>
                      <input
                        id="checkout-street"
                        type="text"
                        autoComplete="street-address"
                        required
                        value={values.street}
                        onChange={(event) =>
                          updateField("street", event.target.value)
                        }
                        aria-invalid={Boolean(errors.street)}
                        placeholder="142 Mercer Street, Apt 4B"
                        className={cn(
                          "h-11 w-full border bg-surface-elevated px-3.5 text-xs text-primary placeholder:text-secondary/60 focus:outline-none",
                          errors.street
                            ? "border-red-600"
                            : "border-border focus:border-primary",
                        )}
                      />
                      {errors.street && (
                        <p className="text-[11px] text-red-700">
                          {errors.street}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="checkout-city"
                        className="block text-[11px] uppercase tracking-[0.14em] text-secondary"
                      >
                        City *
                      </label>
                      <input
                        id="checkout-city"
                        type="text"
                        autoComplete="address-level2"
                        required
                        value={values.city}
                        onChange={(event) =>
                          updateField("city", event.target.value)
                        }
                        aria-invalid={Boolean(errors.city)}
                        placeholder="New York"
                        className={cn(
                          "h-11 w-full border bg-surface-elevated px-3.5 text-xs text-primary placeholder:text-secondary/60 focus:outline-none",
                          errors.city
                            ? "border-red-600"
                            : "border-border focus:border-primary",
                        )}
                      />
                      {errors.city && (
                        <p className="text-[11px] text-red-700">
                          {errors.city}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="checkout-postal"
                        className="block text-[11px] uppercase tracking-[0.14em] text-secondary"
                      >
                        Postal Code *
                      </label>
                      <input
                        id="checkout-postal"
                        type="text"
                        autoComplete="postal-code"
                        required
                        value={values.postalCode}
                        onChange={(event) =>
                          updateField("postalCode", event.target.value)
                        }
                        aria-invalid={Boolean(errors.postalCode)}
                        placeholder="10012"
                        className={cn(
                          "h-11 w-full border bg-surface-elevated px-3.5 text-xs text-primary placeholder:text-secondary/60 focus:outline-none",
                          errors.postalCode
                            ? "border-red-600"
                            : "border-border focus:border-primary",
                        )}
                      />
                      {errors.postalCode && (
                        <p className="text-[11px] text-red-700">
                          {errors.postalCode}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5 sm:col-span-2">
                      <label
                        htmlFor="checkout-country"
                        className="block text-[11px] uppercase tracking-[0.14em] text-secondary"
                      >
                        Country *
                      </label>
                      <select
                        id="checkout-country"
                        autoComplete="country-name"
                        required
                        value={values.country}
                        onChange={(event) =>
                          updateField("country", event.target.value)
                        }
                        aria-invalid={Boolean(errors.country)}
                        className={cn(
                          "h-11 w-full border bg-surface-elevated px-3.5 text-xs text-primary focus:outline-none cursor-pointer",
                          errors.country
                            ? "border-red-600"
                            : "border-border focus:border-primary",
                        )}
                      >
                        {COUNTRY_OPTIONS.map((country) => (
                          <option key={country} value={country}>
                            {country}
                          </option>
                        ))}
                      </select>
                      {errors.country && (
                        <p className="text-[11px] text-red-700">
                          {errors.country}
                        </p>
                      )}
                    </div>
                  </div>
                </section>

                {/* 3. Delivery Method */}
                <section className="space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                      03
                    </span>
                    <h2 className="text-sm font-medium uppercase tracking-[0.16em] text-primary">
                      Delivery Method
                    </h2>
                  </div>

                  <div
                    className="grid grid-cols-1 gap-3 sm:grid-cols-2"
                    role="radiogroup"
                    aria-label="Delivery method"
                  >
                    <label
                      className={cn(
                        "flex cursor-pointer items-start justify-between gap-3 border p-4 transition-colors",
                        deliveryMethod === "standard"
                          ? "border-primary bg-surface"
                          : "border-border bg-surface-elevated hover:border-primary/50",
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="deliveryMethod"
                          value="standard"
                          checked={deliveryMethod === "standard"}
                          onChange={() => setDeliveryMethod("standard")}
                          className="mt-1 accent-[#171717]"
                        />
                        <div className="space-y-1">
                          <p className="text-xs font-medium text-primary">
                            Standard Delivery
                          </p>
                          <p className="text-[11px] text-secondary">
                            3–5 business days · Free over $
                            {SITE_CONFIG.freeShippingThreshold}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-primary">
                        {standardShipping === 0
                          ? "Free"
                          : formatPrice(standardShipping)}
                      </span>
                    </label>

                    <label
                      className={cn(
                        "flex cursor-pointer items-start justify-between gap-3 border p-4 transition-colors",
                        deliveryMethod === "express"
                          ? "border-primary bg-surface"
                          : "border-border bg-surface-elevated hover:border-primary/50",
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="deliveryMethod"
                          value="express"
                          checked={deliveryMethod === "express"}
                          onChange={() => setDeliveryMethod("express")}
                          className="mt-1 accent-[#171717]"
                        />
                        <div className="space-y-1">
                          <p className="flex items-center gap-1.5 text-xs font-medium text-primary">
                            <span>Express Delivery</span>
                            <Truck
                              className="h-3.5 w-3.5 text-accent"
                              strokeWidth={1.5}
                            />
                          </p>
                          <p className="text-[11px] text-secondary">
                            1–2 business days · Priority courier
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-primary">
                        {formatPrice(EXPRESS_SHIPPING_FEE)}
                      </span>
                    </label>
                  </div>
                </section>
              </form>

              {/* Right Column: Order Summary + Submit */}
              <CheckoutOrderSummary
                items={items}
                itemCount={itemCount}
                subtotal={subtotal}
                shipping={activeShipping}
                total={total}
                deliveryMethod={deliveryMethod}
                formId={formId}
                disabled={hasUnavailableItems}
              />
            </div>
          </>
        )}
      </Container>
    </div>
  );
}
