"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { imageAssets } from "@/data/image-assets";

export function EditorialBanner() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useGSAP(() => {
    if (reduced) return;
    gsap.from("[data-editorial-image]", { clipPath: "inset(0 0 100% 0)", duration: 1.2, ease: "power3.inOut", scrollTrigger: { trigger: root.current, start: "top 80%", once: true } });
    gsap.to("[data-editorial-photo]", { yPercent: 7, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: .6 } });
  }, { scope: root, dependencies: [reduced] });
  return (
    <section ref={root} className="py-16 sm:py-20 lg:py-28">
      <Container>
        <div className="grid overflow-hidden rounded-[2rem] bg-[#d8b0a4] lg:grid-cols-[1.08fr_.92fr]">
          <div data-editorial-image className="relative min-h-[450px] overflow-hidden sm:min-h-[620px] lg:order-2"><Image data-editorial-photo src={imageAssets.editorialWoman} alt="South Asian woman wearing a soft, luminous rose makeup look" fill sizes="(max-width: 1024px) 100vw, 50vw" className="scale-110 object-cover object-center" /></div>
          <div className="flex flex-col justify-between p-7 text-[#2a1f1d] sm:p-12 lg:p-16">
            <div className="flex items-center justify-between"><span className="eyebrow rounded-full border border-current/25 px-4 py-2">The skin issue · 01</span><ArrowUpRight className="size-5" /></div>
            <div className="mt-20 lg:mt-0"><p className="eyebrow mb-4 text-[#7b413c]">Less coverage. More you.</p><h2 className="max-w-xl font-serif text-[clamp(3.5rem,7vw,6.8rem)] font-medium leading-[.82] tracking-[-.055em]">The new language of glow</h2><p className="mt-6 max-w-md text-sm leading-7 text-[#4f3e39] sm:text-base">A modern complexion edit built around good skin days: sheer layers, forgiving textures and light in all the right places.</p><ButtonLink href="/editorial/new-language-of-glow" variant="outline" className="mt-8">Read the edit</ButtonLink></div>
          </div>
        </div>
      </Container>
    </section>
  );
}
