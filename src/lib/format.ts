import { SITE_CONFIG } from "./constants";

/**
 * Formats a numeric currency value with editorial restraint.
 */
export function formatPrice(
  amount: number,
  currency: "USD" | "EUR" = SITE_CONFIG.currency,
  locale: string = SITE_CONFIG.locale
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Formats an item count label such as "1 item" or "4 items".
 */
export function formatItemCount(count: number): string {
  return `${count} ${count === 1 ? "item" : "items"}`;
}
