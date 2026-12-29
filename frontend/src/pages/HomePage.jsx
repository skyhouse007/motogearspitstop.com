import React from 'react';
import SeoHead from '@/components/SeoHead';
import HeroSection from '@/components/home/HeroSection';
import { DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE } from '@/config/seo';
import { buildTitle } from '@/utils/seoText';
import { organizationSchema, websiteSchema } from '@/utils/jsonLd';
import CategoryShowcase from '@/components/home/CategoryShowcase';
import FeaturedDealsBanner from '@/components/home/FeaturedDealsBanner';
import ShopByBrands from '@/components/home/ShopByBrands';
import WhatsAppCommunity from '@/components/home/WhatsAppCommunity';
import NewArrivals from '@/components/home/NewArrivals';
import ShopBySpecificBrands from '@/components/home/ShopBySpecificBrands';
import ShopByBikeShowcase from '@/components/home/ShopByBikeShowcase';
import FeaturedCollections from '@/components/home/FeaturedCollections';
import ModernTechSection from '@/components/home/ModernTechSection';
import RidingGearShowcase from '@/components/home/RidingGearShowcase';
import TouringShowcase from '@/components/home/TouringShowcase';

const HomePage = () => {
  return (
    <>
      <SeoHead
        title={buildTitle('Premium Motorcycle Accessories & Riding Gear for Indian Riders')}
        description={DEFAULT_DESCRIPTION}
        canonicalPath="/"
        ogImage={DEFAULT_OG_IMAGE}
        jsonLd={[organizationSchema(), websiteSchema()]}
      />
      <div className="bg-white min-h-screen">
        <HeroSection />
        <CategoryShowcase />
        <FeaturedDealsBanner />
        <ShopByBrands />
        <WhatsAppCommunity />
        <NewArrivals />
        <ShopBySpecificBrands />
        <ShopByBikeShowcase />
        <FeaturedCollections />
        <ModernTechSection />
        <RidingGearShowcase />
        <TouringShowcase />
      </div>
    </>
  );
};

export default HomePage;
