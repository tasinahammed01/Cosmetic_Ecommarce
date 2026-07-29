import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ProductExperience } from "@/components/product-details/product-experience";
import { ProductDetailsSections } from "@/components/product-details/product-details-sections";
import { ProductStory } from "@/components/product-details/product-story";
import { ProductReviews } from "@/components/product-details/product-reviews";
import { RelatedProducts } from "@/components/product-details/related-products";
import { productReviews } from "@/data/reviews";
import { shopProducts } from "@/data/shop-products";
import { getProductBySlug } from "@/lib/products";

type ProductPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return shopProducts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const title = `${product.brand} ${product.name} | Tasnuhaa`;
  return {
    title,
    description: product.shortDescription,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: { title, description: product.shortDescription, type: "website", images: [{ url: product.image, alt: product.imageAlt }] },
    twitter: { card: "summary_large_image", title, description: product.shortDescription, images: [product.image] },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const reviews = productReviews.filter((review) => review.productSlug === slug);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images.map(({ src }) => `https://tasnuhaa.com${src}`),
    description: product.shortDescription,
    sku: product.sku,
    brand: { "@type": "Brand", name: product.brand },
    offers: {
      "@type": "Offer",
      url: `https://tasnuhaa.com/product/${product.slug}`,
      priceCurrency: "BDT",
      price: product.price,
      availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
    aggregateRating: product.reviews > 0 ? { "@type": "AggregateRating", ratingValue: product.rating, reviewCount: product.reviews } : undefined,
  };
  return (
    <>
      <Header />
      <main>
        <ProductExperience product={product} />
        <ProductDetailsSections product={product} />
        <ProductStory product={product} />
        <ProductReviews rating={product.rating} reviewCount={product.reviews} reviews={reviews} />
        <RelatedProducts slug={product.slug} category={product.category} />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </>
  );
}
