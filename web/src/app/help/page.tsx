import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/layout/page-hero";
import { CreditCard, CalendarX, Users, Smartphone, ShieldCheck, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Help Center",
  description: "Find answers to frequently asked questions about KINPASS — bookings, credits, cancellations, and more.",
  alternates: { canonical: "/help" },
};

const FAQS = [
  {
    icon: CreditCard,
    question: "How do credits work?",
    answer: "Credits are your booking currency on KINPASS. Each activity costs a set number of credits. Subscribe to a plan to get monthly credits, or top up as you go. Credits are deducted instantly when you book.",
    color: "#7C3AED",
  },
  {
    icon: CalendarX,
    question: "What is the cancellation policy?",
    answer: "Standard Cancellation: Cancel at least 12 hours before the session for a full credit refund, no penalty. Late Cancellation: Cancellations made less than 12 hours before the session are subject to a penalty fee of RM 2 per credit used, charged to your card. Credits are refunded only after the penalty has been successfully processed. No-Show: A penalty fee of RM 2 per credit used applies. Upon successful payment of the fee, 50% of the credits used are refunded. Partner Cancellation: If a KINPASS partner cancels, you will be notified at least 3 hours before the session and all credits will be fully reimbursed. A saved card is required to book — appeals (medical, emergency) can be submitted to support with evidence.",
    color: "#EF4444",
  },
  {
    icon: Users,
    question: "Can I add multiple children?",
    answer: "Yes. You can add as many children to your account as needed. Each child has their own profile with age, medical notes, and emergency contact details — which are shared with activity providers for safety.",
    color: "#3B82F6",
  },
  {
    icon: Smartphone,
    question: "How do I check in at a class?",
    answer: "When you arrive at the venue, open the KINPASS app and show your booking QR code to the instructor. They will scan it to mark attendance. If you forget to check in, you will be auto-marked as attended after 48 hours.",
    color: "#10B981",
  },
  {
    icon: ShieldCheck,
    question: "Is my payment information secure?",
    answer: "Absolutely. All payments are processed through Stripe, a globally trusted payment platform. KINPASS never stores your card details directly — they are securely handled by Stripe.",
    color: "#F59E0B",
  },
  {
    icon: HelpCircle,
    question: "How do I change or cancel my subscription?",
    answer: "Go to your Profile in the app and tap Membership. You can upgrade, downgrade, pause (up to 2 times per year for 30 days each), or cancel your subscription. Cancellation takes effect at the end of your current billing period.",
    color: "#6366F1",
  },
];

export default function HelpPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHero
          badge="Support"
          title="Help Center"
          description="Find answers to common questions about KINPASS bookings, credits, cancellations, and more."
        />

        <section className="py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-5">
              {FAQS.map((faq) => {
                const Icon = faq.icon;
                return (
                  <details
                    key={faq.question}
                    className="group rounded-2xl border border-gray-200 bg-white shadow-card open:shadow-card-hover"
                  >
                    <summary className="flex cursor-pointer items-center gap-4 p-6 sm:p-7">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                        style={{ backgroundColor: `${faq.color}12` }}
                      >
                        <Icon className="h-5 w-5" style={{ color: faq.color }} />
                      </div>
                      <h3 className="flex-1 text-lg font-bold text-gray-900">{faq.question}</h3>
                      <span className="shrink-0 text-gray-300 transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <div className="border-t border-gray-100 px-6 pb-6 pt-4 sm:px-7 sm:pl-[4.5rem]">
                      <p className="text-sm leading-relaxed text-gray-600">{faq.answer}</p>
                    </div>
                  </details>
                );
              })}
            </div>

            <div className="mt-16 rounded-2xl bg-primary-50 p-8 text-center">
              <h2 className="text-xl font-bold text-gray-900">Still have questions?</h2>
              <p className="mt-2 text-sm text-gray-600">
                Can&apos;t find what you&apos;re looking for? Reach out to our team.
              </p>
              <a
                href="/contact"
                className="mt-4 inline-flex rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
              >
                Contact Us
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((faq) => ({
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
