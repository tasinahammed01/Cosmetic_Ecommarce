import Image from "next/image";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { imageAssets } from "@/data/image-assets";

export function BrandPromise() {
  return <section className="bg-surface-soft py-20 sm:py-28"><Container><div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20"><div className="relative aspect-[1.1] overflow-hidden rounded-[2rem]"><Image src={imageAssets.vanityCollection} alt="A curated vanity of complexion, skincare and fragrance products" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" /><div className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 text-[.65rem] font-bold uppercase tracking-[.12em] backdrop-blur">Selected, never crowded</div></div><div><p className="eyebrow text-accent">The Tasnuhaa promise</p><h2 className="mt-4 font-serif text-[clamp(3.2rem,6vw,6rem)] font-medium leading-[.85] tracking-[-.05em]">Beauty you can believe in</h2><p className="mt-7 max-w-xl text-sm leading-7 text-muted sm:text-base">We built Tasnuhaa around a simple idea: finding beautiful, effective products should feel exciting—not uncertain. Every formula is selected for authenticity, relevance and real-life wear.</p><ul className="mt-7 grid gap-3 text-sm sm:grid-cols-2">{["Authenticity checked", "Thoughtfully curated", "Bangladesh-wide delivery", "Human beauty guidance"].map((item) => <li key={item} className="flex items-center gap-3"><span className="grid size-6 place-items-center rounded-full bg-surface-rose"><Check className="size-3 text-accent" /></span>{item}</li>)}</ul><ButtonLink href="/about" className="mt-9">Our story</ButtonLink></div></div></Container></section>;
}
