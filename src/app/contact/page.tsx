import type { Metadata } from "next";
import { ContactPageView } from "@/components/layout/ContactPageView";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach out to the Shopora demo atelier or explore simulated shipping and client care information.",
};

export default function ContactPage() {
  return <ContactPageView />;
}
