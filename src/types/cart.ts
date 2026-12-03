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

export interface AddToCartOptions {
  openDrawer?: boolean;
}

export interface CartStoreState {
  items: CartItem[];
  isOpen: boolean;
  hasHydrated: boolean;
  lastError: string | null;
  addItem: (payload: AddToCartPayload, options?: AddToCartOptions) => boolean;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  increaseQuantity: (key: string) => void;
  decreaseQuantity: (key: string) => void;
  clearCart: () => void;
  clearError: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  setHasHydrated: (hydrated: boolean) => void;
}
