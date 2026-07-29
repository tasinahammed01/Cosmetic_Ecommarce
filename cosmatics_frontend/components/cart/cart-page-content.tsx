"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { Container } from "@/components/ui/container";
import { CommerceToast } from "@/components/ui/commerce-toast";
import { gsap } from "@/lib/gsap";
import { getCouponDiscount, getDeliveryCharge, getGrandTotal, getItemCount, getProductSavings, getSubtotal } from "@/lib/cart";
import { useCartHydrated, useWishlistHydrated } from "@/hooks/use-store-hydration";
import { useCommerceStore } from "@/stores/commerce-store";
import { useWishlistStore } from "@/stores/wishlist-store";
import { CartItem } from "./cart-item";
import { CartCouponForm } from "./cart-coupon-form";
import { DeliveryEstimator } from "./delivery-estimator";
import { CartOrderSummary } from "./cart-order-summary";
import { ClearCartDialog } from "./clear-cart-dialog";
import { MobileCheckoutBar } from "./mobile-checkout-bar";
import { CartEmptyState } from "./cart-empty-state";
import { CartRecommendations } from "./cart-recommendations";

export function CartPageContent() {
  const root = useRef<HTMLDivElement>(null);
  const cart = useCommerceStore((state) => state.cart);
  const clearCart = useCommerceStore((state) => state.clearCart);
  const cartHydrated = useCartHydrated();
  const wishlistHydrated = useWishlistHydrated();
  const wishlistCount = useWishlistStore((state) => state.productIds.length);
  const location = useCommerceStore((state) => state.deliveryLocation);
  const setLocation = useCommerceStore((state) => state.setDeliveryLocation);
  const coupon = useCommerceStore((state) => state.couponCode);
  const setCoupon = useCommerceStore((state) => state.setCouponCode);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [message, setMessage] = useState("");
  const announce = (text: string) => { setMessage(text); window.setTimeout(() => setMessage(""), 2400); };
  const itemCount = getItemCount(cart), subtotal = getSubtotal(cart), savings = getProductSavings(cart);
  const couponDiscount = getCouponDiscount(coupon, subtotal), delivery = getDeliveryCharge(location, coupon);
  const grandTotal = getGrandTotal(subtotal, couponDiscount, delivery);
  useGSAP(() => {
    if (!cartHydrated) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-cart-intro]", { y: 12, autoAlpha: 0, duration: .45, ease: "power3.out" });
      gsap.from("[data-cart-list] > article", { y: 12, autoAlpha: 0, duration: .4, stagger: .06, ease: "power2.out" });
      gsap.from("[data-cart-summary]", { y: 12, autoAlpha: 0, duration: .45, delay: .12, ease: "power2.out" });
    });
    return () => media.revert();
  }, { scope: root, dependencies: [cartHydrated] });
  if (!cartHydrated || !wishlistHydrated) return <Container className="min-h-[60vh] py-14"><div className="h-12 w-72 animate-pulse bg-ink/5" /><div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(320px,.9fr)]"><div className="h-72 animate-pulse bg-ink/5" /><div className="h-80 animate-pulse bg-ink/5" /></div></Container>;
  return <div ref={root} className={cart.length ? "pb-24 lg:pb-0" : ""}><Container>
    <header data-cart-intro className="py-9 sm:py-14"><nav aria-label="Breadcrumb" className="text-xs text-muted"><Link className="focus-ring" href="/">Home</Link><span aria-hidden> / </span><span aria-current="page">Cart</span></nav><div className="mt-7 flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow text-accent">Your selection</p><h1 className="mt-3 font-serif text-5xl font-medium sm:text-7xl">Your beauty bag</h1><p className="mt-3 text-sm text-muted">{itemCount} {itemCount === 1 ? "item" : "items"}, ready for your ritual.</p></div><Link href="/shop" className="focus-ring inline-flex min-h-11 items-center text-xs underline underline-offset-4">Continue shopping</Link></div></header>
    {cart.length ? <div className="grid min-w-0 gap-10 pb-16 lg:grid-cols-[minmax(0,1.65fr)_minmax(320px,.85fr)] lg:gap-14"><section aria-label="Cart items" className="min-w-0"><div data-cart-list>{cart.map((line) => <CartItem key={line.lineId} line={line} announce={announce} />)}</div><button onClick={() => setDialogOpen(true)} className="focus-ring mt-5 min-h-11 text-xs text-muted underline underline-offset-4">Clear cart</button></section><aside data-cart-summary className="space-y-7 lg:sticky lg:top-36 lg:self-start"><CartCouponForm subtotal={subtotal} appliedCode={coupon} onApply={(code) => { setCoupon(code); announce(`${code} applied.`); }} onRemove={() => setCoupon(null)} /><DeliveryEstimator value={location} onChange={setLocation} /><div className="border-t hairline pt-7"><CartOrderSummary itemCount={itemCount} subtotal={subtotal} savings={savings} couponDiscount={couponDiscount} delivery={delivery} grandTotal={grandTotal} /></div></aside></div> : <CartEmptyState wishlistCount={wishlistCount} />}
  </Container>{cart.length > 0 && <><CartRecommendations lines={cart} /><MobileCheckoutBar total={grandTotal} /></>}<ClearCartDialog open={dialogOpen} onClose={() => setDialogOpen(false)} onConfirm={() => { clearCart(); setDialogOpen(false); announce("Your beauty bag has been cleared."); }} /><CommerceToast message={message} /></div>;
}
