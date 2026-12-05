import React from 'react';
import HeroSection from '@/components/HeroSection';
import CategorySection from '@/components/CategorySection';
import OfferSection from '@/components/OfferSection';
import FeaturedProducts from '@/components/FeaturedProducts';
import InstagramSection from '@/components/InstagramSection';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <CategorySection />
      <OfferSection />
      <FeaturedProducts />
      <InstagramSection />
    </div>
  );
}
