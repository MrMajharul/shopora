"use client";

import Link from "next/link";
import {
  AlertCircle,
  Check,
  Clock,
  Info,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { cn } from "@/lib";
import { useToastStore } from "@/store";
import { Container, Divider } from "@/components/ui";
import { SocialLinks } from "./SocialLinks";

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.subject.trim()) {
    errors.subject = "Please enter a subject.";
  }

  if (!values.message.trim()) {
    errors.message = "Please enter a message.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Please write at least 10 characters in your message.";
  }

  return errors;
}

/**
 * Interactive demo Contact page view with validated inquiry form,
 * clearly fictional contact details, social links, and client care anchors.
 */
export function ContactPageView() {
  const showToast = useToastStore((state) => state.showToast);
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    email: string;
    subject: string;
  } | null>(null);

  const updateField = (field: keyof ContactFormValues, nextValue: string) => {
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
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedSummary({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
    });
    setValues(INITIAL_VALUES);
    showToast({
      title: "Demo message received",
      description: values.subject.trim(),
      variant: "success",
    });
  };

  const errorCount = Object.keys(errors).length;

  return (
    <div className="py-10 sm:py-14 lg:py-20">
      <Container className="space-y-14 lg:space-y-20">
        {/* Breadcrumb & Heading */}
        <div className="space-y-4 border-b border-border pb-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-secondary"
          >
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-primary">Contact</span>
          </nav>

          <div className="space-y-3">
            <h1 className="text-3xl font-normal tracking-tight text-primary sm:text-4xl lg:text-5xl">
              Contact Atelier
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-secondary sm:text-base">
              Have a question about sizing, garment care, or a seasonal release?
              Send us a message below. All contact details and form submissions
              on this page are for portfolio demonstration only.
            </p>
          </div>
        </div>

        {/* Main Split Layout: Form + Fictional Contact Info */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Demo Contact Form */}
          <div className="lg:col-span-7">
            {submittedSummary ? (
              <div
                role="status"
                className="space-y-5 border border-accent/40 bg-surface p-8 sm:p-10"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center border border-accent/40 bg-background text-accent">
                  <Check className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <div className="space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    Demo Message Received
                  </p>
                  <h2 className="text-2xl font-normal tracking-tight text-primary">
                    Thank you, {submittedSummary.name}.
                  </h2>
                  <p className="text-sm leading-relaxed text-secondary">
                    Your inquiry regarding{" "}
                    <span className="font-medium text-primary">
                      &ldquo;{submittedSummary.subject}&rdquo;
                    </span>{" "}
                    has been captured in this demo interface (for{" "}
                    {submittedSummary.email}). No email was actually dispatched.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmittedSummary(null)}
                  className="inline-flex h-10 items-center justify-center border border-primary bg-background px-6 text-xs font-medium uppercase tracking-[0.14em] text-primary transition-colors hover:bg-primary hover:text-background cursor-pointer"
                >
                  Send Another Demo Message
                </button>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit} className="space-y-6">
                {errorCount > 0 && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 border border-red-300 bg-red-50/70 px-4 py-3 text-xs text-red-800"
                  >
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0"
                      strokeWidth={1.5}
                    />
                    <span>
                      Please fix the {errorCount} highlighted{" "}
                      {errorCount === 1 ? "field" : "fields"} below before
                      submitting.
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] uppercase tracking-[0.14em] text-secondary"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={values.name}
                      onChange={(event) =>
                        updateField("name", event.target.value)
                      }
                      aria-invalid={Boolean(errors.name)}
                      placeholder="Your name"
                      className={cn(
                        "h-11 w-full border bg-surface-elevated px-3.5 text-xs text-primary placeholder:text-secondary/60 focus:outline-none",
                        errors.name
                          ? "border-red-600"
                          : "border-border focus:border-primary",
                      )}
                    />
                    {errors.name && (
                      <p className="text-[11px] text-red-700">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] uppercase tracking-[0.14em] text-secondary"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={values.email}
                      onChange={(event) =>
                        updateField("email", event.target.value)
                      }
                      aria-invalid={Boolean(errors.email)}
                      placeholder="name@example.com"
                      className={cn(
                        "h-11 w-full border bg-surface-elevated px-3.5 text-xs text-primary placeholder:text-secondary/60 focus:outline-none",
                        errors.email
                          ? "border-red-600"
                          : "border-border focus:border-primary",
                      )}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-red-700">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-[11px] uppercase tracking-[0.14em] text-secondary"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={values.subject}
                    onChange={(event) =>
                      updateField("subject", event.target.value)
                    }
                    aria-invalid={Boolean(errors.subject)}
                    placeholder="Sizing inquiry, styling question, or order demo"
                    className={cn(
                      "h-11 w-full border bg-surface-elevated px-3.5 text-xs text-primary placeholder:text-secondary/60 focus:outline-none",
                      errors.subject
                        ? "border-red-600"
                        : "border-border focus:border-primary",
                    )}
                  />
                  {errors.subject && (
                    <p className="text-[11px] text-red-700">{errors.subject}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] uppercase tracking-[0.14em] text-secondary"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={6}
                    required
                    value={values.message}
                    onChange={(event) =>
                      updateField("message", event.target.value)
                    }
                    aria-invalid={Boolean(errors.message)}
                    placeholder="Write your message here..."
                    className={cn(
                      "w-full border bg-surface-elevated p-3.5 text-xs leading-relaxed text-primary placeholder:text-secondary/60 focus:outline-none",
                      errors.message
                        ? "border-red-600"
                        : "border-border focus:border-primary",
                    )}
                  />
                  {errors.message && (
                    <p className="text-[11px] text-red-700">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex h-12 items-center justify-center gap-2 bg-primary px-8 text-xs font-medium uppercase tracking-[0.16em] text-background transition-colors duration-200 hover:bg-primary/90 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Send Demo Message</span>
                </button>
              </form>
            )}
          </div>

          {/* Right: Clearly Fictional / Demo Contact Details & Socials */}
          <aside className="space-y-8 lg:col-span-5">
            <div className="space-y-6 border border-border bg-surface p-6 sm:p-8">
              <div className="flex items-start gap-2.5 border-b border-border pb-4 text-xs text-secondary">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  strokeWidth={1.5}
                />
                <span>
                  Fictional demo details shown below for portfolio preview.
                </span>
              </div>

              <div className="space-y-5 text-xs">
                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-secondary">
                      Demo Concierge Email
                    </p>
                    <p className="mt-1 font-medium text-primary">
                      concierge@shopora.example
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-secondary">
                      Demo Client Line
                    </p>
                    <p className="mt-1 font-medium text-primary">
                      +1 (555) 010-0199 (Fictional)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-secondary">
                      Fictional Studio Location
                    </p>
                    <p className="mt-1 font-medium text-primary">
                      100 Example Atelier Way, Suite 4B
                    </p>
                    <p className="text-secondary">Demo District, Sample City</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-secondary">
                      Demo Hours
                    </p>
                    <p className="mt-1 font-medium text-primary">
                      Monday – Friday · 9:00 AM – 6:00 PM
                    </p>
                  </div>
                </div>
              </div>

              <Divider />

              {/* Social Links */}
              <div className="space-y-3">
                <p className="text-[11px] uppercase tracking-[0.16em] text-secondary">
                  Follow Shopora
                </p>
                <SocialLinks itemClassName="bg-background" />
              </div>
            </div>
          </aside>
        </div>

        <Divider />

        {/* Client Care Reference Sections (anchors for Footer & Cart links) */}
        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div
            id="shipping"
            className="space-y-2 border border-border bg-surface-elevated p-5"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
              Shipping
            </p>
            <h2 className="text-sm font-medium text-primary">
              Delivery Terms (Demo)
            </h2>
            <p className="text-xs leading-relaxed text-secondary">
              Complimentary standard shipping on demo orders over $100, with
              optional express courier simulation at checkout.
            </p>
          </div>

          <div
            id="returns"
            className="space-y-2 border border-border bg-surface-elevated p-5"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
              Returns
            </p>
            <h2 className="text-sm font-medium text-primary">
              30-Day Exchanges (Demo)
            </h2>
            <p className="text-xs leading-relaxed text-secondary">
              Simulated store policy covers unworn garments and unused home
              objects returned within 30 days.
            </p>
          </div>

          <div
            id="privacy"
            className="space-y-2 border border-border bg-surface-elevated p-5"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
              Privacy
            </p>
            <h2 className="text-sm font-medium text-primary">
              Demo Privacy Note
            </h2>
            <p className="text-xs leading-relaxed text-secondary">
              Cart state stays in your browser&apos;s localStorage. Contact and
              checkout forms do not transmit data to external servers.
            </p>
          </div>

          <div
            id="terms"
            className="space-y-2 border border-border bg-surface-elevated p-5"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
              Terms
            </p>
            <h2 className="text-sm font-medium text-primary">
              Portfolio Showcase
            </h2>
            <p className="text-xs leading-relaxed text-secondary">
              Shopora is a fictional fashion &amp; living storefront built as a
              front-end e-commerce demonstration.
            </p>
          </div>
        </section>
      </Container>
    </div>
  );
}
