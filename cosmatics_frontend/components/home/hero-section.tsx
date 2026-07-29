"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { heroSlides } from "@/data/home-data";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const root = useRef<HTMLElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const reduced = useReducedMotion();
  const slide = heroSlides[index];

  useEffect(() => {
    const handle = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", handle);
    return () => document.removeEventListener("visibilitychange", handle);
  }, []);

  const changeSlide = useCallback((next: number) => {
    if (next === index) return;
    setPaused(true);
    window.setTimeout(() => setPaused(false), 4500);
    if (reduced) { setIndex(next); return; }
    timeline.current?.kill();
    timeline.current = gsap.timeline({ onComplete: () => {
      setIndex(next);
      requestAnimationFrame(() => {
        gsap.set(text.current?.children ?? [], { opacity: 0, y: 20 });
        gsap.set(image.current, { opacity: 0, y: 24, scale: .94, rotate: next % 2 ? 3 : -3, filter: "blur(8px)" });
        gsap.timeline()
          .to(image.current, { opacity: 1, y: 0, scale: 1, rotate: 0, filter: "blur(0px)", duration: .85, ease: "power3.out" })
          .to(text.current?.children ?? [], { opacity: 1, y: 0, duration: .65, stagger: .07, ease: "power3.out" }, .08);
      });
    }})
      .to(text.current?.children ?? [], { opacity: 0, y: -18, duration: .35, stagger: .025, ease: "power2.in" })
      .to(image.current, { opacity: 0, y: -8, scale: .94, rotate: next % 2 ? -3 : 3, duration: .48, ease: "power2.in" }, 0);
  }, [index, reduced]);

  useEffect(() => {
    if (paused || !visible || reduced) return;
    const timer = window.setTimeout(() => changeSlide((index + 1) % heroSlides.length), 6500);
    return () => window.clearTimeout(timer);
  }, [changeSlide, index, paused, reduced, visible]);

  useGSAP(() => () => timeline.current?.kill(), { scope: root });
  const go = (next: number) => changeSlide((next + heroSlides.length) % heroSlides.length);

  return (
    <section ref={root} aria-roledescription="carousel" aria-label="Featured beauty stories" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onKeyDown={(e) => { if (e.key === "ArrowRight") go(index + 1); if (e.key === "ArrowLeft") go(index - 1); }} className="relative min-h-[660px] overflow-hidden transition-colors duration-700 sm:min-h-[700px] lg:min-h-[680px]" style={{ backgroundColor: slide.bg, color: slide.ink }}>
      <div className="pointer-events-none absolute -right-20 top-16 size-72 rounded-full border border-current/10 sm:size-[440px]" />
      <div className="pointer-events-none absolute -left-20 bottom-[-12rem] size-80 rounded-full bg-white/15 blur-2xl" />
      <div className="mx-auto grid min-h-[660px] max-w-[1440px] items-center gap-2 px-4 pb-24 pt-12 sm:min-h-[700px] sm:px-8 lg:min-h-[680px] lg:grid-cols-[.93fr_1.07fr] lg:px-14 lg:py-16">
        <div ref={text} className="relative z-10 min-w-0 max-w-[calc(100vw-2rem)] self-start pt-4 sm:max-w-xl sm:pt-10 lg:self-center lg:pt-0">
          <p className="eyebrow" style={{ color: slide.accent }}>{slide.eyebrow}</p>
          <h1 className="mt-4 whitespace-pre-line font-serif text-[clamp(3.5rem,8vw,7.2rem)] font-medium leading-[.78] tracking-[-.055em]">{slide.title}</h1>
          <p className="mt-6 max-w-md text-sm leading-7 opacity-75 sm:text-base">{slide.description}</p>
          <p className="mt-4 text-xs font-bold tracking-[.08em]">{slide.detail}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/shop" className="focus-ring inline-flex min-h-11 items-center rounded-full px-6 text-[.7rem] font-bold uppercase tracking-[.1em] text-white transition hover:brightness-90" style={{ backgroundColor: slide.accent }}>{slide.primary}</Link>
            <Link href="/collections" className="focus-ring inline-flex min-h-11 items-center rounded-full border border-current/25 px-6 text-[.7rem] font-bold uppercase tracking-[.1em] transition hover:bg-white/15">{slide.secondary}</Link>
          </div>
        </div>
        <div ref={image} className="relative mx-auto h-[280px] w-full max-w-[660px] self-end sm:h-[350px] lg:h-[540px] lg:self-center">
          <div className="absolute inset-[8%] rounded-full bg-white/18 blur-sm" />
          <Image key={slide.image} src={slide.image} alt={slide.imageAlt} fill priority={index === 0} sizes="(max-width: 1024px) 90vw, 50vw" className={cn("object-contain drop-shadow-[0_28px_30px_rgba(55,35,30,.18)]", index === 3 && "rounded-[35%] object-cover")} />
          <span className="absolute bottom-4 right-2 hidden rounded-full border border-current/15 bg-white/20 px-4 py-2 text-[.6rem] font-bold uppercase tracking-[.14em] backdrop-blur-sm sm:block">Curated by Tasnuhaa</span>
        </div>
      </div>
      <div className="absolute bottom-5 left-4 right-4 z-20 mx-auto flex max-w-[1330px] items-center justify-between sm:bottom-8 sm:left-8 sm:right-8">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose a hero slide">
          {heroSlides.map((item, slideIndex) => <button key={item.title} role="tab" aria-selected={slideIndex === index} aria-label={`Show slide ${slideIndex + 1}: ${item.title.replace("\n", " ")}`} onClick={() => go(slideIndex)} className={cn("focus-ring h-1.5 rounded-full bg-current/25 transition-all duration-300", slideIndex === index ? "w-10 bg-current" : "w-4")} />)}
          <span className="ml-2 text-[.65rem] font-bold tabular-nums">{String(index + 1).padStart(2, "0")} / 04</span>
        </div>
        <div className="flex gap-2"><button onClick={() => go(index - 1)} aria-label="Previous slide" className="focus-ring grid size-11 place-items-center rounded-full border border-current/25 transition hover:bg-white/15"><ArrowLeft className="size-4" /></button><button onClick={() => go(index + 1)} aria-label="Next slide" className="focus-ring grid size-11 place-items-center rounded-full border border-current/25 transition hover:bg-white/15"><ArrowRight className="size-4" /></button></div>
      </div>
      <p className="sr-only" aria-live="polite">Slide {index + 1} of {heroSlides.length}: {slide.title.replace("\n", " ")}</p>
    </section>
  );
}
