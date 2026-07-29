"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { shopProducts } from "@/data/shop-products";

const validIds = new Set(shopProducts.map(({ id }) => id));

type WishlistState = {
  productIds: string[];
  hydrated: boolean;
  toggleProduct: (productId: string) => void;
  addProduct: (productId: string) => void;
  removeProduct: (productId: string) => void;
  hasProduct: (productId: string) => boolean;
  clearWishlist: () => void;
  setHydrated: (hydrated: boolean) => void;
};

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      productIds: [],
      hydrated: false,
      toggleProduct: (productId) => validIds.has(productId) && set((state) => ({
        productIds: state.productIds.includes(productId)
          ? state.productIds.filter((id) => id !== productId)
          : [...state.productIds, productId],
      })),
      addProduct: (productId) => validIds.has(productId) && set((state) => ({
        productIds: state.productIds.includes(productId) ? state.productIds : [...state.productIds, productId],
      })),
      removeProduct: (productId) => set((state) => ({ productIds: state.productIds.filter((id) => id !== productId) })),
      hasProduct: (productId) => get().productIds.includes(productId),
      clearWishlist: () => set({ productIds: [] }),
      setHydrated: (hydrated) => set({ hydrated }),
    }),
    {
      name: "tasnuhaa-wishlist",
      storage: createJSONStorage(() => localStorage),
      partialize: ({ productIds }) => ({ productIds }),
      merge: (persisted, current) => {
        const saved = persisted as Partial<WishlistState>;
        return { ...current, productIds: Array.isArray(saved.productIds) ? [...new Set(saved.productIds.filter((id) => typeof id === "string" && validIds.has(id)))] : [] };
      },
      onRehydrateStorage: () => (state) => state?.setHydrated(true),
    },
  ),
);
