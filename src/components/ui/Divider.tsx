import { cn } from "@/lib";

interface DividerProps {
  orientation?: "horizontal" | "vertical";
  className?: string;
}

/**
 * Hairline structural divider matching Shopora's architectural grid.
 */
export function Divider({
  orientation = "horizontal",
  className,
}: DividerProps) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={cn(
        orientation === "horizontal"
          ? "h-px w-full bg-border"
          : "w-px h-full bg-border",
        className,
      )}
    />
  );
}
