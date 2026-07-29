import { cn } from "@/lib/utils";

export function SectionHeading({ eyebrow, title, copy, align = "left", className }: { eyebrow: string; title: string; copy?: string; align?: "left" | "center"; className?: string }) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <p className="eyebrow mb-3 text-accent">{eyebrow}</p>
      <h2 className="font-serif text-[clamp(2.5rem,5vw,4.8rem)] font-medium leading-[.92] tracking-[-.035em] text-balance">{title}</h2>
      {copy && <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">{copy}</p>}
    </div>
  );
}
