import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/home/hero-section";
import { CategoriesSection } from "@/components/home/categories-section";
import { HowItWorksSection } from "@/components/home/how-it-works-section";
import { PlansSection } from "@/components/home/plans-section";
import { StatsSection } from "@/components/home/stats-section";
import { PartnerCtaSection } from "@/components/home/partner-cta-section";
import { DownloadSection } from "@/components/home/download-section";

export const metadata: Metadata = {
  title: "KINPASS — Discover & Book Children's Activities in Malaysia",
  description:
    "Browse and book hundreds of children's activities in Malaysia — swimming, arts, STEM, music, martial arts and more. Credit-based booking for children aged 2-14.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Header variant="user" />
      <main id="main-content">
        <HeroSection />
        <CategoriesSection />
        <HowItWorksSection />
        <PlansSection />
        <StatsSection />
        <PartnerCtaSection />
        <DownloadSection />
      </main>
      <Footer />
    </>
  );
}
