"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem, Product, ProductVariant } from "@/types/product";

type CartState = {
  items: CartItem[];
  addItem: (product: Product, variant: ProductVariant, quantity?: number) => void;
  removeItem: (variantId: string) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      addItem: (product, variant, quantity = 1) =>
        set((state) => {
          const existing = state.items.find(
            (it) => it.variantId === variant.id,
          );
          if (existing) {
            return {
              items: state.items.map((it) =>
                it.variantId === variant.id
                  ? { ...it, quantity: it.quantity + quantity }
                  : it,
              ),
            };
          }
          const line: CartItem = {
            productId: product.id,
            variantId: variant.id,
            quantity,
            title: product.title,
            variantLabel: variant.label,
            unitPriceRSD: variant.priceRSD,
            image: product.images[0]?.src,
          };
          return { items: [...state.items, line] };
        }),

      removeItem: (variantId) =>
        set((state) => ({
          items: state.items.filter((it) => it.variantId !== variantId),
        })),

      updateQuantity: (variantId, quantity) =>
        set((state) => ({
          items: state.items
            .map((it) =>
              it.variantId === variantId ? { ...it, quantity } : it,
            )
            .filter((it) => it.quantity > 0),
        })),

      clear: () => set({ items: [] }),
    }),
    {
      name: "tattoo-brand-cart",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export function useCartItemCount(): number {
  return useCartStore((s) =>
    s.items.reduce((sum, it) => sum + it.quantity, 0),
  );
}

export function useCartSubtotalRSD(): number {
  return useCartStore((s) =>
    s.items.reduce((sum, it) => sum + it.unitPriceRSD * it.quantity, 0),
  );
}
