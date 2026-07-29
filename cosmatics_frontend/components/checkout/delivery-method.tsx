"use client";

import { Check, Truck } from "lucide-react";
import { useFormContext, useWatch } from "react-hook-form";
import { DELIVERY_METHODS, type DeliveryLocation } from "@/data/commerce-config";
import { formatCurrency } from "@/lib/currency";
import type { CheckoutSchemaInput } from "@/lib/validations/checkout.schema";
import { useCommerceStore } from "@/stores/commerce-store";
import { cn } from "@/lib/utils";

export function DeliveryMethod() {
  const { register, control, formState: { errors } } = useFormContext<CheckoutSchemaInput>();
  const selected = useWatch({ control, name: "deliveryMethod" });
  const setStoredLocation = useCommerceStore((state) => state.setDeliveryLocation);
  const deliveryField = register("deliveryMethod");
  return <section aria-labelledby="delivery-heading" data-checkout-section className="border-t hairline pt-8"><div><p className="eyebrow text-accent">03</p><h2 id="delivery-heading" className="mt-2 font-serif text-3xl font-semibold">Delivery method</h2></div><fieldset className="mt-5"><legend className="sr-only">Choose a delivery method</legend><div className="space-y-3">{(Object.entries(DELIVERY_METHODS) as [DeliveryLocation, typeof DELIVERY_METHODS[DeliveryLocation]][]).map(([value, method]) => <label key={value} className={cn("flex min-h-16 cursor-pointer items-center gap-4 border bg-white px-4 py-3 transition", selected === value ? "border-ink" : "hairline")}><input {...deliveryField} type="radio" value={value} onChange={(event) => { deliveryField.onChange(event); setStoredLocation(value); }} className="sr-only" /><span className={cn("grid size-6 shrink-0 place-items-center rounded-full border", selected === value ? "border-ink bg-ink text-white" : "hairline")}>{selected === value && <Check className="size-3.5" />}</span><Truck className="size-5 text-accent" /><span className="min-w-0 flex-1 text-sm font-semibold">{method.label}<small className="mt-1 block font-normal text-muted">{method.estimate}</small></span><strong className="text-sm">{formatCurrency(method.price)}</strong></label>)}</div>{errors.deliveryMethod && <p id="deliveryMethod-error" role="alert" className="mt-2 text-xs text-accent-dark">{errors.deliveryMethod.message}</p>}</fieldset></section>;
}
