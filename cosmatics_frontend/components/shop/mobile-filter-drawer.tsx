"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { FilterPanel } from "./filter-panel";
import type { ShopFilters } from "@/lib/shop";
import { cn } from "@/lib/utils";

type Props = {
  open: boolean; onClose: () => void; filters: ShopFilters; brands: string[]; count: number; selectedCount: number;
  onToggle: (key: "brand" | "type" | "price" | "availability", value: string) => void;
  onCategory: (value?: string) => void; onRating: (value?: number) => void; onClear: () => void;
};

export function MobileFilterDrawer({ open, onClose, filters, brands, count, selectedCount, onToggle, onCategory, onRating, onClear }: Props) {
  const dialog = useRef<HTMLElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (!open) return;
    if (!dialog.current?.contains(document.activeElement)) {
      returnFocus.current = document.activeElement as HTMLElement;
    }
    const wasLocked = document.body.classList.contains("overflow-hidden");
    document.body.classList.add("overflow-hidden");
    closeButton.current?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab" && dialog.current) {
        const focusable = [...dialog.current.querySelectorAll<HTMLElement>("button, input, select, a")].filter((element) => !element.hasAttribute("disabled") && element.tabIndex !== -1);
        const first = focusable[0], last = focusable.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => { if (!wasLocked) document.body.classList.remove("overflow-hidden"); window.removeEventListener("keydown", handleKey); returnFocus.current?.focus(); };
  }, [open, onClose]);
  return (
    <div className={cn("fixed inset-0 z-[90] lg:hidden", open ? "pointer-events-auto" : "pointer-events-none")} aria-hidden={!open}>
      <button aria-label="Close filters overlay" tabIndex={open ? 0 : -1} onClick={onClose} className={cn("absolute inset-0 bg-ink/40 transition-opacity", open ? "opacity-100" : "opacity-0")} />
      <section ref={dialog} role="dialog" aria-modal="true" aria-labelledby="filter-drawer-title" inert={!open ? true : undefined} className={cn("absolute inset-y-0 right-0 flex w-[min(92vw,430px)] flex-col bg-background pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)] shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none", open ? "translate-x-0" : "translate-x-full")}>
        <div className="flex h-18 shrink-0 items-center justify-between border-b hairline px-5"><div><h2 id="filter-drawer-title" className="font-serif text-3xl">Filters</h2><p className="text-[.65rem] text-muted">{selectedCount} selected</p></div><button ref={closeButton} tabIndex={open ? 0 : -1} onClick={onClose} aria-label="Close filters" className="focus-ring grid size-11 place-items-center rounded-full hover:bg-ink/5"><X /></button></div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-28"><FilterPanel filters={filters} brands={brands} onToggle={onToggle} onCategory={onCategory} onRating={onRating} /></div>
        <div className="absolute bottom-0 left-0 right-0 flex gap-3 border-t hairline bg-background p-4 pb-[max(1rem,env(safe-area-inset-bottom))]"><button onClick={onClear} className="focus-ring min-h-12 rounded-full border hairline px-5 text-xs font-bold uppercase tracking-[.08em]">Clear all</button><button onClick={onClose} className="focus-ring min-h-12 flex-1 rounded-full bg-accent px-5 text-xs font-bold uppercase tracking-[.08em] text-white">Show {count} products</button></div>
      </section>
    </div>
  );
}
