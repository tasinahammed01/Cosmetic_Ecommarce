import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { imageAssets } from "@/data/image-assets";

export function ShopHero({ count }: { count: number }) {
  return (
    <section className="border-b hairline bg-surface-soft">
      <Container className="grid items-center gap-6 py-10 sm:py-14 lg:grid-cols-[1fr_360px] lg:py-16">
        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className="text-xs text-muted"><Link href="/" className="focus-ring hover:text-ink">Home</Link><span aria-hidden className="mx-2">/</span><span>Shop</span></nav>
          <p className="eyebrow mt-8 text-accent">The beauty collection</p>
          <h1 className="mt-3 max-w-3xl text-balance font-serif text-[clamp(2.65rem,13vw,3.2rem)] font-medium leading-[.88] tracking-[-.045em] sm:text-[clamp(3.2rem,7vw,6.4rem)] sm:leading-[.84] sm:tracking-[-.05em]">Find your everyday icons</h1>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-xl text-sm leading-7 text-muted sm:text-base">From first cleanse to finishing colour, discover formulas selected for authenticity, performance and the pleasure of daily use.</p>
            <p className="shrink-0 text-xs font-bold uppercase tracking-[.1em]">{count} products</p>
          </div>
        </div>
        <div className="relative hidden aspect-[1.35] overflow-hidden rounded-[1.7rem] lg:block">
          <Image src={imageAssets.beautyFlatlay} alt="Perfume, serum, blush and lipstick arranged in warm light" fill sizes="360px" className="object-cover" priority />
          <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-[.62rem] font-bold uppercase tracking-[.1em]">The Tasnuhaa edit <ArrowRight className="size-3" /></span>
        </div>
      </Container>
    </section>
  );
}
