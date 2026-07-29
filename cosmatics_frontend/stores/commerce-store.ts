"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { DeliveryLocation } from "@/data/commerce-config";

export type CartLine = {
  lineId: string;
  productId: string;
  slug: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  compareAtPrice?: number;
  quantity: number;
  variantId?: string;
  variantName?: string;
  variantValue?: string;
  size?: string;
  stock: number;
};

type NewCartLine = Omit<CartLine, "lineId">;
type CommerceState = {
  cart: CartLine[];
  couponCode: string | null;
  deliveryLocation: DeliveryLocation;
  hydrated: boolean;
  addItem: (item: NewCartLine) => void;
  removeLine: (lineId: string) => void;
  increaseQuantity: (lineId: string) => void;
  decreaseQuantity: (lineId: string) => void;
  setQuantity: (lineId: string, quantity: number) => void;
  clearCart: () => void;
  setCouponCode: (code: string | null) => void;
  setDeliveryLocation: (location: DeliveryLocation) => void;
  hasItem: (productId: string, variantId?: string) => boolean;
  getLineQuantity: (productId: string, variantId?: string) => number;
  setHydrated: (hydrated: boolean) => void;
};

export const makeLineId = (productId: string, variantId?: string) =>
  `${productId}:${variantId ?? "default"}`;

export const useCommerceStore = create<CommerceState>()(
  persist(
    (set, get) => ({
      cart: [],
      couponCode: null,
      deliveryLocation: "insideDhaka",
      hydrated: false,
      addItem: (item) =>
        set((state) => {
          const lineId = makeLineId(item.productId, item.variantId);
          const existing = state.cart.find((line) => line.lineId === lineId);
          if (!existing) return { cart: [...state.cart, { ...item, quantity: Math.min(Math.max(1, item.quantity), item.stock), lineId }] };
          return {
            cart: state.cart.map((line) =>
              line.lineId === lineId
                ? { ...line, ...item, quantity: Math.min(line.quantity + item.quantity, item.stock) }
                : line,
            ),
          };
        }),
      removeLine: (lineId) => set((state) => ({ cart: state.cart.filter((line) => line.lineId !== lineId) })),
      increaseQuantity: (lineId) =>
        set((state) => ({ cart: state.cart.map((line) => line.lineId === lineId ? { ...line, quantity: Math.min(line.quantity + 1, line.stock) } : line) })),
      decreaseQuantity: (lineId) =>
        set((state) => ({ cart: state.cart.map((line) => line.lineId === lineId ? { ...line, quantity: Math.max(1, line.quantity - 1) } : line) })),
      setQuantity: (lineId, quantity) =>
        set((state) => ({ cart: state.cart.map((line) => line.lineId === lineId ? { ...line, quantity: Math.min(Math.max(1, Math.floor(quantity) || 1), line.stock) } : line) })),
      clearCart: () => set({ cart: [], couponCode: null }),
      setCouponCode: (couponCode) => set({ couponCode }),
      setDeliveryLocation: (deliveryLocation) => set({ deliveryLocation }),
      hasItem: (productId, variantId) => get().cart.some((line) => line.lineId === makeLineId(productId, variantId)),
      getLineQuantity: (productId, variantId) => get().cart.find((line) => line.lineId === makeLineId(productId, variantId))?.quantity ?? 0,
      setHydrated: (hydrated) => set({ hydrated }),
    }),
    {
      name: "tasnuhaa-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: ({ cart, couponCode, deliveryLocation }) => ({ cart, couponCode, deliveryLocation }),
      merge: (persisted, current) => {
        const saved = persisted as Partial<CommerceState>;
        return {
          ...current,
          cart: Array.isArray(saved.cart)
            ? saved.cart.filter((line) => line && typeof line.productId === "string" && typeof line.slug === "string" && line.quantity > 0 && line.stock > 0)
            : [],
          couponCode: typeof saved.couponCode === "string" ? saved.couponCode : null,
          deliveryLocation: saved.deliveryLocation === "outsideDhaka" ? "outsideDhaka" : "insideDhaka",
        };
      },
      onRehydrateStorage: () => (state) => state?.setHydrated(true),
    },
  ),
);

export const useCartCount = () => useCommerceStore((state) => state.cart.reduce((total, line) => total + line.quantity, 0));
