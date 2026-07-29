"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Heart, X } from "lucide-react";
import { navigation } from "@/data/navigation";
import { useWishlistHydrated } from "@/hooks/use-store-hydration";
import { useWishlistStore } from "@/stores/wishlist-store";
import { cn } from "@/lib/utils";

export function MobileNavigation({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const dialog = useRef<HTMLElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const wishlistCount = useWishlistStore((state) => state.productIds.length);
  const wishlistHydrated = useWishlistHydrated();
  useEffect(() => {
    if (!open) return;
    if (!dialog.current?.contains(document.activeElement)) {
      returnFocus.current = document.activeElement as HTMLElement;
    }
    const wasLocked = document.body.classList.contains("overflow-hidden");
    document.body.classList.add("overflow-hidden");
    requestAnimationFrame(() => closeButton.current?.focus());
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab" && dialog.current) {
        const focusable = [...dialog.current.querySelectorAll<HTMLElement>("a, button")].filter((element) => element.tabIndex !== -1);
        const first = focusable[0], last = focusable.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener("keydown", keydown);
    return () => {
      if (!wasLocked) document.body.classList.remove("overflow-hidden");
      window.removeEventListener("keydown", keydown);
      returnFocus.current?.focus();
    };
  }, [open, onClose]);
  return (
    <div className={cn("fixed inset-0 z-[70] lg:hidden", open ? "pointer-events-auto" : "pointer-events-none")} aria-hidden={!open}>
      <button aria-label="Close menu overlay" tabIndex={open ? 0 : -1} onClick={onClose} className={cn("absolute inset-0 bg-ink/35 transition-opacity duration-300 motion-reduce:transition-none", open ? "opacity-100" : "opacity-0")} />
      <aside ref={dialog} id="mobile-navigation-dialog" role="dialog" aria-modal="true" aria-label="Mobile navigation" inert={!open ? true : undefined} className={cn("absolute inset-y-0 left-0 flex w-[min(88vw,390px)] flex-col overflow-hidden bg-[#fbf8f4] px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.5rem,env(safe-area-inset-top))] shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none", open ? "translate-x-0" : "-translate-x-full")}>
        <div className="flex shrink-0 items-center justify-between border-b hairline pb-5">
          <span className="font-serif text-3xl font-semibold">Tasnuhaa</span>
          <button ref={closeButton} tabIndex={open ? 0 : -1} onClick={onClose} aria-label="Close menu" className="focus-ring grid size-11 place-items-center rounded-full hover:bg-ink/5"><X /></button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <nav aria-label="Mobile navigation" className="mt-4">
            {navigation.map((item, index) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return <Link key={item.label} href={item.href} onClick={onClose} tabIndex={open ? 0 : -1} aria-current={active ? "page" : undefined} className={cn("focus-ring flex min-h-13 items-center justify-between border-b hairline font-serif text-2xl", active && "text-accent")}><span><small className="mr-4 font-sans text-[.6rem] text-muted">0{index + 1}</small>{item.label}</span><ArrowUpRight className="size-4 text-muted" /></Link>;
            })}
          </nav>
          <div className="mt-6">
            <Link href="/wishlist" onClick={onClose} tabIndex={open ? 0 : -1} className="focus-ring flex min-h-12 items-center gap-2 rounded-full border hairline px-4 text-xs font-semibold"><Heart className="size-4" />Wishlist{wishlistHydrated && wishlistCount > 0 && ` (${wishlistCount})`}</Link>
          </div>
          <p className="mt-7 border-t hairline pt-5 text-xs leading-5 text-muted">Authentic beauty, thoughtfully selected and delivered across Bangladesh.</p>
        </div>
      </aside>
    </div>
  );
}
