import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/home/hero-section";
import { BenefitsSection } from "@/components/home/benefits-section";
import { CategorySection } from "@/components/home/category-section";
import { FeaturedProducts } from "@/components/home/featured-products";
import { EditorialBanner } from "@/components/home/editorial-banner";
import { NewArrivals } from "@/components/home/new-arrivals";
import { BeautyRitualSection } from "@/components/home/beauty-ritual-section";
import { BrandPromise } from "@/components/home/brand-promise";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { SocialGallery } from "@/components/home/social-gallery";
import { NewsletterSection } from "@/components/home/newsletter-section";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <BenefitsSection />
        <CategorySection />
        <FeaturedProducts />
        <EditorialBanner />
        <NewArrivals />
        <BeautyRitualSection />
        <BrandPromise />
        <TestimonialsSection />
        <SocialGallery />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
}
