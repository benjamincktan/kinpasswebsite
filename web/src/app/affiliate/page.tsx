import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/layout/page-hero";
import { TrendingUp, DollarSign, BarChart3, Link } from "lucide-react";

export const metadata: Metadata = {
  title: "Affiliate Program",
  description: "Earn commissions by promoting KINPASS. Join our affiliate program for bloggers, influencers, and parenting communities in Malaysia.",
  alternates: { canonical: "/affiliate" },
};

const BENEFITS = [
  { icon: DollarSign, title: "Competitive Commission", description: "Earn a commission on every new subscriber who signs up through your unique affiliate link.", color: "#10B981" },
  { icon: Link, title: "Easy Tracking", description: "Get a unique tracking link and dashboard to monitor clicks, signups, and earnings in real time.", color: "#7C3AED" },
  { icon: BarChart3, title: "Monthly Payouts", description: "Receive your earnings monthly via bank transfer. No minimum threshold to start earning.", color: "#3B82F6" },
  { icon: TrendingUp, title: "Growing Platform", description: "KINPASS is expanding rapidly across Malaysia. More users, more activities, more opportunities for you.", color: "#F97316" },
];

export default function AffiliatePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHero
          badge="Earn With Us"
          title="Affiliate Program"
          description="Promote KINPASS to your audience and earn commissions on every new subscriber. Perfect for bloggers, influencers, and parenting communities."
        />

        <section className="py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">Why Join?</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {BENEFITS.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div key={benefit.title} className="rounded-2xl border border-gray-100 bg-white p-7 shadow-card">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl" style={{ backgroundColor: `${benefit.color}12` }}>
                      <Icon className="h-6 w-6" style={{ color: benefit.color }} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">{benefit.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-500">{benefit.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-16 text-center">
              <h2 className="text-2xl font-bold text-gray-900">Who Can Join?</h2>
              <p className="mx-auto mt-3 max-w-2xl text-gray-600">
                Our affiliate program is open to parenting bloggers, family influencers, education content creators, community leaders, and anyone passionate about children&apos;s activities in Malaysia.
              </p>
            </div>

            <div className="mt-12 overflow-hidden rounded-2xl bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 p-8 text-center md:p-12">
              <h2 className="text-2xl font-bold text-white">Apply to Join</h2>
              <p className="mx-auto mt-3 max-w-md text-primary-200/80">
                Tell us about yourself and your audience. We&apos;ll get back to you within 3 business days.
              </p>
              <a href="mailto:partners@kinpass.com" className="mt-6 inline-flex rounded-xl bg-secondary px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-secondary-600">
                Apply Now
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
