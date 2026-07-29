"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";

export function ClearCartDialog({ open, onClose, onConfirm }: { open: boolean; onClose: () => void; onConfirm: () => void }) {
  const dialog = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    dialog.current?.querySelector<HTMLButtonElement>("button")?.focus();
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab" && dialog.current) {
        const focusable = [...dialog.current.querySelectorAll<HTMLElement>("button")];
        const first = focusable[0], last = focusable.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener("keydown", keydown);
    return () => { document.removeEventListener("keydown", keydown); previous?.focus(); };
  }, [open, onClose]);
  if (!open) return null;
  return <div className="fixed inset-0 z-[90] grid place-items-center bg-ink/40 p-4" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><div ref={dialog} role="alertdialog" aria-modal="true" aria-labelledby="clear-title" aria-describedby="clear-description" className="w-full max-w-md bg-background p-7 shadow-2xl"><h2 id="clear-title" className="font-serif text-3xl font-semibold">Clear your beauty bag?</h2><p id="clear-description" className="mt-3 text-sm leading-6 text-muted">This removes every item from the cart. Saved wishlist products will remain.</p><div className="mt-7 flex justify-end gap-3"><Button variant="outline" onClick={onClose}>Cancel</Button><Button onClick={onConfirm}>Clear cart</Button></div></div></div>;
}
