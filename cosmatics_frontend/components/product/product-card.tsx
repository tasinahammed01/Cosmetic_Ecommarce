"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Heart, Plus, Star } from "lucide-react";
import type { Product } from "@/types/product";
import { ProductPrice } from "./product-price";
import { cn } from "@/lib/utils";
import { getCanonicalProduct, getProductBySlug, getProductSlug } from "@/lib/products";
import { useCommerceStore } from "@/stores/commerce-store";
import { useWishlistStore } from "@/stores/wishlist-store";
import { useWishlistHydrated } from "@/hooks/use-store-hydration";

export function ProductCard({ product, compact = false, featuredMobile = false }: { product: Product; compact?: boolean; featuredMobile?: boolean }) {
  const [added, setAdded] = useState(false);
  const slug = getProductSlug(product);
  const canonical = getCanonicalProduct(product);
  const productId = canonical?.id ?? product.id;
  const productHref = slug ? `/product/${slug}` : "/shop";
  const hydrated = useWishlistHydrated();
  const liked = useWishlistStore((state) => state.productIds.includes(productId));
  const toggleWishlist = useWishlistStore((state) => state.toggleProduct);
  const addItem = useCommerceStore((state) => state.addItem);
  const unavailable = "inStock" in product && product.inStock === false;
  const quickAdd = () => {
    if (!slug || unavailable) return;
    addItem({ productId, slug, name: product.name, brand: product.brand, image: product.image, price: product.price, compareAtPrice: product.previousPrice, quantity: 1, size: product.detail, stock: getProductBySlug(slug)?.stock ?? 8 });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };
  return (
    <article className="group min-w-0" data-stagger>
      <div className={cn("relative overflow-hidden rounded-[1.5rem] bg-[#f1ebe5]", compact ? "aspect-[4/5]" : "aspect-[.84]", featuredMobile && "max-sm:aspect-[.92] max-sm:rounded-[1.35rem]")}>
        <Link href={productHref} aria-label={`View ${product.name}`} className="focus-ring absolute inset-0 z-10">
          <Image src={product.image} alt={product.imageAlt} fill sizes={featuredMobile ? "(max-width: 639px) 82vw, (max-width: 1024px) 32vw, 23vw" : "(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 23vw"} className={cn("object-contain p-5 transition duration-700 ease-out group-hover:scale-[1.045] sm:p-8", featuredMobile && "max-sm:p-4 max-sm:pb-14")} />
          {product.secondaryImage && <Image src={product.secondaryImage} alt={product.secondaryImageAlt ?? ""} fill sizes="(max-width: 640px) 48vw, 23vw" className={cn("object-cover opacity-0 transition duration-700 group-hover:opacity-100", featuredMobile && "max-sm:hidden")} />}
        </Link>
        {product.badge && <span className="absolute left-3 top-3 z-20 rounded-full bg-white px-3 py-1.5 text-[.58rem] font-bold uppercase tracking-[.1em] shadow-sm">{product.badge}</span>}
        <button onClick={() => toggleWishlist(productId)} aria-label={liked ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`} aria-pressed={hydrated ? liked : false} className="focus-ring absolute right-3 top-3 z-20 grid size-11 place-items-center rounded-full bg-white/85 shadow-sm backdrop-blur-sm transition hover:scale-105 active:scale-95"><Heart className={cn("size-4 transition-[fill,color,transform]", hydrated && liked && "scale-110 fill-accent text-accent")} /></button>
        <button onClick={quickAdd} disabled={!slug || unavailable} className={cn("focus-ring absolute bottom-3 left-3 right-3 z-20 flex min-h-11 translate-y-2 items-center justify-center gap-2 rounded-full bg-[#2f2321] px-4 text-[.65rem] font-bold uppercase tracking-[.1em] text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 focus:translate-y-0 focus:opacity-100 disabled:cursor-not-allowed disabled:opacity-40 max-sm:translate-y-0 max-sm:opacity-100", featuredMobile && "max-sm:left-auto max-sm:w-auto max-sm:min-w-32 max-sm:px-5 max-sm:normal-case max-sm:tracking-[.04em] max-sm:active:scale-[.97]")}>
          {unavailable ? "Out of stock" : added ? <><Check className="size-4" /> Added</> : <><Plus className="size-4" /> Quick add</>}
        </button>
      </div>
      <div className={cn("px-1 pt-4", featuredMobile && "max-sm:px-1.5 max-sm:pt-5")}>
        <div className="flex items-center justify-between gap-2"><p className={cn("truncate text-[.62rem] font-bold uppercase tracking-[.14em] text-muted", featuredMobile && "max-sm:text-[.68rem]")}>{product.brand}</p><div className={cn("flex shrink-0 items-center gap-1 text-[.65rem] text-muted", featuredMobile && "max-sm:text-xs")}><Star className="size-3 fill-champagne text-champagne" />{product.rating}<span className="hidden sm:inline">({product.reviews})</span></div></div>
        <h3 className={cn("mt-2 line-clamp-2 min-h-10 text-[.82rem] font-semibold leading-5 sm:text-sm", featuredMobile && "max-sm:min-h-11 max-sm:text-[.92rem] max-sm:leading-[1.4]")}><Link className="focus-ring" href={productHref}>{product.name}</Link></h3>
        <div className={cn("mt-2 flex flex-col justify-between gap-1 sm:flex-row sm:items-center", featuredMobile && "max-sm:flex-row max-sm:items-center max-sm:gap-3")}><ProductPrice price={product.price} previousPrice={product.previousPrice} />{product.detail && <span className={cn("text-[.62rem] text-muted", featuredMobile && "max-sm:text-[.68rem]")}>{product.detail}</span>}</div>
      </div>
    </article>
  );
}
