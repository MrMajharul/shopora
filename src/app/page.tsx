import {
  BestSellersSection,
  BrandStorySection,
  FeaturedCategories,
  HeroSection,
  NewArrivalsSection,
  NewsletterSection,
  PromotionalBanner,
} from "@/components/home";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedCategories />
      <BestSellersSection />
      <PromotionalBanner />
      <NewArrivalsSection />
      <BrandStorySection />
      <NewsletterSection />
    </>
  );
}
