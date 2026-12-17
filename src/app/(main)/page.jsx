import React from 'react';
import HeroBanner from '@/components/home/HeroBanner';
import FeaturedSection from '@/components/home/FeaturedSection';
import ContactSection from '@/components/home/ContactSection';

export default function HomePage() {
  return (
    <div>
      <HeroBanner />
      <FeaturedSection />
      <ContactSection />
    </div>
  );
}
