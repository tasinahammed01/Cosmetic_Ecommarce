export type Product = {
  id: string;
  brand: string;
  name: string;
  price: number;
  previousPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  badge?: string;
  detail?: string;
};

export type ProductCategory = "makeup" | "skin-care" | "hair-care" | "fragrance" | "k-beauty" | "tools-brushes";
export type ProductType = "lip-products" | "face-products" | "serums" | "moisturizers" | "cleansers" | "sunscreen" | "hair-treatment" | "fragrance" | "tools";

export type ProductVariant = {
  id: string;
  name: string;
  value: string;
  color?: string;
  image?: string;
  price?: number;
  previousPrice?: number;
  stock: number;
  sku?: string;
};

export type ShopProduct = Product & {
  slug: string;
  category: ProductCategory;
  productType: ProductType;
  inStock: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  addedAt: string;
};

export type ProductDetail = ShopProduct & {
  shortDescription: string;
  description: string;
  stock: number;
  sku?: string;
  images: { src: string; alt: string; contain?: boolean }[];
  variants?: ProductVariant[];
  benefits: string[];
  ingredients: string;
  directions: string[];
  concerns?: string[];
  skinTypes?: string[];
  warnings?: string[];
  storyHeading: string;
  storyCopy: string;
};
