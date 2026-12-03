"use client";

import { ArrowRight, Check } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useToastStore } from "@/store";

/**
 * Demo-only newsletter subscription form with inline validation and confirmation state.
 */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const showToast = useToastStore((state) => state.showToast);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    setSubmittedEmail(trimmed);
    setEmail("");
    showToast({
      title: "Subscribed to dispatch (demo)",
      description: trimmed,
      variant: "success",
    });
  };

  if (submittedEmail) {
    return (
      <div className="flex items-start gap-2 border-b border-border pb-3 text-xs leading-relaxed text-primary">
        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={1.75} />
        <span>
          Thank you. <span className="text-secondary">{submittedEmail}</span> has been
          noted for our seasonal dispatch.
        </span>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center border-b border-primary/80 pb-2.5 transition-colors focus-within:border-primary"
    >
      <label htmlFor="footer-newsletter" className="sr-only">
        Email address
      </label>
      <input
        id="footer-newsletter"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Enter your email address"
        className="w-full bg-transparent text-xs text-primary placeholder:text-secondary focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Subscribe to newsletter"
        className="inline-flex shrink-0 items-center gap-1.5 pl-3 text-[11px] font-medium uppercase tracking-[0.14em] text-primary transition-colors duration-200 hover:text-accent cursor-pointer"
      >
        <span>Subscribe</span>
        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
    </form>
  );
}
