import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib";

export type ButtonVariant = "primary" | "secondary" | "outline" | "accent" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-background border border-primary hover:bg-primary/90",
  secondary:
    "bg-surface text-primary border border-border hover:border-primary/40",
  outline:
    "bg-transparent text-primary border border-primary hover:bg-primary hover:text-background",
  accent:
    "bg-accent text-background border border-accent hover:bg-accent/90",
  ghost:
    "bg-transparent text-primary border border-transparent hover:bg-surface",
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[11px] tracking-[0.14em]",
  md: "h-11 px-6 text-xs tracking-[0.14em]",
  lg: "h-12 px-8 text-xs tracking-[0.16em]",
};

/**
 * Editorial button primitive supporting Shopora's minimal luxury palette.
 */
export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 uppercase font-medium transition-colors duration-200 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed",
        VARIANT_STYLES[variant],
        SIZE_STYLES[size],
        fullWidth && "w-full",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
