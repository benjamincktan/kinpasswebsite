import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PartnerHeroSection } from "@/components/partner/partner-hero-section";
import { BenefitsSection } from "@/components/partner/benefits-section";
import { EarningsCalculator } from "@/components/partner/earnings-calculator";
import { PartnerCtaSectionFinal } from "@/components/partner/partner-cta-section";
import { PartnerFaqSection } from "@/components/partner/partner-faq-section";
import { PARTNER_FAQS } from "@/lib/partner-faq-data";

export const metadata: Metadata = {
  title: "Partner With KINPASS — Grow Your Activity Business",
  description:
    "Join Malaysia's leading children's activity marketplace. Free partner dashboard, automatic attendance, revenue analytics, and payouts. Zero upfront cost.",
  alternates: {
    canonical: "/partners",
  },
};

export default function PartnersPage() {
  return (
    <>
      <Header variant="partner" />
      <main id="main-content">
        <PartnerHeroSection />
        <BenefitsSection />
        <EarningsCalculator />
        <PartnerFaqSection />
        <PartnerCtaSectionFinal />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: PARTNER_FAQS.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />
    </>
  );
}
