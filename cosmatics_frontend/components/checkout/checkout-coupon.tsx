"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { validateCoupon } from "@/lib/cart";

export function CheckoutCoupon({ id, subtotal, code, invalidMessage, onApply, onRemove }: { id: string; subtotal: number; code: string | null; invalidMessage?: string; onApply: (code: string) => void; onRemove: () => void }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  if (code) return <section aria-labelledby={`${id}-heading`}><h3 id={`${id}-heading`} className="text-xs font-bold uppercase tracking-[.12em]">Coupon</h3><div className="mt-3 flex min-h-12 items-center justify-between gap-3 bg-surface-soft px-4 text-sm"><span><strong>{code}</strong> {invalidMessage ? "needs attention" : "applied"}</span><button type="button" onClick={onRemove} className="focus-ring min-h-11 text-xs underline underline-offset-4">Remove</button></div>{invalidMessage && <p role="alert" className="mt-2 text-xs text-accent-dark">{invalidMessage}</p>}</section>;
  return <section aria-labelledby={`${id}-heading`}><h3 id={`${id}-heading`} className="text-xs font-bold uppercase tracking-[.12em]">Coupon</h3><form className="mt-3" onSubmit={(event) => { event.preventDefault(); const result = validateCoupon(value, subtotal); if (!result.valid) return setError(result.error); setError(""); onApply(result.code); }} noValidate><label htmlFor={`${id}-input`} className="sr-only">Coupon code</label><div className="flex gap-2"><input id={`${id}-input`} value={value} onChange={(event) => setValue(event.target.value)} placeholder="Demo coupon code" aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : `${id}-help`} className="focus-ring min-h-12 min-w-0 flex-1 border hairline bg-white px-4 text-base outline-none" /><Button type="submit">Apply</Button></div>{error ? <p id={`${id}-error`} role="alert" className="mt-2 text-xs text-accent-dark">{error}</p> : <p id={`${id}-help`} className="mt-2 text-[.65rem] leading-5 text-muted">Frontend demonstration codes only.</p>}</form></section>;
}
