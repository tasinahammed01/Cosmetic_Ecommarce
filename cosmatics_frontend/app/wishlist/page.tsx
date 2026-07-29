import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WishlistPageContent } from "@/components/wishlist/wishlist-page-content";

export const metadata: Metadata = { title: "Your Wishlist | Tasnuhaa", description: "Return to the beauty products saved in your Tasnuhaa wishlist." };
export default function WishlistPage() {
  return <><Header /><main><WishlistPageContent /></main><Footer /></>;
}
