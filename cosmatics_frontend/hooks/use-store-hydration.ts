"use client";

import { useCommerceStore } from "@/stores/commerce-store";
import { useWishlistStore } from "@/stores/wishlist-store";

export const useCartHydrated = () => useCommerceStore((state) => state.hydrated);
export const useWishlistHydrated = () => useWishlistStore((state) => state.hydrated);
