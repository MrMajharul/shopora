import type { Metadata } from "next";
import { CheckoutPageView } from "@/components/checkout";

export const metadata: Metadata = {
  title: "Demo Checkout",
  description:
    "Portfolio demonstration checkout for Shopora. No real payment or card data is processed.",
};

export default function CheckoutPage() {
  return <CheckoutPageView />;
}
