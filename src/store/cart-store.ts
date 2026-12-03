"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { PRODUCTS } from "@/data";
import { SITE_CONFIG, STANDARD_SHIPPING_FEE } from "@/lib";
import type {
  AddToCartOptions,
  AddToCartPayload,
  CartItem,
  CartStoreState,
} from "@/types";

function buildCartItemKey(
  productId: string,
  colorName: string,
  size: string,
): string {
  return `${productId}::${colorName.toLowerCase()}::${size}`;
}

/**
 * Validates whether a product and optional size are currently available in the catalog.
 */
export function isProductAvailable(
  productId: string,
  size?: string,
): boolean {
  const product = PRODUCTS.find((item) => item.id === productId);
  if (!product || !product.inStock) {
    return false;
  }

  if (product.availableSizes && product.availableSizes.length > 0 && size) {
    return product.availableSizes.includes(
      size as NonNullable<typeof product.availableSizes>[number],
    );
  }

  return true;
}

export function calculateEstimatedShipping(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= SITE_CONFIG.freeShippingThreshold
    ? 0
    : STANDARD_SHIPPING_FEE;
}

export function calculateCartSummary(items: CartItem[]) {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const shipping = calculateEstimatedShipping(subtotal);
  const total = subtotal + shipping;

  return { itemCount, subtotal, shipping, total };
}

export const useCartStore = create<CartStoreState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      hasHydrated: false,
      lastError: null,

      addItem: (payload: AddToCartPayload, options?: AddToCartOptions) => {
        const shouldOpenDrawer = options?.openDrawer ?? false;
        const catalogProduct = PRODUCTS.find(
          (product) => product.id === payload.productId,
        );

        if (!catalogProduct || !catalogProduct.inStock) {
          set({
            lastError: "This piece is currently out of stock and cannot be added.",
          });
          return false;
        }

        if (
          catalogProduct.availableSizes &&
          catalogProduct.availableSizes.length > 0 &&
          !catalogProduct.availableSizes.includes(payload.size)
        ) {
          set({
            lastError: "Please select an available size before adding to bag.",
          });
          return false;
        }

        const quantityToAdd = Math.max(1, Math.floor(payload.quantity ?? 1));
        const key = buildCartItemKey(
          catalogProduct.id,
          payload.color.name,
          payload.size,
        );

        set((state) => {
          const existing = state.items.find((item) => item.key === key);
          if (existing) {
            return {
              isOpen: shouldOpenDrawer ? true : state.isOpen,
              lastError: null,
              items: state.items.map((item) =>
                item.key === key
                  ? { ...item, quantity: item.quantity + quantityToAdd }
                  : item,
              ),
            };
          }

          return {
            isOpen: shouldOpenDrawer ? true : state.isOpen,
            lastError: null,
            items: [
              ...state.items,
              {
                key,
                productId: catalogProduct.id,
                slug: catalogProduct.slug,
                name: catalogProduct.name,
                price: catalogProduct.price,
                currency: payload.currency,
                image: catalogProduct.image,
                color: payload.color,
                size: payload.size,
                quantity: quantityToAdd,
              },
            ],
          };
        });

        return true;
      },

      removeItem: (key: string) => {
        set((state) => ({
          lastError: null,
          items: state.items.filter((item) => item.key !== key),
        }));
      },

      updateQuantity: (key: string, quantity: number) => {
        const clamped = Math.max(1, Math.floor(quantity));
        set((state) => ({
          lastError: null,
          items: state.items.map((item) =>
            item.key === key ? { ...item, quantity: clamped } : item,
          ),
        }));
      },

      increaseQuantity: (key: string) => {
        set((state) => ({
          lastError: null,
          items: state.items.map((item) =>
            item.key === key
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        }));
      },

      decreaseQuantity: (key: string) => {
        set((state) => ({
          lastError: null,
          items: state.items.map((item) =>
            item.key === key
              ? { ...item, quantity: Math.max(1, item.quantity - 1) }
              : item,
          ),
        }));
      },

      clearCart: () => set({ items: [], lastError: null }),
      clearError: () => set({ lastError: null }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      setHasHydrated: (hydrated: boolean) => set({ hasHydrated: hydrated }),
    }),
    {
      name: "shopora-cart-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);

export const selectCartCount = (state: CartStoreState): number =>
  state.hasHydrated
    ? state.items.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

export const selectCartSubtotal = (state: CartStoreState): number =>
  state.hasHydrated
    ? state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    : 0;

export const selectEstimatedShipping = (state: CartStoreState): number =>
  state.hasHydrated
    ? calculateEstimatedShipping(selectCartSubtotal(state))
    : 0;

export const selectCartTotal = (state: CartStoreState): number =>
  state.hasHydrated
    ? selectCartSubtotal(state) + selectEstimatedShipping(state)
    : 0;
