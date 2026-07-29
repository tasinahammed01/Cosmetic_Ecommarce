import { ProductCard } from "@/components/product/product-card";
import { Container } from "@/components/ui/container";
import { shopProducts } from "@/data/shop-products";
import type { CartLine } from "@/stores/commerce-store";

export function CartRecommendations({ lines }: { lines: CartLine[] }) {
  const ids = new Set(lines.map(({ productId }) => productId));
  const categories = new Set(lines.map((line) => shopProducts.find(({ id }) => id === line.productId)?.category).filter(Boolean));
  const products = shopProducts.filter((product) => !ids.has(product.id) && (!categories.size || categories.has(product.category))).slice(0, 4);
  if (!products.length) return null;
  return <section className="overflow-hidden border-t hairline bg-surface py-16 sm:py-24"><Container><p className="eyebrow text-accent">Selected for you</p><h2 className="mt-3 font-serif text-4xl font-medium sm:text-5xl">Complete your ritual</h2><div className="no-scrollbar -mr-4 mt-9 grid snap-x snap-mandatory auto-cols-[minmax(268px,78vw)] grid-flow-col gap-4 overflow-x-auto pr-4 [&>*]:snap-start sm:mr-0 sm:grid-flow-row sm:grid-cols-2 sm:overflow-visible sm:pr-0 lg:grid-cols-4">{products.map((product) => <ProductCard key={product.id} product={product} featuredMobile />)}</div></Container></section>;
}
