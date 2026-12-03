import { PRODUCT_CATEGORIES } from "@/data";
import type { ProductCategory, SortOption } from "@/types";

export type CategoryFilterValue = ProductCategory | "All";

export const CATEGORY_FILTER_OPTIONS: CategoryFilterValue[] = [
  "All",
  ...PRODUCT_CATEGORIES,
];

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest" },
];
