"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, UserRound } from "lucide-react";
import { AnnouncementBar } from "./announcement-bar";
import { DesktopNavigation } from "./desktop-navigation";
import { MobileNavigation } from "./mobile-navigation";
import { SearchDialog } from "./search-dialog";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";
import { useCartCount } from "@/stores/commerce-store";
import { useWishlistStore } from "@/stores/wishlist-store";
import { useCartHydrated, useWishlistHydrated } from "@/hooks/use-store-hydration";

function IconButton({ label, children, onClick, buttonRef, expanded, controls }: React.PropsWithChildren<{ label: string; onClick?: () => void; buttonRef?: React.Ref<HTMLButtonElement>; expanded?: boolean; controls?: string }>) {
  return <button ref={buttonRef} onClick={onClick} aria-label={label} aria-expanded={expanded} aria-controls={controls} className="focus-ring relative grid size-11 place-items-center rounded-full transition hover:bg-ink/5">{children}</button>;
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const desktopSearchTrigger = useRef<HTMLButtonElement>(null);
  const mobileSearchTrigger = useRef<HTMLButtonElement>(null);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLButtonElement | null>(null);
  const cartCount = useCartCount();
  const wishlistCount = useWishlistStore((state) => state.productIds.length);
  const cartHydrated = useCartHydrated();
  const wishlistHydrated = useWishlistHydrated();
  const openSearch = useCallback((trigger?: HTMLButtonElement | null) => {
    returnFocus.current = trigger ?? desktopSearchTrigger.current ?? mobileSearchTrigger.current;
    setSearchOpen(true);
  }, []);
  const closeSearch = useCallback(() => {
    setSearchOpen(false);
    requestAnimationFrame(() => returnFocus.current?.focus());
  }, []);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 32);
    update(); window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target?.matches("input, textarea, select, [contenteditable='true']");
      if (typing) return;
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openSearch();
      } else if (!event.ctrlKey && !event.metaKey && !event.altKey && event.key === "/") {
        event.preventDefault();
        openSearch();
      }
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [openSearch]);
  return (
    <>
      <header className="relative z-50">
        <AnnouncementBar />
        <div className={cn("bg-background/95 transition-shadow duration-300", scrolled && "fixed left-0 right-0 top-0 border-b hairline bg-background/90 shadow-sm backdrop-blur-md")}>
          <Container>
            <div className="relative grid h-[72px] grid-cols-3 items-center border-b hairline lg:h-[84px] lg:grid-cols-[1fr_auto_1fr]">
              <div className="absolute left-0 flex items-center lg:static lg:hidden"><IconButton buttonRef={menuTrigger} label="Open menu" onClick={() => setMenuOpen(true)} expanded={menuOpen} controls="mobile-navigation-dialog"><Menu className="size-5" /></IconButton></div>
              <div className="hidden items-center gap-2 lg:flex"><IconButton buttonRef={desktopSearchTrigger} label="Search products (Ctrl or Command K)" onClick={() => openSearch(desktopSearchTrigger.current)} expanded={searchOpen} controls="product-search-dialog"><Search className="size-5" /></IconButton><span className="text-xs text-muted">Search</span><kbd className="hidden text-[.58rem] text-muted xl:inline">Ctrl K</kbd></div>
              <Link href="/" className="focus-ring col-start-2 justify-self-center font-serif text-[1.8rem] font-semibold tracking-[-.04em] sm:text-[2.35rem]" aria-label="Tasnuhaa home">Tasnuhaa</Link>
              <div className="absolute right-0 z-10 flex justify-end sm:static lg:gap-1">
                <div className="lg:hidden"><IconButton buttonRef={mobileSearchTrigger} label="Search products" onClick={() => openSearch(mobileSearchTrigger.current)} expanded={searchOpen} controls="product-search-dialog"><Search className="size-5" /></IconButton></div>
                <div className="hidden sm:block"><IconButton label="Account"><UserRound className="size-[19px]" /></IconButton></div>
                <Link href="/wishlist" className="focus-ring relative hidden size-11 place-items-center rounded-full transition hover:bg-ink/5 sm:grid" aria-label={`Wishlist with ${wishlistHydrated ? wishlistCount : 0} saved ${wishlistCount === 1 ? "product" : "products"}`}><Heart className="size-[19px]" />{wishlistHydrated && wishlistCount > 0 && <span className="absolute right-0.5 top-0.5 grid size-[18px] place-items-center rounded-full bg-accent text-[9px] font-bold text-white">{Math.min(wishlistCount, 99)}</span>}</Link>
                <Link href="/cart" className="focus-ring relative grid size-11 place-items-center rounded-full transition hover:bg-ink/5" aria-label={`Cart with ${cartHydrated ? cartCount : 0} ${cartCount === 1 ? "item" : "items"}`}><ShoppingBag className="size-[19px]" />{cartHydrated && cartCount > 0 && <span className="absolute right-0.5 top-0.5 grid size-[18px] place-items-center rounded-full bg-accent text-[9px] font-bold text-white">{Math.min(cartCount, 99)}</span>}</Link>
              </div>
            </div>
            <DesktopNavigation />
          </Container>
        </div>
        {scrolled && <div className="h-[72px] lg:h-[128px]" aria-hidden />}
      </header>
      <MobileNavigation open={menuOpen} onClose={() => setMenuOpen(false)} />
      {searchOpen && <SearchDialog onClose={closeSearch} />}
    </>
  );
}
