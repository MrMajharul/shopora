"use client";

import { ArrowRight, Check } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useToastStore } from "@/store";
import { Container } from "@/components/ui";

/**
 * Dedicated homepage newsletter signup section with interactive demo submission feedback.
 */
export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);
  const showToast = useToastStore((state) => state.showToast);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    setSubscribedEmail(trimmed);
    setEmail("");
    showToast({
      title: "Subscribed to private dispatch (demo)",
      description: trimmed,
      variant: "success",
    });
  };

  return (
    <section className="border-t border-border bg-surface py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            05 · Private Dispatch
          </span>

          <h2 className="mt-3 text-3xl font-normal tracking-tight text-primary sm:text-4xl">
            Stay close to the atelier.
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-secondary">
            Join our seasonal mailing list for early access to new editions,
            editorial stories, and studio invitations.
          </p>

          <div className="mx-auto mt-8 max-w-md">
            {subscribedEmail ? (
              <div className="flex flex-col items-center gap-3 border border-border bg-background px-6 py-5 text-center">
                <div className="inline-flex h-8 w-8 items-center justify-center border border-accent/40 bg-accent/10 text-accent">
                  <Check className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <p className="text-xs leading-relaxed text-primary">
                  Welcome to Shopora.{" "}
                  <span className="font-medium">{subscribedEmail}</span> has
                  been added to our private dispatch (demo).
                </p>
                <button
                  type="button"
                  onClick={() => setSubscribedEmail(null)}
                  className="text-[11px] uppercase tracking-[0.14em] text-secondary underline underline-offset-4 transition-colors hover:text-primary cursor-pointer"
                >
                  Subscribe another address
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-0"
              >
                <label htmlFor="home-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="home-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email address"
                  className="h-12 flex-1 border border-border bg-background px-4 text-xs text-primary placeholder:text-secondary focus:border-primary focus:outline-none sm:border-r-0"
                />
                <button
                  type="submit"
                  className="group inline-flex h-12 items-center justify-center gap-2 border border-primary bg-primary px-6 text-xs font-medium uppercase tracking-[0.16em] text-background transition-colors duration-200 hover:bg-primary/90 cursor-pointer"
                >
                  <span>Subscribe</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
