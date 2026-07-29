"use client";

import { Headphones, PackageCheck, ShieldCheck, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PaymentMethod } from "@/types/checkout";

export function CheckoutSubmitSection({ paymentMethod, submitting, disabled, validMessage }: { paymentMethod: PaymentMethod; submitting: boolean; disabled: boolean; validMessage: string }) {
  return <section data-checkout-section className="border-t hairline pt-8">{validMessage && <div role="status" tabIndex={-1} id="checkout-valid-message" className="mb-5 border border-[#3e714f]/30 bg-[#edf5ef] px-4 py-4 text-sm leading-6 text-[#315b3e]">{validMessage}</div>}<Button type="submit" disabled={submitting || disabled} className="min-h-13 w-full disabled:cursor-not-allowed disabled:opacity-50">{submitting ? "Validating details…" : paymentMethod === "onlinePayment" ? "Continue to secure payment" : "Cash on Delivery → Review order"}</Button><div className="mt-6 grid grid-cols-2 gap-4 text-[.68rem] leading-5 text-muted"><p className="flex gap-2"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-accent" />Secure checkout architecture</p><p className="flex gap-2"><PackageCheck className="mt-0.5 size-4 shrink-0 text-accent" />Authentic products</p><p className="flex gap-2"><Headphones className="mt-0.5 size-4 shrink-0 text-accent" />Customer support</p><p className="flex gap-2"><Truck className="mt-0.5 size-4 shrink-0 text-accent" />Delivery across Bangladesh</p></div></section>;
}
