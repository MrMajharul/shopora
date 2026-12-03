import type { ReactNode } from "react";
import { cn } from "@/lib";
import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  columns?: 2 | 3 | 4;
  emptyMessage?: string;
  emptyAction?: ReactNode;
  className?: string;
}

const COLUMN_CLASSES: Record<2 | 3 | 4, string> = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
};

/**
 * Responsive editorial product grid displaying reusable ProductCard items.
 */
export function ProductGrid({
  products,
  columns = 4,
  emptyMessage = "No pieces match your current selection.",
  emptyAction,
  className,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center gap-4 border border-border bg-surface/50 px-6 py-16 text-center">
        <p className="max-w-md text-xs uppercase tracking-[0.16em] leading-relaxed text-secondary">
          {emptyMessage}
        </p>
        {emptyAction}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "grid gap-x-5 gap-y-10 sm:gap-x-6 sm:gap-y-12",
        COLUMN_CLASSES[columns],
        className,
      )}
    >
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          priority={index < 4}
        />
      ))}
    </div>
  );
}
