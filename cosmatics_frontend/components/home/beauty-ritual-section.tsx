"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { imageAssets } from "@/data/image-assets";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const stories = [
  { id: "glass-skin", number: "01", eyebrow: "Hydrate + replenish", title: "Glass skin", copy: "Layer featherlight hydration and barrier support for a clear, quiet radiance that looks like your skin on its best day.", image: imageAssets.skincareBottles, alt: "Minimal moisturizing skincare bottles arranged with white paper fans", tone: "#e3e2d6" },
  { id: "everyday-glow", number: "02", eyebrow: "Tint + illuminate", title: "Everyday glow", copy: "A five-minute wardrobe of skin tint, warm colour and soft-focus light for polish that never feels overdone.", image: imageAssets.floralMakeupFlatlay, alt: "Makeup brushes and colour cosmetics framed by pink flowers", tone: "#ead7d2" },
  { id: "evening-ritual", number: "03", eyebrow: "Soften + layer", title: "Evening ritual", copy: "Condition lips, soften the edges and finish with fragrance—an unhurried ritual made for the hours after dark.", image: imageAssets.eveningLipCampaign, alt: "Red and pink lip colours arranged against a dramatic burgundy background", tone: "#d7c0b8" },
] as const;

function StoryCopy({ story }: { story: (typeof stories)[number] }) {
  return (
    <>
      <div className="flex items-center gap-4">
        <span className="text-[.65rem] font-bold text-muted">{story.number}</span>
        <span className="eyebrow text-accent">{story.eyebrow}</span>
      </div>
      <h3 className="mt-5 font-serif text-[clamp(3rem,5vw,5.5rem)] font-medium leading-[.86] tracking-[-.04em]">{story.title}</h3>
      <p className="mt-6 max-w-md text-sm leading-7 text-muted sm:text-base">{story.copy}</p>
      <Link href={`/rituals/${story.id}`} className="focus-ring mt-7 inline-flex min-h-11 items-center gap-2 self-start text-xs font-bold uppercase tracking-[.1em]">
        Explore the ritual <ArrowUpRight className="size-4" />
      </Link>
    </>
  );
}

