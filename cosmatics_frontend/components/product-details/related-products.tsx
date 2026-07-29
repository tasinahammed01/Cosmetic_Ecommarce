import { getRelatedProducts } from "@/lib/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/product/product-card";

export function RelatedProducts({ slug, category }: { slug: string; category: string }) {
  const products = getRelatedProducts(slug, category);
  if (!products.length) return null;
  return (
    <section className="overflow-hidden bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Continue the edit" title="You may also like" copy="More authentic formulas selected from the same beauty wardrobe." />
        <div className="no-scrollbar -mr-4 mt-10 grid snap-x snap-mandatory auto-cols-[minmax(278px,82vw)] grid-flow-col gap-4 overflow-x-auto overscroll-x-contain pb-3 pr-4 touch-pan-x [&>*]:snap-start sm:mr-0 sm:grid-flow-row sm:grid-cols-2 sm:overflow-visible sm:pr-0 lg:grid-cols-4">
          {products.map((product) => <ProductCard key={product.id} product={product} featuredMobile />)}
        </div>
      </Container>
    </section>
  );
}
