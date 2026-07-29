"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";

export function NewsletterSection() {
  const [submitted, setSubmitted] = useState(false);
  return <section className="bg-[#d9aaa5] py-20 sm:py-24"><Container><div className="mx-auto max-w-3xl text-center"><p className="eyebrow text-[#6f3936]">A beautiful inbox</p><h2 className="mt-4 font-serif text-[clamp(3.2rem,7vw,6.4rem)] font-medium leading-[.82] tracking-[-.05em]">Notes worth opening</h2><p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#513b38] sm:text-base">New arrivals, thoughtful routines and private offers—sent sparingly and always beautifully.</p>{submitted ? <div role="status" className="mx-auto mt-9 flex min-h-14 max-w-xl items-center justify-center gap-3 rounded-full bg-white/75 px-6"><CheckCircle2 className="size-5 text-accent" />You’re on the list. Welcome to the edit.</div> : <form className="mx-auto mt-9 flex max-w-xl flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}><label htmlFor="newsletter-email" className="sr-only">Email address</label><input id="newsletter-email" type="email" required autoComplete="email" placeholder="Your email address" className="focus-ring min-h-14 flex-1 rounded-full border border-ink/15 bg-white/75 px-6 text-sm outline-none placeholder:text-muted" /><button className="focus-ring flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#352725] px-7 text-xs font-bold uppercase tracking-[.1em] text-white transition hover:bg-accent-dark">Join the list <ArrowRight className="size-4" /></button></form>}<p className="mt-4 text-[.65rem] text-[#5d4541]">By subscribing, you agree to our privacy policy. Unsubscribe anytime.</p></div></Container></section>;
}
