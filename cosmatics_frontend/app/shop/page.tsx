import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ShopHero } from "@/components/shop/shop-hero";
import { ShopResults } from "@/components/shop/shop-results";
import { shopBrands, shopProducts } from "@/data/shop-products";
import { filterAndSortProducts, parseShopFilters } from "@/lib/shop";

export const metadata: Metadata = {
  title: "Shop Authentic Beauty | Tasnuhaa",
  description: "Shop Tasnuhaa's curated collection of authentic makeup, skincare, hair care, K-Beauty and fragrance in Bangladesh.",
};

type ShopPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const filters = parseShopFilters(await searchParams, shopBrands);
  const filteredProducts = filterAndSortProducts(shopProducts, filters);
  const pageSize = 6;
  const pages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  filters.page = Math.min(filters.page, pages);
  const start = (filters.page - 1) * pageSize;
  const products = filteredProducts.slice(start, start + pageSize);

  return (
    <>
      <Header />
      <main>
        <ShopHero count={shopProducts.length} />
        <ShopResults
          key={JSON.stringify(filters)}
          products={products}
          filters={filters}
          brands={shopBrands}
          total={filteredProducts.length}
        />
      </main>
      <Footer />
    </>
  );
}
