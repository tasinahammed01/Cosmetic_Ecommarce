import { shopProducts } from "@/data/shop-products";
import { productDetails } from "@/data/product-details";

export function getProductBySlug(slug: string) {
  return productDetails.find((product) => product.slug === slug);
}

export function getProductSlug(product: { id: string; brand: string; name: string; slug?: string }) {
  if (product.slug) return product.slug;
  return shopProducts.find((item) => item.brand === product.brand && item.name === product.name)?.slug;
}

export function getCanonicalProduct(product: { id: string; brand: string; name: string; slug?: string }) {
  return shopProducts.find((item) => item.id === product.id)
    ?? shopProducts.find((item) => item.slug === product.slug)
    ?? shopProducts.find((item) => item.brand === product.brand && item.name === product.name);
}

export function getRelatedProducts(slug: string, category: string, limit = 4) {
  return shopProducts.filter((product) => product.slug !== slug && product.category === category).slice(0, limit);
}
