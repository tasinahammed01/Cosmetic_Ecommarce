"use client";

import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { formatCurrency } from "@/lib/currency";

export function MobileCheckoutBar({ total }: { total: number }) {
  const [footerVisible, setFooterVisible] = useState(false);
  useEffect(() => { const footer = document.querySelector("footer"); if (!footer) return; const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting)); observer.observe(footer); return () => observer.disconnect(); }, []);
  return <div className={`fixed inset-x-0 bottom-0 z-40 border-t hairline bg-background/95 px-4 pb-[max(.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_30px_rgba(33,26,24,.08)] backdrop-blur lg:hidden ${footerVisible ? "translate-y-full" : ""}`}><div className="mx-auto flex max-w-lg items-center gap-4"><div className="min-w-0 flex-1"><p className="text-[.62rem] uppercase tracking-wider text-muted">Grand total</p><p className="font-bold">{formatCurrency(total)}</p></div><ButtonLink href="/checkout">Checkout</ButtonLink></div></div>;
}
