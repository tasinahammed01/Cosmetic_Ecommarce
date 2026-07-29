"use client";

import { useRef } from "react";
import { Star } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { testimonials } from "@/data/home-data";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function TestimonialsSection() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useGSAP(() => {
    if (reduced) return;
    gsap.from("[data-testimonial]", { y: 32, opacity: 0, duration: .75, stagger: .12, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 78%", once: true } });
  }, { scope: root, dependencies: [reduced] });
  return <section ref={root} className="py-20 sm:py-28"><Container><SectionHeading eyebrow="From your shelf" title="Loved in real life" align="center" /><div className="no-scrollbar -mx-4 mt-10 flex snap-x gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">{testimonials.map((item) => <article data-testimonial key={item.name} className="min-w-[82vw] snap-center rounded-[1.5rem] border hairline bg-surface p-6 sm:min-w-0 sm:p-8"><div className="flex gap-1" aria-label="5 out of 5 stars">{Array.from({ length: 5 }).map((_, starIndex) => <Star key={`${item.name}-${starIndex}`} className="size-3 fill-champagne text-champagne" />)}</div><blockquote className="mt-7 font-serif text-2xl leading-[1.12] sm:text-3xl">“{item.quote}”</blockquote><div className="mt-9 border-t hairline pt-5"><p className="text-xs font-bold">{item.name}</p><p className="mt-1 text-[.68rem] text-muted">{item.location}</p><p className="mt-4 text-[.63rem] uppercase tracking-[.1em] text-accent">{item.product}</p></div></article>)}</div></Container></section>;
}
