import type { ProductCategory, ProductType, ShopProduct } from "@/types/product";
import { searchProducts } from "@/lib/product-search";

export type ShopSort = "featured" | "newest" | "best-selling" | "price-asc" | "price-desc" | "rating" | "discount";
export type ShopFilters = {
  query?: string;
  category?: ProductCategory;
  brands: string[];
  types: ProductType[];
  prices: string[];
  rating?: 3 | 4;
  availability: string[];
  sort: ShopSort;
  page: number;
};

export const categoryOptions = [
  ["makeup", "Makeup"], ["skin-care", "Skin Care"], ["hair-care", "Hair Care"],
  ["fragrance", "Fragrance"], ["k-beauty", "K-Beauty"], ["tools-brushes", "Tools & Brushes"],
] as const;
export const typeOptions = [
  ["lip-products", "Lip products"], ["face-products", "Face products"], ["serums", "Serums"],
  ["moisturizers", "Moisturizers"], ["cleansers", "Cleansers"], ["sunscreen", "Sunscreen"],
  ["hair-treatment", "Hair treatment"], ["fragrance", "Fragrance"], ["tools", "Tools"],
] as const;
export const priceOptions = [
  ["under-1000", "Under ৳1,000"], ["1000-1499", "৳1,000–৳1,499"], ["1500-1999", "৳1,500–৳1,999"],
  ["2000-2999", "৳2,000–৳2,999"], ["3000-plus", "৳3,000 and above"],
] as const;
export const availabilityOptions = [["in-stock", "In stock"], ["on-sale", "On sale"], ["new", "New arrivals"]] as const;
export const sortOptions: readonly [ShopSort, string][] = [
  ["featured", "Featured"], ["newest", "Newest"], ["best-selling", "Best selling"],
  ["price-asc", "Price: Low to High"], ["price-desc", "Price: High to Low"],
  ["rating", "Highest rated"], ["discount", "Biggest discount"],
];

const categoryValues = new Set<string>(categoryOptions.map(([value]) => value));
const typeValues = new Set<string>(typeOptions.map(([value]) => value));
const priceValues = new Set<string>(priceOptions.map(([value]) => value));
const availabilityValues = new Set<string>(availabilityOptions.map(([value]) => value));
const sortValues = new Set<string>(sortOptions.map(([value]) => value));
const scalar = (value: string | string[] | undefined) => Array.isArray(value) ? value[0] : value;
const list = (value: string | string[] | undefined) => (Array.isArray(value) ? value : value?.split(",") ?? []).filter(Boolean);

export function parseShopFilters(params: Record<string, string | string[] | undefined>, validBrands: string[]): ShopFilters {
  const category = scalar(params.category);
  const sort = scalar(params.sort);
  const rating = Number(scalar(params.rating));
  const page = Number(scalar(params.page));
  return {
    query: scalar(params.q)?.trim().slice(0, 80) || undefined,
    category: category && categoryValues.has(category as ProductCategory) ? category as ProductCategory : undefined,
    brands: list(params.brand).filter((brand) => validBrands.includes(brand)),
    types: list(params.type).filter((type) => typeValues.has(type as ProductType)) as ProductType[],
    prices: list(params.price).filter((price) => priceValues.has(price)),
    rating: rating === 3 || rating === 4 ? rating : undefined,
    availability: list(params.availability).filter((value) => availabilityValues.has(value)),
    sort: sort && sortValues.has(sort as ShopSort) ? sort as ShopSort : "featured",
    page: Number.isInteger(page) && page > 0 ? page : 1,
  };
}

function matchesPrice(product: ShopProduct, range: string) {
  if (range === "under-1000") return product.price < 1000;
  if (range === "1000-1499") return product.price >= 1000 && product.price < 1500;
  if (range === "1500-1999") return product.price >= 1500 && product.price < 2000;
  if (range === "2000-2999") return product.price >= 2000 && product.price < 3000;
  return product.price >= 3000;
}

export function filterAndSortProducts(products: ShopProduct[], filters: ShopFilters) {
  const searched = filters.query ? searchProducts(products, filters.query) : products;
  const filtered = searched.filter((product) =>
    (!filters.category || product.category === filters.category) &&
    (!filters.brands.length || filters.brands.includes(product.brand)) &&
    (!filters.types.length || filters.types.includes(product.productType)) &&
    (!filters.prices.length || filters.prices.some((range) => matchesPrice(product, range))) &&
    (!filters.rating || product.rating >= filters.rating) &&
    (!filters.availability.length || filters.availability.every((value) =>
      value === "in-stock" ? product.inStock : value === "on-sale" ? Boolean(product.previousPrice) : Boolean(product.isNew)
    ))
  );
  return [...filtered].sort((a, b) => {
    if (filters.sort === "newest") return b.addedAt.localeCompare(a.addedAt);
    if (filters.sort === "best-selling") return Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)) || b.reviews - a.reviews;
    if (filters.sort === "price-asc") return a.price - b.price;
    if (filters.sort === "price-desc") return b.price - a.price;
    if (filters.sort === "rating") return b.rating - a.rating;
    if (filters.sort === "discount") return discount(b) - discount(a);
    return Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)) || b.rating - a.rating;
  });
}

const discount = (product: ShopProduct) => product.previousPrice ? (product.previousPrice - product.price) / product.previousPrice : 0;
export const selectedFilterCount = (filters: ShopFilters) => Number(Boolean(filters.category)) + filters.brands.length + filters.types.length + filters.prices.length + Number(Boolean(filters.rating)) + filters.availability.length;
