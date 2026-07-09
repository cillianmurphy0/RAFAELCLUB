"use client";

import AnnouncementBanner from "@/components/AnnouncementBanner";
import LuxuryNav from "@/components/LuxuryNav";
import DualAssetHero from "@/components/DualAssetHero";
import TrustBentoGrid from "@/components/TrustBentoGrid";
import ReviewsSection from "@/components/ReviewsSection";
import ThreeStepConcierge from "@/components/ThreeStepConcierge";
import FAQSection from "@/components/FAQSection";
import LuxuryFooter from "@/components/LuxuryFooter";

export default function Home() {
  return (
    <>
      <AnnouncementBanner />
      <LuxuryNav />

      <main style={{ overflowX: "hidden", background: "#F8F7F4" }}>
        <DualAssetHero />
        <TrustBentoGrid />
        <ReviewsSection />
        <ThreeStepConcierge />
        <FAQSection />
        <LuxuryFooter />
      </main>
    </>
  );
}
