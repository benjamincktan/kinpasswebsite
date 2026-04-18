import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/layout/page-hero";
import { Gift, UserPlus, CreditCard, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "Refer A Friend",
  description: "Share KINPASS with friends and family. Both of you earn bonus credits when they sign up and make their first booking.",
  alternates: { canonical: "/referral" },
};

const STEPS = [
  { icon: UserPlus, title: "Share Your Code", description: "Open the KINPASS app and find your unique referral code in your Profile. Share it with friends and family.", color: "#7C3AED" },
  { icon: Gift, title: "Friend Signs Up", description: "Your friend downloads KINPASS, creates an account, and enters your referral code during signup.", color: "#F97316" },
  { icon: CreditCard, title: "Both Earn Credits", description: "When your friend makes their first booking, both of you receive bonus credits added to your accounts.", color: "#10B981" },
  { icon: Heart, title: "Keep Sharing", description: "There's no limit to how many friends you can refer. The more you share, the more credits you earn.", color: "#EC4899" },
];

export default function ReferralPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHero
          badge="Refer & Earn"
          title="Refer A Friend"
          description="Share the joy of KINPASS. Earn bonus credits when your friends sign up and book their first activity."
        />

        <section className="py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">How It Works</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div key={step.title} className="relative rounded-2xl border border-gray-100 bg-white p-7 shadow-card text-center">
                    <div className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">{i + 1}</div>
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl" style={{ backgroundColor: `${step.color}12` }}>
                      <Icon className="h-7 w-7" style={{ color: step.color }} />
                    </div>
                    <h3 className="font-bold text-gray-900">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-500">{step.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-16 overflow-hidden rounded-2xl bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 p-8 text-center md:p-12">
              <h2 className="text-2xl font-bold text-white">Ready to Start Earning?</h2>
              <p className="mx-auto mt-3 max-w-md text-primary-200/80">
                Download the KINPASS app and find your referral code in Profile. Every friend you refer earns you bonus credits.
              </p>
              <Link href="/#download" className="mt-6 inline-flex rounded-xl bg-secondary px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-secondary-600">
                Download the App
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
