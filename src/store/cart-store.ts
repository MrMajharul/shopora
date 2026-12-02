"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { AddToCartPayload, CartStoreState } from "@/types";

function buildCartItemKey(
  productId: string,
  colorName: string,
  size: string,
): string {
  return `${productId}::${colorName.toLowerCase()}::${size}`;
}

export const useCartStore = create<CartStoreState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      hasHydrated: false,

      addItem: (payload: AddToCartPayload) => {
        const quantityToAdd = Math.max(1, payload.quantity ?? 1);
        const key = buildCartItemKey(
          payload.productId,
          payload.color.name,
          payload.size,
        );

        set((state) => {
          const existing = state.items.find((item) => item.key === key);
          if (existing) {
            return {
              isOpen: true,
              items: state.items.map((item) =>
                item.key === key
                  ? { ...item, quantity: item.quantity + quantityToAdd }
                  : item,
              ),
            };
          }

          return {
            isOpen: true,
            items: [
              ...state.items,
              {
                key,
                productId: payload.productId,
                slug: payload.slug,
                name: payload.name,
                price: payload.price,
                currency: payload.currency,
                image: payload.image,
                color: payload.color,
                size: payload.size,
                quantity: quantityToAdd,
              },
            ],
          };
        });
      },

      removeItem: (key: string) => {
        set((state) => ({
          items: state.items.filter((item) => item.key !== key),
        }));
      },

      updateQuantity: (key: string, quantity: number) => {
        if (quantity <= 0) {
          set((state) => ({
            items: state.items.filter((item) => item.key !== key),
          }));
          return;
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.key === key ? { ...item, quantity } : item,
          ),
        }));
      },

      clearCart: () => set({ items: [] }),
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
