"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, ChevronLeft, ChevronRight, Heart, Minus, Plus, ShieldCheck, Star, Truck, WalletCards } from "lucide-react";
import { useGSAP } from "@gsap/react";
import type { ProductDetail } from "@/types/product";
import { calculateDiscount, formatCurrency } from "@/lib/currency";
import { cn } from "@/lib/utils";
import { gsap } from "@/lib/gsap";
import { useCommerceStore } from "@/stores/commerce-store";
import { useWishlistStore } from "@/stores/wishlist-store";
import { useWishlistHydrated } from "@/hooks/use-store-hydration";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function ProductExperience({ product }: { product: ProductDetail }) {
  const root = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const imageTimeline = useRef<gsap.core.Timeline | null>(null);
  const touchStartX = useRef<number | null>(null);
  const router = useRouter();
  const [activeImage, setActiveImage] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState<string>();
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [actionsPassed, setActionsPassed] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const addItem = useCommerceStore((state) => state.addItem);
  const wishlistHydrated = useWishlistHydrated();
  const liked = useWishlistStore((state) => state.productIds.includes(product.id));
  const toggleWishlist = useWishlistStore((state) => state.toggleProduct);

  const selectedVariant = product.variants?.find((variant) => variant.id === selectedVariantId);
  const currentPrice = selectedVariant?.price ?? product.price;
  const currentPreviousPrice = selectedVariant?.previousPrice ?? product.previousPrice;
  const currentStock = selectedVariant ? selectedVariant.stock : product.stock;
  const discount = calculateDiscount(currentPrice, currentPreviousPrice);
  const requiresVariant = Boolean(product.variants?.length);
  const canPurchase = product.inStock && currentStock > 0 && (!requiresVariant || Boolean(selectedVariant));

  const galleryImages = useMemo(() => {
    if (!selectedVariant?.image) return product.images;
    const variantImage = product.images.findIndex((image) => image.src === selectedVariant.image);
    return variantImage >= 0 ? product.images : [{ src: selectedVariant.image, alt: `${product.name} in ${selectedVariant.value}`, contain: true }, ...product.images];
  }, [product.images, product.name, selectedVariant]);

  useEffect(() => {
    const actions = actionsRef.current;
    const footer = document.querySelector("footer");
    if (!actions) return;
    const actionsObserver = new IntersectionObserver(([entry]) => {
      setActionsPassed(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    }, { threshold: 0.2 });
    const footerObserver = footer ? new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting), { threshold: 0 }) : null;
    actionsObserver.observe(actions);
    if (footer && footerObserver) footerObserver.observe(footer);
    return () => { actionsObserver.disconnect(); footerObserver?.disconnect(); };
  }, []);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-product-breadcrumb]", { y: 8, autoAlpha: 0, duration: 0.35, ease: "power2.out" });
      gsap.from("[data-product-gallery]", { clipPath: "inset(0 0 12% 0 round 2rem)", autoAlpha: 0, scale: 0.985, duration: 0.75, ease: "power3.out" });
      gsap.from("[data-product-info] > *", { y: 14, autoAlpha: 0, duration: 0.45, stagger: 0.055, delay: 0.12, ease: "power3.out" });
    });
    return () => media.revert();
  }, { scope: root });

  const changeImage = (index: number) => {
    const normalized = (index + galleryImages.length) % galleryImages.length;
    imageTimeline.current?.kill();
    const target = root.current?.querySelector("[data-active-product-image]");
    imageTimeline.current = gsap.timeline()
      .to(target ?? {}, { autoAlpha: 0, scale: 0.985, duration: 0.14, ease: "power2.in" })
      .add(() => setActiveImage(normalized))
      .fromTo(target ?? {}, { autoAlpha: 0, scale: 1.015 }, { autoAlpha: 1, scale: 1, duration: 0.24, ease: "power2.out" });
  };

  const selectVariant = (variantId: string) => {
    const variant = product.variants?.find((item) => item.id === variantId);
    setSelectedVariantId(variantId);
    setQuantity(1);
    setMessage("");
    if (variant?.image) {
      const imageIndex = product.images.findIndex((image) => image.src === variant.image);
      changeImage(imageIndex >= 0 ? imageIndex : 0);
    }
  };

  const addToCart = (buyNow = false) => {
    if (requiresVariant && !selectedVariant) {
      setMessage("Please choose a shade before adding this product.");
      return;
    }
    if (!canPurchase) {
      setMessage("This selection is currently unavailable.");
      return;
    }
    const image = selectedVariant?.image ?? galleryImages[activeImage]?.src ?? product.image;
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      image,
      price: currentPrice,
      compareAtPrice: currentPreviousPrice,
      quantity,
      variantId: selectedVariant?.id,
      variantName: selectedVariant?.name,
      variantValue: selectedVariant?.value,
      size: product.detail,
      stock: currentStock,
    });
    setMessage(`${quantity} × ${product.name}${selectedVariant ? ` in ${selectedVariant.value}` : ""} added to your bag.`);
    if (buyNow) router.push("/cart");
  };

  return (
    <div ref={root} className="pb-24 lg:pb-0">
      <Container>
        <nav data-product-breadcrumb aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 overflow-hidden py-5 text-[.7rem] text-muted sm:py-7">
          <Link href="/" className="focus-ring shrink-0 hover:text-ink">Home</Link><span aria-hidden>/</span>
          <Link href="/shop" className="focus-ring shrink-0 hover:text-ink">Shop</Link><span aria-hidden>/</span>
          <Link href={`/shop?category=${product.category}`} className="focus-ring shrink-0 capitalize hover:text-ink">{product.category.replace("-", " ")}</Link><span aria-hidden>/</span>
          <span className="truncate text-ink" aria-current="page">{product.name}</span>
        </nav>

        <div className="grid gap-10 pb-20 md:grid-cols-[minmax(0,1.08fr)_minmax(320px,.92fr)] md:gap-8 lg:gap-14 lg:pb-28">
          <section data-product-gallery aria-label="Product gallery" className="min-w-0">
            <div className="grid gap-3 sm:grid-cols-[76px_minmax(0,1fr)]">
              {galleryImages.length > 1 && (
                <div className="no-scrollbar order-2 flex gap-2 overflow-x-auto sm:order-1 sm:flex-col sm:overflow-visible">
                  {galleryImages.map((image, index) => (
                    <button key={`${image.src}-${index}`} onClick={() => changeImage(index)} aria-label={`View image ${index + 1}`} aria-current={activeImage === index ? "true" : undefined} className={cn("focus-ring relative aspect-square w-16 shrink-0 overflow-hidden rounded-xl border bg-surface-soft transition sm:w-full", activeImage === index ? "border-accent" : "hairline hover:border-ink/30")}>
                      <Image src={image.src} alt="" fill sizes="76px" className={image.contain ? "object-contain p-2" : "object-cover"} />
                    </button>
                  ))}
                </div>
              )}
              <div
                className="relative order-1 aspect-[.9] min-w-0 touch-pan-y overflow-hidden rounded-[1.7rem] bg-[#f1ebe5] sm:order-2 sm:aspect-[.92] lg:rounded-[2rem]"
                onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null; }}
                onTouchEnd={(event) => {
                  if (touchStartX.current === null || galleryImages.length < 2) return;
                  const distance = event.changedTouches[0]?.clientX - touchStartX.current;
                  if (Math.abs(distance) > 45) changeImage(activeImage + (distance < 0 ? 1 : -1));
                  touchStartX.current = null;
                }}
              >
                <Image data-active-product-image src={galleryImages[activeImage]?.src ?? product.image} alt={galleryImages[activeImage]?.alt ?? product.imageAlt} fill priority sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1279px) 52vw, 700px" className={galleryImages[activeImage]?.contain ? "object-contain p-8 sm:p-12" : "object-cover"} />
                {product.badge && <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-2 text-[.6rem] font-bold uppercase tracking-[.1em] shadow-sm">{product.badge}</span>}
                <button onClick={() => toggleWishlist(product.id)} aria-label={liked ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`} aria-pressed={wishlistHydrated ? liked : false} className="focus-ring absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white/90 shadow-sm">
                  <Heart className={cn("size-[18px] transition-[fill,color,transform]", wishlistHydrated && liked && "scale-110 fill-accent text-accent")} />
                </button>
                {galleryImages.length > 1 && <>
                  <button onClick={() => changeImage(activeImage - 1)} aria-label="Previous product image" className="focus-ring absolute bottom-4 left-4 grid size-11 place-items-center rounded-full bg-white/90"><ChevronLeft className="size-5" /></button>
                  <button onClick={() => changeImage(activeImage + 1)} aria-label="Next product image" className="focus-ring absolute bottom-4 right-4 grid size-11 place-items-center rounded-full bg-white/90"><ChevronRight className="size-5" /></button>
                </>}
                <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/90 px-3 py-1.5 text-[.65rem] font-bold">{activeImage + 1} / {galleryImages.length}</span>
              </div>
            </div>
          </section>

          <section data-product-info aria-labelledby="product-title" className="min-w-0 md:sticky md:top-36 md:self-start">
            <p className="eyebrow text-accent">{product.brand}</p>
            <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
              <h1 id="product-title" className="max-w-xl break-words font-serif text-[clamp(2.8rem,5vw,5.2rem)] font-medium leading-[.87] tracking-[-.045em]">{product.name}</h1>
              {product.isNew && <span className="rounded-full border hairline px-3 py-1.5 text-[.6rem] font-bold uppercase tracking-[.1em]">New</span>}
            </div>
            <a href="#reviews" className="focus-ring mt-5 inline-flex min-h-11 items-center gap-2 text-xs text-muted">
              <span className="flex" aria-label={`${product.rating} out of 5 stars`}>{Array.from({ length: 5 }, (_, index) => <Star key={index} className={cn("size-3.5", index < Math.round(product.rating) ? "fill-champagne text-champagne" : "text-ink/20")} />)}</span>
              <span>{product.rating} · {product.reviews} reviews</span>
            </a>
            <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">{product.shortDescription}</p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="text-2xl font-bold">{formatCurrency(currentPrice)}</span>
              {currentPreviousPrice && currentPreviousPrice > currentPrice && <span className="text-sm text-muted line-through">{formatCurrency(currentPreviousPrice)}</span>}
              {discount && <span className="rounded-full bg-surface-rose px-3 py-1.5 text-[.65rem] font-bold text-accent-dark">Save {discount}%</span>}
            </div>
            <p className="mt-2 text-[.68rem] text-muted">VAT included where applicable. Delivery calculated at checkout.</p>

            {product.variants?.length ? (
              <fieldset className="mt-8">
                <legend className="flex w-full justify-between text-xs font-bold uppercase tracking-[.1em]"><span>Choose {product.variants[0].name}</span><span className="normal-case tracking-normal text-muted">{selectedVariant?.value ?? "Select one"}</span></legend>
                <div className="mt-4 flex flex-wrap gap-3">
                  {product.variants.map((variant) => {
                    const selected = selectedVariantId === variant.id;
                    const soldOut = variant.stock < 1;
                    return <button key={variant.id} type="button" onClick={() => !soldOut && selectVariant(variant.id)} disabled={soldOut} aria-pressed={selected} aria-label={`${variant.value}${soldOut ? ", sold out" : ""}`} className={cn("focus-ring flex min-h-12 items-center gap-2 rounded-full border px-3 pr-4 text-xs font-semibold transition", selected ? "border-ink bg-white" : "hairline", soldOut && "cursor-not-allowed opacity-45")}>
                      {variant.color && <span className="relative grid size-7 place-items-center rounded-full border border-ink/20" style={{ backgroundColor: variant.color }}>{selected && <Check className="size-3.5 text-white drop-shadow" />}</span>}
                      {variant.value}{soldOut && <span className="text-[.58rem] uppercase text-muted">Sold out</span>}
                    </button>;
                  })}
                </div>
              </fieldset>
            ) : product.detail && <p className="mt-8 text-xs"><span className="font-bold uppercase tracking-[.1em]">Size</span><span className="ml-4 text-muted">{product.detail}</span></p>}

            <div className="mt-7 flex items-center justify-between border-y hairline py-4">
              <span className="text-xs font-bold uppercase tracking-[.1em]">Availability</span>
              <span className={cn("text-xs font-semibold", currentStock > 0 && (!requiresVariant || selectedVariant) ? "text-[#3e714f]" : "text-muted")}>
                {requiresVariant && !selectedVariant ? "Select a shade" : currentStock > 0 ? `${currentStock} in stock` : "Out of stock"}
              </span>
            </div>

            <div ref={actionsRef} className="mt-7">
              <div className="flex flex-wrap gap-3">
                <div className="flex h-12 items-center rounded-full border hairline" aria-label="Quantity selector">
                  <button onClick={() => setQuantity((value) => Math.max(1, value - 1))} disabled={quantity <= 1} aria-label="Decrease quantity" className="focus-ring grid size-11 place-items-center disabled:opacity-30"><Minus className="size-4" /></button>
                  <output aria-live="polite" className="w-8 text-center text-sm font-bold">{quantity}</output>
                  <button onClick={() => setQuantity((value) => Math.min(currentStock, value + 1))} disabled={!canPurchase || quantity >= currentStock} aria-label="Increase quantity" className="focus-ring grid size-11 place-items-center disabled:opacity-30"><Plus className="size-4" /></button>
                </div>
                <Button onClick={() => addToCart()} disabled={!product.inStock} className="h-12 flex-1 px-5 disabled:cursor-not-allowed disabled:opacity-45">{product.inStock ? "Add to cart" : "Out of stock"}</Button>
                <button onClick={() => toggleWishlist(product.id)} aria-label={liked ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`} aria-pressed={wishlistHydrated ? liked : false} className="focus-ring grid size-12 place-items-center rounded-full border hairline"><Heart className={cn("size-[18px] transition-[fill,color,transform]", wishlistHydrated && liked && "scale-110 fill-accent text-accent")} /></button>
              </div>
              <Button onClick={() => addToCart(true)} disabled={!product.inStock} variant="outline" className="mt-3 h-12 w-full disabled:opacity-45">Buy now</Button>
              <p role="status" aria-live="polite" className={cn("mt-3 min-h-5 text-xs", message.startsWith("Please") || message.includes("unavailable") ? "text-accent-dark" : "text-[#3e714f]")}>{message}</p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-t hairline pt-6 text-[.7rem] text-muted">
              <span className="flex items-center gap-2"><ShieldCheck className="size-4 text-accent" />100% authentic promise</span>
              <span className="flex items-center gap-2"><Truck className="size-4 text-accent" />Nationwide delivery</span>
              <span className="flex items-center gap-2"><WalletCards className="size-4 text-accent" />COD and secure payment</span>
              <Link href="/contact" className="focus-ring underline underline-offset-4">Need product support?</Link>
            </div>
          </section>
        </div>
      </Container>

      <div className={cn("fixed inset-x-0 bottom-0 z-40 border-t hairline bg-background/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_30px_rgba(33,26,24,.08)] backdrop-blur-md transition lg:hidden", actionsPassed && !footerVisible ? "translate-y-0" : "translate-y-full")} aria-hidden={!actionsPassed || footerVisible}>
        <div className="mx-auto flex max-w-lg items-center gap-4">
          <div className="min-w-0 flex-1"><p className="text-sm font-bold">{formatCurrency(currentPrice)}</p><p className="truncate text-[.62rem] text-muted">{selectedVariant?.value ?? (requiresVariant ? "Choose a shade above" : product.detail)}</p></div>
          <Button onClick={() => addToCart()} disabled={!product.inStock} className="min-w-36 disabled:opacity-45">Add to cart</Button>
        </div>
      </div>
    </div>
  );
}
