"use client";

import { useCallback, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import type { ShopProduct } from "@/types/product";
import { categoryOptions, selectedFilterCount, sortOptions, type ShopFilters } from "@/lib/shop";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import { FilterPanel } from "./filter-panel";
import { MobileFilterDrawer } from "./mobile-filter-drawer";
import { ActiveFilterChips } from "./active-filter-chips";
import { EmptyResults } from "./empty-results";
import { ShopPagination } from "./shop-pagination";

const pageSize = 6;

export function ShopResults({ products, filters, brands, total }: { products: ShopProduct[]; filters: ShopFilters; brands: string[]; total: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const currentParams = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchValue, setSearchValue] = useState(filters.query ?? "");
  const selectedCount = selectedFilterCount(filters);
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const update = useCallback((changes: Record<string, string | undefined>, resetPage = true) => {
    const next = new URLSearchParams(currentParams.toString());
    Object.entries(changes).forEach(([key, value]) => value ? next.set(key, value) : next.delete(key));
    if (resetPage) next.delete("page");
    router.push(`${pathname}${next.size ? `?${next}` : ""}`, { scroll: false });
  }, [currentParams, pathname, router]);
  const toggleList = (key: "brand" | "type" | "price" | "availability", value: string) => {
    const values = currentParams.get(key)?.split(",").filter(Boolean) ?? [];
    update({ [key]: values.includes(value) ? values.filter((item) => item !== value).join(",") || undefined : [...values, value].join(",") });
  };
  const clearAll = () => { setSearchValue(""); router.push(pathname, { scroll: false }); };
  const remove = (key: string, value?: string) => {
    if (key === "q") setSearchValue("");
    if (["brand", "type", "price", "availability"].includes(key) && value) {
      const values = currentParams.get(key)?.split(",").filter((item) => item && item !== value) ?? [];
      update({ [key]: values.join(",") || undefined });
    } else update({ [key]: undefined });
  };
  const hrefForPage = (page: number) => {
    const next = new URLSearchParams(currentParams.toString());
    if (page > 1) next.set("page", String(page)); else next.delete("page");
    return `${pathname}${next.size ? `?${next}` : ""}#shop-results-heading`;
  };
  const filterProps = {
    filters, brands, onToggle: toggleList,
    onCategory: (value?: string) => update({ category: value }),
    onRating: (value?: number) => update({ rating: value ? String(value) : undefined }),
  };

  return (
    <section className="py-10 sm:py-14">
      <Container>
        <nav aria-label="Shop categories" className="no-scrollbar -mx-4 flex gap-6 overflow-x-auto border-b hairline px-4 sm:mx-0 sm:px-0">
          <button onClick={() => update({ category: undefined })} className={`focus-ring min-h-12 shrink-0 border-b-2 text-[.7rem] font-bold uppercase tracking-[.1em] ${!filters.category ? "border-accent text-accent" : "border-transparent text-muted"}`}>All</button>
          {categoryOptions.map(([value, label]) => <button key={value} onClick={() => update({ category: value })} className={`focus-ring min-h-12 shrink-0 border-b-2 text-[.7rem] font-bold uppercase tracking-[.1em] ${filters.category === value ? "border-accent text-accent" : "border-transparent text-muted"}`}>{label}</button>)}
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[230px_minmax(0,1fr)] xl:grid-cols-[250px_minmax(0,1fr)]">
          <aside aria-label="Product filters" className="hidden lg:block">
            <div className="sticky top-36">
              <div className="flex items-center justify-between border-b hairline pb-3"><h2 className="font-serif text-2xl">Refine</h2>{selectedCount > 0 && <button onClick={clearAll} className="focus-ring text-[.65rem] font-bold uppercase tracking-[.08em] text-accent">Clear all</button>}</div>
              <FilterPanel {...filterProps} />
            </div>
          </aside>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b hairline pb-5">
              <div><h2 id="shop-results-heading" className="scroll-mt-36 font-serif text-2xl sm:text-3xl">{filters.query ? `Results for “${filters.query}”` : filters.category ? categoryOptions.find(([value]) => value === filters.category)?.[1] : "All beauty"}</h2><p aria-live="polite" className="mt-1 text-xs text-muted">{total} {total === 1 ? "product" : "products"} found</p></div>
              <div className="flex w-full flex-wrap items-center justify-start gap-2 sm:w-auto sm:justify-end">
                <form onSubmit={(event) => { event.preventDefault(); update({ q: searchValue.trim() || undefined }); }} className="relative hidden sm:block"><label htmlFor="shop-search" className="sr-only">Search products</label><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" /><input id="shop-search" value={searchValue} onChange={(event) => setSearchValue(event.target.value)} placeholder="Search products" className="focus-ring min-h-11 w-44 rounded-full border hairline bg-transparent pl-9 pr-3 text-xs outline-none xl:w-52" /></form>
                <button onClick={() => setDrawerOpen(true)} className="focus-ring flex min-h-11 items-center gap-2 rounded-full border hairline px-4 text-xs font-bold lg:hidden"><SlidersHorizontal className="size-4" /> Filters {selectedCount > 0 && <span className="grid size-5 place-items-center rounded-full bg-accent text-[.6rem] text-white">{selectedCount}</span>}</button>
                <label className="sr-only" htmlFor="shop-sort">Sort products</label>
                <select id="shop-sort" value={filters.sort} onChange={(event) => update({ sort: event.target.value === "featured" ? undefined : event.target.value })} className="focus-ring min-h-11 rounded-full border hairline bg-transparent px-4 text-xs font-semibold outline-none">
                  {sortOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </div>
            </div>
            <form onSubmit={(event) => { event.preventDefault(); update({ q: searchValue.trim() || undefined }); }} className="relative mt-4 sm:hidden"><label htmlFor="shop-search-mobile" className="sr-only">Search products</label><Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" /><input id="shop-search-mobile" value={searchValue} onChange={(event) => setSearchValue(event.target.value)} placeholder="Search products and brands" className="focus-ring min-h-12 w-full rounded-full border hairline bg-transparent pl-11 pr-4 text-sm outline-none" /></form>
            <div className="mt-5"><ActiveFilterChips filters={filters} onRemove={remove} onClear={clearAll} /></div>
            <div className="mt-7 grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
              {products.length ? products.map((product) => <ProductCard key={product.id} product={product} featuredMobile />) : <EmptyResults onClear={clearAll} hasFilters={selectedCount > 0 || Boolean(filters.query)} />}
            </div>
            <ShopPagination page={filters.page} pages={pages} hrefForPage={hrefForPage} />
          </div>
        </div>
      </Container>
      <MobileFilterDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} count={total} selectedCount={selectedCount} onClear={clearAll} {...filterProps} />
    </section>
  );
}
