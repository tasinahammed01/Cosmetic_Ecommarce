"use client";

import { useFormContext } from "react-hook-form";
import type { CheckoutSchemaInput } from "@/lib/validations/checkout.schema";

function Field({ name, label, type = "text", autoComplete, inputMode, hint }: { name: "fullName" | "phone" | "email" | "alternativePhone"; label: string; type?: string; autoComplete: string; inputMode?: "email" | "tel"; hint?: string }) {
  const { register, formState: { errors } } = useFormContext<CheckoutSchemaInput>();
  const error = errors[name]?.message;
  const errorId = `${name}-error`, hintId = `${name}-hint`;
  return <label className="block"><span className="text-xs font-bold">{label}</span><input {...register(name)} id={name} type={type} inputMode={inputMode} autoComplete={autoComplete} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : hint ? hintId : undefined} className="focus-ring mt-2 min-h-12 w-full scroll-mt-28 border hairline bg-white px-4 text-base outline-none focus:border-accent" />{error ? <span id={errorId} className="mt-1.5 block text-xs text-accent-dark" role="alert">{String(error)}</span> : hint && <span id={hintId} className="mt-1.5 block text-[.68rem] text-muted">{hint}</span>}</label>;
}

export function ContactInformation() {
  return <section aria-labelledby="contact-heading" data-checkout-section className="border-t hairline pt-8"><div className="mb-6"><p className="eyebrow text-accent">01</p><h2 id="contact-heading" className="mt-2 font-serif text-3xl font-semibold">Contact information</h2></div><div className="grid gap-5 sm:grid-cols-2"><Field name="fullName" label="Full name *" autoComplete="name" /><Field name="phone" label="Phone number *" type="tel" inputMode="tel" autoComplete="tel" hint="Example: 01712345678 or +8801712345678" /><Field name="email" label="Email address *" type="email" inputMode="email" autoComplete="email" /><Field name="alternativePhone" label="Alternative phone number (optional)" type="tel" inputMode="tel" autoComplete="tel-national" /></div></section>;
}
