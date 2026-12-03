import type { Metadata } from "next";
import { CartPageView } from "@/components/cart";

export const metadata: Metadata = {
  title: "Shopping Bag",
  description:
    "Review your selected Shopora pieces, adjust quantities, and proceed to checkout.",
};

export default function CartPage() {
  return <CartPageView />;
}
