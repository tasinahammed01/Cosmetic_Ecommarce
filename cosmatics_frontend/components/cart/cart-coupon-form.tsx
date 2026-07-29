"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { validateCoupon } from "@/lib/cart";

const schema = z.object({ code: z.string().trim().min(1, "Enter a coupon code.").transform((value) => value.toUpperCase()) });
type FormValues = z.input<typeof schema>;

export function CartCouponForm({ subtotal, appliedCode, onApply, onRemove }: { subtotal: number; appliedCode: string | null; onApply: (code: string) => void; onRemove: () => void }) {
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { code: "" } });
  const submit = handleSubmit(({ code }) => {
    const normalized = code.trim().toUpperCase();
    const result = validateCoupon(normalized, subtotal);
    if (!result.valid) return setError("code", { message: result.error });
    onApply(result.code);
  });
  return <section aria-labelledby="coupon-heading" className="border-t hairline pt-6"><h3 id="coupon-heading" className="text-xs font-bold uppercase tracking-[.12em]">Coupon</h3>
    {appliedCode ? <div className="mt-4 flex items-center justify-between gap-3 bg-surface-soft px-4 py-3 text-sm"><span><strong>{appliedCode}</strong> applied</span><button onClick={onRemove} className="focus-ring min-h-11 text-xs underline underline-offset-4">Remove</button></div> :
      <form onSubmit={submit} noValidate className="mt-4"><label htmlFor="coupon-code" className="sr-only">Coupon code</label><div className="flex gap-2"><input id="coupon-code" {...register("code")} placeholder="Enter demo code" aria-invalid={Boolean(errors.code)} aria-describedby={errors.code ? "coupon-error" : "coupon-help"} className="min-h-12 min-w-0 flex-1 border hairline bg-white px-4 text-sm outline-none focus:border-accent" /><Button type="submit" disabled={isSubmitting}>Apply</Button></div>{errors.code ? <p id="coupon-error" role="alert" className="mt-2 text-xs text-accent-dark">{errors.code.message}</p> : <p id="coupon-help" className="mt-2 text-[.65rem] leading-5 text-muted">Demo: BEAUTY10, WELCOME200 or FREEDHAKA.</p>}</form>}
  </section>;
}
