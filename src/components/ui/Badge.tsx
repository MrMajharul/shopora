import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib";

export type BadgeVariant = "default" | "accent" | "outline";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: ReactNode;
}

const BADGE_STYLES: Record<BadgeVariant, string> = {
  default: "bg-surface text-primary border border-border",
  accent: "bg-accent/15 text-primary border border-accent/40",
  outline: "bg-transparent text-secondary border border-border",
};

/**
 * Compact editorial badge for product tags, edition labels, and status indicators.
 */
export function Badge({
  variant = "default",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] font-medium leading-none",
        BADGE_STYLES[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
