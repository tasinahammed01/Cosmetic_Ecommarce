"use client";

import { useRef, useState } from "react";
import { Heart, Trash2 } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { formatCurrency } from "@/lib/currency";
import { getLineTotal } from "@/lib/cart";
import type { CartLine } from "@/stores/commerce-store";
import { useCommerceStore } from "@/stores/commerce-store";
import { useWishlistStore } from "@/stores/wishlist-store";
import { CartQuantitySelector } from "./cart-quantity-selector";
import { CartItemImage } from "./cart-item-image";
import { CartItemDetails } from "./cart-item-details";

export function CartItem({ line, announce }: { line: CartLine; announce: (message: string) => void }) {
  const root = useRef<HTMLElement>(null);
  const [removing, setRemoving] = useState(false);
  const removeLine = useCommerceStore((state) => state.removeLine);
  const increase = useCommerceStore((state) => state.increaseQuantity);
  const decrease = useCommerceStore((state) => state.decreaseQuantity);
  const setQuantity = useCommerceStore((state) => state.setQuantity);
  const addWishlist = useWishlistStore((state) => state.addProduct);
  const remove = (message: string) => {
    if (removing) return;
    setRemoving(true);
    const finish = () => { removeLine(line.lineId); announce(message); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !root.current) return finish();
    gsap.to(root.current, { height: 0, opacity: 0, x: 18, paddingTop: 0, paddingBottom: 0, duration: .28, ease: "power2.inOut", onComplete: finish });
  };
  return <article ref={root} className="grid min-w-0 grid-cols-[96px_minmax(0,1fr)] gap-4 border-b hairline py-6 sm:grid-cols-[132px_minmax(0,1fr)_auto] sm:gap-6">
    <CartItemImage slug={line.slug} src={line.image} name={line.name} />
    <div className="col-start-2 row-start-1 min-w-0"><CartItemDetails line={line} />
      <div className="mt-3 flex flex-wrap items-baseline gap-2"><span className="text-sm font-bold">{formatCurrency(line.price)}</span>{line.compareAtPrice && line.compareAtPrice > line.price && <span className="text-xs text-muted line-through">{formatCurrency(line.compareAtPrice)}</span>}</div>
      <div className="mt-4"><CartQuantitySelector name={`${line.name}-${line.lineId}`} quantity={line.quantity} stock={line.stock} onDecrease={() => decrease(line.lineId)} onIncrease={() => increase(line.lineId)} onChange={(value) => setQuantity(line.lineId, value)} /></div>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs"><button onClick={() => remove(`${line.name} removed from your bag.`)} className="focus-ring flex min-h-11 items-center gap-1.5 text-muted underline underline-offset-4"><Trash2 className="size-3.5" />Remove</button><button onClick={() => { addWishlist(line.productId); remove(`${line.name} moved to your wishlist.`); }} className="focus-ring flex min-h-11 items-center gap-1.5 text-muted underline underline-offset-4"><Heart className="size-3.5" />Move to wishlist</button></div>
    </div>
    <p className="col-start-2 row-start-2 mt-3 justify-self-start text-sm font-bold sm:col-start-3 sm:row-start-1 sm:mt-0 sm:justify-self-end">{formatCurrency(getLineTotal(line))}</p>
  </article>;
}
