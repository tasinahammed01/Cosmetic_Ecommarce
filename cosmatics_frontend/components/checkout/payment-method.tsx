"use client";

import { Banknote, Check, CreditCard } from "lucide-react";
import { useFormContext, useWatch } from "react-hook-form";
import { CHECKOUT_CONFIG, PAYMENT_METHODS } from "@/data/checkout-config";
import type { CheckoutSchemaInput } from "@/lib/validations/checkout.schema";
import type { PaymentMethod as PaymentMethodValue } from "@/types/checkout";
import { cn } from "@/lib/utils";

export function PaymentMethod() {
  const { register, control, formState: { errors } } = useFormContext<CheckoutSchemaInput>();
  const selected = useWatch({ control, name: "paymentMethod" });
  return <section aria-labelledby="payment-heading" data-checkout-section className="border-t hairline pt-8"><div><p className="eyebrow text-accent">04</p><h2 id="payment-heading" className="mt-2 font-serif text-3xl font-semibold">Payment method</h2></div><fieldset className="mt-5"><legend className="sr-only">Choose a payment method</legend><div className="space-y-3">{(Object.entries(PAYMENT_METHODS) as [PaymentMethodValue, typeof PAYMENT_METHODS[PaymentMethodValue]][]).map(([value, method]) => { const disabled = value === "onlinePayment" && !CHECKOUT_CONFIG.onlinePaymentEnabled; return <label key={value} className={cn("flex min-h-20 items-center gap-4 border bg-white px-4 py-4", disabled ? "cursor-not-allowed opacity-55" : "cursor-pointer", selected === value ? "border-ink" : "hairline")}><input {...register("paymentMethod")} type="radio" value={value} disabled={disabled} className="sr-only" /><span className={cn("grid size-6 shrink-0 place-items-center rounded-full border", selected === value ? "border-ink bg-ink text-white" : "hairline")}>{selected === value && <Check className="size-3.5" />}</span>{value === "cashOnDelivery" ? <Banknote className="size-5 text-accent" /> : <CreditCard className="size-5 text-accent" />}<span className="min-w-0 flex-1 text-sm font-semibold">{method.label}{disabled && <small className="ml-2 rounded-full bg-surface-rose px-2 py-1 text-[.58rem] uppercase text-accent-dark">Coming with secure checkout</small>}<small className="mt-1 block font-normal leading-5 text-muted">{method.description}</small></span></label>; })}</div>{errors.paymentMethod && <p id="paymentMethod-error" role="alert" className="mt-2 text-xs text-accent-dark">{errors.paymentMethod.message}</p>}</fieldset></section>;
}
