"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { formatCurrency } from "@/lib/currency";
import type { CheckoutSummaryValues } from "./checkout-order-summary";
import { CheckoutOrderSummary } from "./checkout-order-summary";

export function CheckoutMobileSummary({ values, coupon }: { values: CheckoutSummaryValues; coupon: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return <section className="border-y hairline bg-surface lg:hidden"><button id="mobile-summary-trigger" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-summary-panel" className="focus-ring flex min-h-16 w-full items-center justify-between gap-4 px-4 text-left"><span><strong className="block text-sm">{open ? "Hide" : "Show"} order summary</strong><small className="text-muted">{values.itemCount} items</small></span><span className="flex items-center gap-3 font-bold">{formatCurrency(values.grandTotal)}<ChevronDown className={`size-4 transition-transform duration-500 motion-reduce:transition-none ${open ? "rotate-180" : ""}`} /></span></button><div id="mobile-summary-panel" role="region" aria-labelledby="mobile-summary-trigger" className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}><div className="overflow-hidden"><div className="border-t hairline px-4 py-6"><CheckoutOrderSummary values={values} coupon={coupon} /></div></div></div></section>;
}