export function BeautyRitualSection() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const masterTimeline = useRef<gsap.core.Timeline | null>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add(
      {
        desktop: "(min-width: 1024px)",
        mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { desktop, mobile, reduceMotion } = context.conditions ?? {};
        if (reduceMotion) return;

        if (mobile) {
          if (window.matchMedia("(max-height: 640px)").matches) return;
          const mobileRoot = root.current?.querySelector<HTMLElement>("[data-ritual-mobile]");
          const mobileStage = mobileRoot?.querySelector<HTMLElement>("[data-ritual-mobile-stage]");
          const mobileImages = [...(mobileRoot?.querySelectorAll<HTMLElement>("[data-ritual-mobile-image]") ?? [])];
          const mobileCopies = [...(mobileRoot?.querySelectorAll<HTMLElement>("[data-ritual-mobile-copy]") ?? [])];
          const mobileCurrent = mobileRoot?.querySelector<HTMLElement>("[data-ritual-mobile-current]");
          if (!mobileRoot || !mobileStage || mobileImages.length !== stories.length || mobileCopies.length !== stories.length) return;
          let activeIndex = -1;
          gsap.set(mobileImages, { autoAlpha: 0, scale: 1.018, pointerEvents: "none" });
          gsap.set(mobileImages[0], { autoAlpha: 1, scale: 1 });
          const activate = (nextIndex: number) => {
            if (nextIndex === activeIndex) return;
            activeIndex = nextIndex;
            gsap.killTweensOf(mobileImages);
            mobileImages.forEach((image, index) => {
              gsap.to(image, {
                autoAlpha: index === nextIndex ? 1 : 0,
                scale: index === nextIndex ? 1 : 1.018,
                duration: index === nextIndex ? .42 : .28,
                ease: "power2.out",
                overwrite: "auto",
              });
            });
            gsap.to(mobileStage, { backgroundColor: stories[nextIndex].tone, duration: .4, ease: "power2.out", overwrite: "auto" });
            if (mobileCurrent) mobileCurrent.textContent = stories[nextIndex].number;
          };
          activate(0);
          const mobileTriggers = mobileCopies.map((copy, index) => ScrollTrigger.create({
            id: `beauty-ritual-mobile-${stories[index].id}`,
            trigger: copy,
            start: "top 72%",
            end: "bottom 72%",
            onEnter: () => activate(index),
            onEnterBack: () => activate(index),
          }));
          return () => {
            mobileTriggers.forEach((trigger) => trigger.kill());
            gsap.killTweensOf([...mobileImages, mobileStage]);
            gsap.set(mobileImages, { clearProps: "opacity,visibility,transform,pointerEvents" });
            gsap.set(mobileStage, { clearProps: "backgroundColor" });
            if (mobileCurrent) mobileCurrent.textContent = stories[0].number;
          };
        }

        if (!desktop) return;

        const visualLayers = gsap.utils.toArray<HTMLElement>("[data-ritual-image]");
        const textTrack = gsap.utils.toArray<HTMLElement>("[data-ritual-text-track]")[0];
        const progressBars = gsap.utils.toArray<HTMLElement>("[data-ritual-progress]");
        const stage = gsap.utils.toArray<HTMLElement>("[data-ritual-stage]")[0];

        if (!pin.current || !stage || !textTrack || visualLayers.length !== stories.length) return;

        masterTimeline.current?.kill();

        gsap.set(visualLayers, { autoAlpha: 0, yPercent: 4, scale: 1.025, pointerEvents: "none", zIndex: 0 });
        gsap.set(textTrack, { yPercent: 0 });
        gsap.set(progressBars, { scaleX: 0, transformOrigin: "left center" });
        gsap.set(visualLayers[0], { autoAlpha: 1, yPercent: 0, scale: 1, pointerEvents: "auto", zIndex: 1 });
        gsap.set(progressBars[0], { scaleX: 1 });
        gsap.set(stage, { backgroundColor: stories[0].tone });

        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            id: "beauty-ritual-master",
            trigger: pin.current,
            start: "top top",
            end: () => `+=${Math.max(window.innerHeight * 2.45, 2100)}`,
            pin: pin.current,
            pinSpacing: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        masterTimeline.current = timeline;

        timeline.addLabel("glass-skin").to({}, { duration: 0.38 });

        stories.slice(1).forEach((story, storyIndex) => {
          const currentIndex = storyIndex;
          const nextIndex = storyIndex + 1;
          const transitionLabel = currentIndex === 0 ? "glass-to-everyday" : "everyday-to-evening";
          const stableLabel = story.id;
          const trackPosition = -((nextIndex / stories.length) * 100);

          timeline
            .addLabel(transitionLabel)
            .to(textTrack, { yPercent: trackPosition, duration: 0.82, ease: "none" }, transitionLabel)
            .addLabel(stableLabel)
            .set(visualLayers[nextIndex], { pointerEvents: "auto", zIndex: nextIndex + 1 }, stableLabel)
            .to(visualLayers[currentIndex], { autoAlpha: 0, scale: 0.985, duration: 0.2 }, stableLabel)
            .to(stage, { backgroundColor: story.tone, duration: 0.2 }, stableLabel)
            .to(visualLayers[nextIndex], { autoAlpha: 1, yPercent: 0, scale: 1, duration: 0.2 }, stableLabel)
            .to(progressBars[nextIndex], { scaleX: 1, duration: 0.18 }, stableLabel)
            .set(visualLayers[currentIndex], { pointerEvents: "none" })
            .to({}, { duration: 0.38 });
        });

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
          if (masterTimeline.current === timeline) masterTimeline.current = null;
        };
      },
    );

    return () => {
      masterTimeline.current?.scrollTrigger?.kill();
      masterTimeline.current?.kill();
      masterTimeline.current = null;
      media.revert();
    };
  }, { scope: root });

  return (
    <section ref={root} className="relative isolate py-16 sm:py-20 lg:py-28">
      <Container>
        <SectionHeading eyebrow="Shop by mood" title="Begin with the ritual" copy="Beauty is personal. Start with how you want to feel, then discover the formulas that take you there." />

        <div ref={pin} data-ritual-pin className="mt-12 hidden h-[100svh] min-h-[640px] items-center lg:grid lg:grid-cols-[1fr_.9fr] lg:gap-16 motion-reduce:lg:hidden">
          <div data-ritual-stage className="relative h-[calc(100svh-8rem)] max-h-[780px] min-h-[560px] overflow-hidden rounded-[2rem] bg-[#e3e2d6]">
            {stories.map((story, index) => (
              <div
                key={story.id}
                data-ritual-image={story.id}
                className={`absolute inset-0 overflow-hidden ${index === 0 ? "visible opacity-100" : "invisible opacity-0"}`}
              >
                <Image src={story.image} alt={story.alt} fill sizes="(min-width: 1280px) 46vw, 50vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
                <span className="absolute bottom-8 left-8 rounded-full bg-white/90 px-4 py-2 text-[.62rem] font-bold uppercase tracking-[.12em]">{story.number} · Tasnuhaa ritual</span>
              </div>
            ))}
          </div>

          <div data-ritual-text-viewport className="relative h-[calc(100svh-8rem)] max-h-[780px] min-h-[560px] overflow-hidden">
            <div data-ritual-text-track className="h-[300%]">
              {stories.map((story, index) => (
                <article key={story.id} data-ritual-copy={story.id} className="flex h-1/3 flex-col justify-center">
                  <StoryCopy story={story} />
                  <span className="mt-8 block h-px w-full overflow-hidden bg-ink/15" aria-hidden="true">
                    <span data-ritual-progress className={`block h-full origin-left bg-accent ${index === 0 ? "scale-x-100" : "scale-x-0"}`} />
                  </span>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div data-ritual-mobile className="mt-10 lg:hidden motion-reduce:hidden [@media(max-height:640px)]:hidden">
          <div data-ritual-mobile-stage className="sticky top-[88px] z-10 isolate h-[46svh] min-h-[300px] max-h-[480px] contain-paint overflow-hidden rounded-[1.5rem] bg-[#e3e2d6]">
            {stories.map((story, index) => <div key={story.id} data-ritual-mobile-image={story.id} className={`absolute inset-0 overflow-hidden ${index === 0 ? "visible opacity-100" : "invisible opacity-0"}`}><Image src={story.image} alt={story.alt} fill sizes="(max-width: 1023px) calc(100vw - 2rem), 50vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" /></div>)}
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-full bg-white/95 px-4 py-2 text-[.62rem] font-bold uppercase tracking-[.12em]"><span><span data-ritual-mobile-current>01</span> / 03</span><span>Tasnuhaa ritual</span></div>
          </div>
          <div className="relative z-20 -mt-2 px-3">
            {stories.map((story) => <article key={story.id} data-ritual-mobile-copy={story.id} className="flex min-h-[44svh] flex-col justify-center rounded-[1.35rem] bg-background px-5 py-10"><StoryCopy story={story} /></article>)}
          </div>
        </div>

        <div data-ritual-natural className="mt-12 hidden space-y-4 motion-reduce:block motion-reduce:lg:block lg:hidden [@media(max-height:640px)]:block">
          {stories.map((story) => (
            <article key={story.id} data-ritual-card className="grid min-h-[540px] content-between overflow-hidden rounded-[1.5rem] bg-surface-soft p-6">
              <div className="relative aspect-[1.2] overflow-hidden rounded-[1.1rem]">
                <Image src={story.image} alt={story.alt} fill sizes="(max-width: 639px) calc(100vw - 3rem), (max-width: 1023px) calc(100vw - 5rem), 50vw" className="object-cover" />
              </div>
              <div className="mt-8"><StoryCopy story={story} /></div>
              <span className="mt-8 block h-px w-full bg-accent" />
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
