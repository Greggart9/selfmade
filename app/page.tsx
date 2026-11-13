import React from "react";
import { HeroSection } from "@/components/storefront/home/HeroSection";
import { FeaturedDrops } from "@/components/storefront/home/FeaturedDrops";
import { ManifestoSection } from "@/components/storefront/home/ManifestoSection";
import { ServicesBanner } from "@/components/storefront/home/ServicesBanner";
import { VipClubSection } from "@/components/storefront/home/VipClubSection";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col bg-white">
      {/* 1. Hero Section (Scarcity hook, headline, primary CTAs) */}
      <HeroSection />

      {/* 2. Featured Drops Showcase (3-4 Limited 101 Pieces) */}
      <FeaturedDrops />

      {/* 3. The 101 Standard & Scarcity Manifesto */}
      <ManifestoSection />

      {/* 4. Creative Strategy & 1:1 Consulting Preview */}
      <ServicesBanner />

      {/* 5. VIP Drop Alerts & Selfmade Stars Loyalty Capture */}
      <VipClubSection />
    </main>
  );
}
