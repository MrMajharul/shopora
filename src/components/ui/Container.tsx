import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib";

interface ContainerProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  children: ReactNode;
}

/**
 * Responsive layout container enforcing Shopora's editorial horizontal rhythm.
 */
export function Container({
  as: Component = "div",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
