"use client";

import React from "react";
import { HeroSection } from "@/components/section/HeroSection";
import { LatestProductsSection } from "@/components/section/LatestProductsSection";
import { ServicesSection } from "@/components/section/ServicesSection";
import { BrandMarqueeSection } from "@/components/section/BrandMarqueeSection";
import { BlogSection } from "@/components/section/BlogSection";
import { ReferralSection } from "@/components/section/ReferralSection";
import { FAQSection } from "@/components/section/FAQSection";
import { AboutSection } from "@/components/section/AboutSection";
import { ImpactSection } from "@/components/section/ImpactSection";

export function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-neutral-900">
      <HeroSection />
      <LatestProductsSection />
      <ServicesSection />
      <AboutSection />
      <ImpactSection />
      <BlogSection />
      <BrandMarqueeSection />
      <ReferralSection />
      <FAQSection />
    </div>
  );
}

export default HomePage;
