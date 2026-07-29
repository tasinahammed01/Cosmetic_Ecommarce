import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/data/home-data";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerGrid } from "@/components/animation/stagger-grid";

export function CategorySection() {
  return (
    <section className="py-16 sm:py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"><SectionHeading eyebrow="Curated departments" title="Beauty, in every form" copy="A considered wardrobe of modern essentials, from first cleanse to finishing touch." /><Link href="/shop" className="focus-ring text-xs font-bold uppercase tracking-[.12em] underline decoration-ink/25 underline-offset-8">Explore all</Link></div>
        <StaggerGrid className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-5 lg:grid-cols-3">
          {categories.map((category, index) => <Link data-stagger key={category.title} href={`/${category.title.toLowerCase().replaceAll(" ", "-").replace("&", "and")}`} className={`focus-ring group relative overflow-hidden rounded-[1.5rem] bg-surface-soft ${index === 0 || index === 5 ? "aspect-[1.12] sm:aspect-[1.22]" : "aspect-[.85] sm:aspect-[1.22]"}`}><Image src={category.image} alt={category.imageAlt} fill sizes="(max-width: 640px) 48vw, 33vw" className={`object-cover transition duration-700 group-hover:scale-105 ${category.position}`} /><div className="absolute inset-0 bg-gradient-to-t from-[#241b19]/70 via-transparent to-transparent" /><div className="absolute bottom-0 left-0 right-0 p-4 text-white sm:p-7"><p className="font-serif text-2xl font-semibold sm:text-4xl">{category.title}</p><div className="mt-1 flex items-center justify-between gap-2"><span className="hidden text-xs text-white/75 sm:block">{category.note}</span><span className="grid size-9 place-items-center rounded-full border border-white/35 transition group-hover:rotate-45 group-hover:bg-white group-hover:text-ink"><ArrowUpRight className="size-4" /></span></div></div></Link>)}
        </StaggerGrid>
      </Container>
    </section>
  );
}
