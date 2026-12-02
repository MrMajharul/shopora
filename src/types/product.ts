export type ProductCategory =
  | "outerwear"
  | "knitwear"
  | "tailoring"
  | "dresses"
  | "accessories"
  | "footwear";

export type ProductSize = "XS" | "S" | "M" | "L" | "XL" | "OS";

export type ProductBadge = "New In" | "Edition" | "Limited";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  currency: "USD" | "EUR";
  category: ProductCategory;
  collection: string;
  badge?: ProductBadge;
  colors: ProductColor[];
  sizes: ProductSize[];
  images: ProductImage[];
  materials: string[];
  inStock: boolean;
  featured: boolean;
}

export type SortOption = "featured" | "newest" | "price-asc" | "price-desc";

export interface CatalogFilters {
  category: ProductCategory | "all";
  size: ProductSize | "all";
  sort: SortOption;
}
