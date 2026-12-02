import { cn } from "@/lib";
import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  columns?: 2 | 3 | 4;
  emptyMessage?: string;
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
  className,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex min-h-56 items-center justify-center border border-border bg-surface/50 px-6 py-12 text-center">
        <p className="text-xs uppercase tracking-[0.16em] text-secondary">
          {emptyMessage}
        </p>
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
