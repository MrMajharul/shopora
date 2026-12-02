"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, X } from "lucide-react";
import { useEffect } from "react";
import { PRIMARY_NAV_ITEMS } from "@/data";
import { cn, SITE_CONFIG } from "@/lib";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Slide-over mobile navigation drawer for narrow viewports.
 */
export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-primary/30 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div className="relative z-10 flex h-full w-full max-w-xs flex-col justify-between border-r border-border bg-background p-6">
        <div>
          <div className="flex items-center justify-between border-b border-border pb-4">
            <span className="text-sm font-medium uppercase tracking-[0.28em] text-primary">
              {SITE_CONFIG.name}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-8 w-8 items-center justify-center text-primary transition-colors duration-200 hover:text-accent cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          <nav aria-label="Mobile navigation links" className="mt-4 flex flex-col">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "flex items-center justify-between border-b border-border py-4 text-xs uppercase tracking-[0.16em] transition-colors duration-200 hover:text-accent",
                    isActive ? "font-medium text-primary" : "text-primary/80",
                  )}
                >
                  <span>{item.label}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-secondary"
                    strokeWidth={1.5}
                  />
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 border-t border-border pt-6">
          <p className="text-[11px] uppercase tracking-[0.14em] text-accent">
            Complimentary shipping over ${SITE_CONFIG.freeShippingThreshold}
          </p>
          <p className="text-xs leading-relaxed text-secondary">
            {SITE_CONFIG.tagline}
          </p>
        </div>
      </div>
    </div>
  );
}
