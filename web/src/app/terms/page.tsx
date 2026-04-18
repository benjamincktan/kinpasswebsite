import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/layout/page-hero";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "KINPASS Terms of Service. Read our terms and conditions for using the KINPASS platform.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHero badge="Legal" title="Terms of Service" description="Last updated: March 2026" />

        <section className="py-20">
          <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Section title="1. Acceptance of Terms">
              <p>By accessing or using the KINPASS platform (the &ldquo;Service&rdquo;), including our mobile application, website, and partner dashboard, you agree to be bound by these Terms of Service. If you do not agree to these terms, do not use the Service.</p>
            </Section>

            <Section title="2. Description of Service">
              <p>KINPASS is a marketplace platform connecting parents (&ldquo;Users&rdquo;) with children&apos;s activity providers (&ldquo;Partners&rdquo;) in Malaysia. Users can discover, book, and pay for children&apos;s activities using a credit-based system. Partners can manage their classes, rosters, and payments through a dashboard.</p>
            </Section>

            <Section title="3. User Accounts">
              <p>You must be at least 18 years of age to create an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must provide accurate and complete information during registration.</p>
            </Section>

            <Section title="4. Credits and Payments">
              <p>KINPASS operates on a credit-based system. Credits can be acquired through subscription plans or one-time top-ups. All prices are displayed in Malaysian Ringgit (MYR). Credits are non-transferable and have no cash value. Unused credits may or may not roll over depending on your subscription tier.</p>
            </Section>

            <Section title="5. Booking and Cancellation Policy">
              <p>When you book an activity, credits are deducted from your account immediately. Our cancellation policy is as follows:</p>
              <ul>
                <li><strong>Standard Cancellation:</strong> Cancellations must be requested at least <u>12 hours prior</u> to the scheduled session. Credits used for these bookings will be reimbursed in full.</li>
                <li><strong>Late Cancellation:</strong> Cancellations made <u>less than 12 hours</u> of the scheduled session are subject to a penalty fee of <u>RM 2 per credit used</u>. Credits will be reimbursed to your account only after the penalty fee has been successfully processed via credit card.</li>
                <li><strong>No-Show Policy:</strong> A penalty fee of <u>RM 2 per credit used</u> applies to all &ldquo;No-Shows&rdquo; after confirmed bookings. Upon successful payment of the fee, <u>50% of the credits used</u> for the booking will be reimbursed to your account.</li>
                <li><strong>Partner Cancellation:</strong> KINPASS partners reserve the right to cancel sessions due to business disruptions or insufficient participation. Users will be notified at least <u>3 hours before</u> the session, and all credits will be reimbursed in full.</li>
              </ul>
              <p>A saved payment method is required before you can make a booking. If a penalty fee cannot be charged at the time of cancellation, your account will be temporarily restricted until the outstanding amount is settled. Appeals (e.g. medical emergencies) are reviewed by our operations team upon request and require supporting evidence.</p>
            </Section>

            <Section title="6. Partner Obligations">
              <p>Partners are responsible for delivering the activities as described, maintaining appropriate certifications and insurance, ensuring the safety of all participants, and complying with all applicable Malaysian laws and regulations.</p>
            </Section>

            <Section title="7. Privacy and Data Protection">
              <p>Your use of the Service is also governed by our <a href="/privacy" className="font-medium text-primary hover:underline">Privacy Policy</a>. We comply with the Personal Data Protection Act 2010 (PDPA) of Malaysia. Special protections apply to children&apos;s data, including parental consent requirements for processing data of minors under 18.</p>
            </Section>

            <Section title="8. Intellectual Property">
              <p>The KINPASS name, logo, app, website, and all associated content are the intellectual property of KINPASS Sdn Bhd. You may not reproduce, distribute, or create derivative works without our written consent.</p>
            </Section>

            <Section title="9. Limitation of Liability">
              <p>KINPASS acts as a marketplace connecting Users and Partners. We do not directly provide activity services. While we vet Partners and maintain quality standards, we are not liable for injuries, damages, or losses arising from activities booked through the platform.</p>
            </Section>

            <Section title="10. Changes to Terms">
              <p>We may modify these Terms at any time. We will notify you of material changes via email or in-app notification. Continued use of the Service after changes constitutes acceptance of the updated Terms.</p>
            </Section>

            <Section title="11. Governing Law">
              <p>These Terms are governed by the laws of Malaysia. Any disputes shall be resolved in the courts of Kuala Lumpur, Malaysia.</p>
            </Section>

            <Section title="Contact">
              <p>For questions about these Terms, contact us at{" "}
                <a href="mailto:general@kinpass.com" className="font-medium text-primary hover:underline">general@kinpass.com</a>.
              </p>
            </Section>
          </article>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-10 [&>p]:mt-3 [&>p]:text-base [&>p]:leading-relaxed [&>p]:text-gray-600 [&>ul]:mt-3 [&>ul]:list-disc [&>ul]:space-y-2 [&>ul]:pl-6 [&>ul]:text-base [&>ul]:text-gray-600 [&_li]:leading-relaxed [&_strong]:font-semibold [&_strong]:text-gray-800">
      <h2 className="text-xl font-bold text-gray-900">{title}</h2>
      {children}
    </div>
  );
}
