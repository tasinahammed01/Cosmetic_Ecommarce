import Link from "next/link";
import { newProducts } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";

export function NewArrivals() {
  return (
    <section className="overflow-hidden bg-[#2f2321] py-16 text-white sm:py-20 lg:py-28">
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-[.7fr_1.3fr]"><div><p className="eyebrow text-[#d5ad78]">Freshly shelved</p><h2 className="mt-4 font-serif text-[clamp(3.4rem,7vw,6.7rem)] font-medium leading-[.82] tracking-[-.05em]">New, and worth knowing</h2><p className="mt-6 max-w-sm text-sm leading-7 text-white/60">The latest formulas to earn a place in our carefully considered edit.</p><Link href="/new" className="focus-ring mt-8 inline-flex min-h-11 items-center border-b border-white/35 text-xs font-bold uppercase tracking-[.12em]">View all new arrivals</Link></div>
          <div className="no-scrollbar -mr-4 flex snap-x gap-4 overflow-x-auto pr-4 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pr-0 lg:-mr-0">{newProducts.map((product, index) => <div key={product.id} className={`min-w-[72vw] snap-start text-ink sm:min-w-0 ${index > 1 ? "sm:hidden" : ""}`}><ProductCard product={product} compact /></div>)}</div>
        </div>
      </Container>
    </section>
  );
}
