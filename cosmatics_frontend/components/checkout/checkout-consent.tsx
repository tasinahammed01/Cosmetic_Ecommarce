"use client";

import Link from "next/link";
import { useFormContext } from "react-hook-form";
import type { CheckoutSchemaInput } from "@/lib/validations/checkout.schema";

export function CheckoutConsent() {
  const { register, formState: { errors } } = useFormContext<CheckoutSchemaInput>();
  return <section aria-labelledby="consent-heading" data-checkout-section className="border-t hairline pt-8"><h2 id="consent-heading" className="font-serif text-3xl font-semibold">Consent and preferences</h2><label className="mt-5 flex min-h-11 cursor-pointer items-start gap-3 text-sm leading-6"><input {...register("termsAccepted")} type="checkbox" aria-invalid={Boolean(errors.termsAccepted)} aria-describedby={errors.termsAccepted ? "termsAccepted-error" : undefined} className="mt-1 size-5 accent-[var(--accent)]" /><span>I agree to the <Link className="focus-ring underline underline-offset-4" href="/terms">Terms and Conditions</Link>, <Link className="focus-ring underline underline-offset-4" href="/privacy">Privacy Policy</Link>, and <Link className="focus-ring underline underline-offset-4" href="/delivery">Shipping and Return Policy</Link>. *</span></label>{errors.termsAccepted && <p id="termsAccepted-error" role="alert" className="mt-2 text-xs text-accent-dark">{errors.termsAccepted.message}</p>}<label className="mt-4 flex min-h-11 cursor-pointer items-start gap-3 text-sm leading-6 text-muted"><input {...register("marketingConsent")} type="checkbox" className="mt-1 size-5 accent-[var(--accent)]" /><span>Email me occasional Tasnuhaa product edits and offers. Optional.</span></label></section>;
}
