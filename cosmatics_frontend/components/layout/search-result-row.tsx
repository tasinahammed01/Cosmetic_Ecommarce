import Image from "next/image";
import Link from "next/link";
import type { ShopProduct } from "@/types/product";
import { formatCurrency } from "@/lib/currency";
import { normalizeSearchText } from "@/lib/product-search";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

function Highlight({ value, query }: { value: string; query: string }) {
  const normalizedQuery = normalizeSearchText(query);
  const normalizedValue = normalizeSearchText(value);
  const index = normalizedValue.indexOf(normalizedQuery);
  if (!normalizedQuery || index < 0) return value;
  return <>{value.slice(0, index)}<mark className="bg-surface-rose text-inherit">{value.slice(index, index + normalizedQuery.length)}</mark>{value.slice(index + normalizedQuery.length)}</>;
}

export function SearchResultRow({ product, query, active, id, onSelect }: { product: ShopProduct; query: string; active: boolean; id: string; onSelect: () => void }) {
  return <Link id={id} role="option" aria-selected={active} href={`/product/${product.slug}`} onClick={onSelect} className={cn("focus-ring group grid min-h-[92px] grid-cols-[68px_minmax(0,1fr)_auto] items-center gap-3 border-b hairline px-2 py-3 transition-colors duration-200 sm:grid-cols-[76px_minmax(0,1fr)_auto] sm:gap-4", active ? "bg-surface-soft" : "hover:bg-ink/[.025]")}>
    <span className="relative aspect-square overflow-hidden rounded-xl bg-surface-soft"><Image src={product.image} alt="" fill sizes="76px" className="object-contain p-2" /></span>
    <span className="min-w-0"><span className="block text-[.58rem] font-bold uppercase tracking-[.13em] text-accent"><Highlight value={product.brand} query={query} /></span><span className="mt-1 block line-clamp-2 text-sm font-semibold leading-5"><Highlight value={product.name} query={query} /></span><span className="mt-1 block text-[.65rem] capitalize text-muted">{product.category.replace("-", " ")} · {product.detail}{!product.inStock && " · Out of stock"}</span></span>
    <span className="flex min-w-[58px] items-center justify-end gap-2 text-right"><span><strong className="block whitespace-nowrap text-xs">{formatCurrency(product.price)}</strong>{product.previousPrice && <span className="mt-1 block whitespace-nowrap text-[.62rem] text-muted line-through">{formatCurrency(product.previousPrice)}</span>}</span><ArrowUpRight aria-hidden className={cn("hidden size-3.5 shrink-0 text-muted transition-[color,transform] duration-200 sm:block", active ? "translate-x-0 text-accent" : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100")} /></span>
  </Link>;
}
