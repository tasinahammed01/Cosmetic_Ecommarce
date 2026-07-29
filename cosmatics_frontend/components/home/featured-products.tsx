import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredProducts } from "@/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerGrid } from "@/components/animation/stagger-grid";
import { ProductCard } from "@/components/product/product-card";

export function FeaturedProducts() {
  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-28">
      <Container>
        <div className="flex items-end justify-between gap-5">
          <SectionHeading
            eyebrow="Most wanted"
            title="The beauty shelf, edited"
            copy="Tried, loved and repurchased—these are the formulas earning a permanent place."
          />
          <Link href="/bestsellers" className="focus-ring hidden items-center gap-2 text-xs font-bold uppercase tracking-[.12em] sm:flex">
            Shop bestsellers <ArrowRight className="size-4" />
          </Link>
        </div>
        <StaggerGrid className="no-scrollbar -mr-4 mt-10 grid snap-x snap-mandatory auto-cols-[minmax(278px,82vw)] grid-flow-col gap-4 overflow-x-auto overscroll-x-contain pb-3 pr-4 touch-pan-x [&>*]:snap-start sm:mr-0 sm:mt-14 sm:grid-flow-row sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pr-0 sm:pb-0 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} featuredMobile />
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}
