"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { ProductCard } from "@/components/product/product-card";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { shopProducts } from "@/data/shop-products";
import { useWishlistHydrated } from "@/hooks/use-store-hydration";
import { useWishlistStore } from "@/stores/wishlist-store";

export function WishlistPageContent() {
  const hydrated = useWishlistHydrated();
  const ids = useWishlistStore((state) => state.productIds);
  const clearWishlist = useWishlistStore((state) => state.clearWishlist);
  const [confirming, setConfirming] = useState(false);
  const products = shopProducts.filter(({ id }) => ids.includes(id));
  if (!hydrated) return <Container className="min-h-[55vh] py-14"><div className="h-10 w-64 animate-pulse bg-ink/5" /><div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">{Array.from({ length: 4 }, (_, index) => <div key={index} className="aspect-[.84] animate-pulse rounded-[1.5rem] bg-ink/5" />)}</div></Container>;
  return (
    <Container className="py-10 sm:py-16">
      <nav aria-label="Breadcrumb" className="text-xs text-muted"><Link className="focus-ring" href="/">Home</Link><span aria-hidden> / </span><span aria-current="page">Wishlist</span></nav>
      <header className="mt-8 flex flex-wrap items-end justify-between gap-6 border-b hairline pb-10">
        <div><p className="eyebrow text-accent">Saved for later</p><h1 className="mt-3 font-serif text-5xl font-medium sm:text-7xl">Your wishlist</h1><p className="mt-4 text-sm text-muted">{products.length} saved {products.length === 1 ? "product" : "products"}</p></div>
        {products.length > 0 && <div className="flex items-center gap-3">{confirming ? <><span className="text-xs text-muted">Clear every saved product?</span><Button variant="outline" onClick={() => setConfirming(false)}>Cancel</Button><Button onClick={() => { clearWishlist(); setConfirming(false); }}>Clear</Button></> : <Button variant="outline" onClick={() => setConfirming(true)}>Clear wishlist</Button>}</div>}
      </header>
      {products.length ? <div className="mt-10 grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <section className="grid min-h-[48vh] place-items-center py-16 text-center"><div><Heart className="mx-auto size-10 text-accent" /><h2 className="mt-6 font-serif text-4xl font-medium sm:text-5xl">Your beauty wishlist is waiting</h2><p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted">Save the products you love and return whenever you’re ready.</p><ButtonLink href="/shop" className="mt-8">Continue shopping</ButtonLink></div></section>}
    </Container>
  );
}
