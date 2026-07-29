import { benefits } from "@/data/home-data";
import { Container } from "@/components/ui/container";

export function BenefitsSection() {
  return (
    <section aria-label="Why shop with Tasnuhaa" className="border-b border-t hairline bg-surface">
      <Container className="grid grid-cols-2 gap-y-1 py-5 md:grid-cols-4 md:py-7">
        {benefits.map(({ icon: Icon, title, copy }, index) => <div key={title} className={`flex min-w-0 items-center gap-2 px-1 py-3 sm:gap-3 sm:px-5 ${index % 2 ? "border-l hairline" : ""} md:border-l md:first:border-l-0`}><div className="grid size-9 shrink-0 place-items-center rounded-full bg-surface-soft"><Icon className="size-4 text-accent" /></div><div className="min-w-0"><h2 className="text-[.58rem] font-bold uppercase leading-4 tracking-[.05em] sm:text-xs sm:tracking-[.08em]">{title}</h2><p className="mt-1 hidden text-[.68rem] text-muted sm:block">{copy}</p></div></div>)}
      </Container>
    </section>
  );
}
