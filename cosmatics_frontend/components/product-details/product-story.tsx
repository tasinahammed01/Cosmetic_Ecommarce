import Image from "next/image";
import { Check } from "lucide-react";
import type { ProductDetail } from "@/types/product";
import { Container } from "@/components/ui/container";

export function ProductStory({ product }: { product: ProductDetail }) {
  const visual = product.images[1] ?? product.images[0];
  return (
    <section className="py-20 sm:py-28">
      <Container className="grid items-center gap-10 lg:grid-cols-[1.08fr_.92fr] lg:gap-16">
        <div className="relative aspect-[1.15] overflow-hidden rounded-[1.8rem] bg-surface-soft">
          <Image src={visual.src} alt={visual.alt} fill sizes="(max-width: 1023px) calc(100vw - 2rem), 54vw" className={visual.contain ? "object-contain p-10" : "object-cover"} />
        </div>
        <div>
          <p className="eyebrow text-accent">The product story</p>
          <h2 className="mt-4 max-w-xl font-serif text-[clamp(3rem,5vw,5.5rem)] font-medium leading-[.88] tracking-[-.04em]">{product.storyHeading}</h2>
          <p className="mt-6 max-w-xl text-sm leading-7 text-muted sm:text-base">{product.storyCopy}</p>
          <ul className="mt-8 space-y-4">{product.benefits.map((benefit) => <li key={benefit} className="flex items-start gap-3 text-sm"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-surface-rose"><Check className="size-3 text-accent-dark" /></span>{benefit}</li>)}</ul>
        </div>
      </Container>
    </section>
  );
}
