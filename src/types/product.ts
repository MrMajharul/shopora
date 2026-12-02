export type ProductCategory = "Clothing" | "Accessories" | "Home & Living";

export type ProductSize = "XXS" | "XS" | "S" | "M" | "L" | "XL" | "OS";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  rating: number;
  reviewCount: number;
  availableSizes?: ProductSize[];
  availableColors: ProductColor[];
  featured: boolean;
  inStock: boolean;
}

export type SortOption = "featured" | "newest" | "price-asc" | "price-desc";

export interface CatalogFilters {
  category: ProductCategory | "all";
  size: ProductSize | "all";
  sort: SortOption;
}
