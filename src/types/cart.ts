import type { ProductColor, ProductSize } from "./product";

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  price: number;
  currency: "USD" | "EUR";
  image: string;
  color: ProductColor;
  size: ProductSize;
  quantity: number;
}

export interface AddToCartPayload {
  productId: string;
  slug: string;
  name: string;
  price: number;
  currency: "USD" | "EUR";
  image: string;
  color: ProductColor;
  size: ProductSize;
  quantity?: number;
}

export interface CartStoreState {
  items: CartItem[];
  isOpen: boolean;
  hasHydrated: boolean;
  addItem: (payload: AddToCartPayload) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  setHasHydrated: (hydrated: boolean) => void;
}
