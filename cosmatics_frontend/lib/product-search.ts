import { productDetails } from "@/data/product-details";
import type { ShopProduct } from "@/types/product";

const categoryAliases: Record<string, string> = {
  makeup: "makeup cosmetics",
  "skin-care": "skin care skincare",
  "hair-care": "hair care haircare",
  fragrance: "fragrance perfume",
  "k-beauty": "k beauty korean skin care korean skincare",
  "tools-brushes": "tools brushes",
};

export function normalizeSearchText(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[’'`]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();
}

export function getProductSearchText(product: ShopProduct) {
  const detail = productDetails.find(({ id }) => id === product.id);
  return normalizeSearchText([
    product.name,
    product.brand,
    product.brand.replace(/&/g, "a"),
    categoryAliases[product.category],
    product.productType,
    product.isNew && "new new arrivals",
    product.isBestSeller && "bestseller popular",
    detail?.concerns?.join(" "),
    detail?.skinTypes?.join(" "),
    detail?.variants?.flatMap(({ name, value }) => [name, value]).join(" "),
  ].filter(Boolean).join(" "));
}

export function searchProducts<T extends ShopProduct>(products: readonly T[], query: string): T[] {
  const normalized = normalizeSearchText(query);
  if (!normalized) return [...products];
  const terms = normalized.split(" ");
  return products.filter((product) => {
    const searchable = getProductSearchText(product);
    return terms.every((term) => searchable.includes(term));
  });
}
