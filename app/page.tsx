import React from 'react';
import { db } from '@/lib/db';
import { Hero } from '@/components/home/Hero';
import { CategorySection } from '@/components/home/CategorySection';
import { BestsellerSection } from '@/components/home/BestsellerSection';
import { SpecialOffersSection } from '@/components/home/SpecialOffersSection';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { CombosSection } from '@/components/home/CombosSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { HowItWorks } from '@/components/home/HowItWorks';
import { DeliveryAreaSection } from '@/components/home/DeliveryAreaSection';
import { FaqSection } from '@/components/home/FaqSection';
import { FinalCta } from '@/components/home/FinalCta';

export const revalidate = 0; // Dynamic

export default function HomePage() {
  const categories = db.getCategories();
  const products = db.getProducts();
  const offers = db.getOffers();
  const reviews = db.getReviews();

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Category Section */}
      <CategorySection categories={categories} />

      {/* 3. Customer Favourites (Bestsellers) */}
      <BestsellerSection products={products} />

      {/* 4. Today's Delicious Deals */}
      <SpecialOffersSection offers={offers} />

      {/* 5. Why Customers Choose Us */}
      <WhyChooseUs />

      {/* 6. Popular Combos & Feasts */}
      <CombosSection products={products} />

      {/* 7. Loved By Food Lovers (Testimonials) */}
      <TestimonialsSection reviews={reviews} />

      {/* 8. How It Works (4 Steps) */}
      <HowItWorks />

      {/* 9. Delivery Area Check */}
      <DeliveryAreaSection />

      {/* 10. FAQ Section */}
      <FaqSection />

      {/* 11. Final CTA */}
      <FinalCta />
    </div>
  );
}
