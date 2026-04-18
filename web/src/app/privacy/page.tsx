import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/layout/page-hero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "KINPASS Privacy Policy. Learn how we collect, use, and protect your personal data under Malaysia's PDPA.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHero badge="Legal" title="Privacy Policy" description="Last updated: March 2026" />

        <section className="py-20">
          <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Section title="1. Introduction">
              <p>KINPASS Sdn Bhd (&ldquo;KINPASS&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is committed to protecting your personal data in accordance with the Personal Data Protection Act 2010 (PDPA) of Malaysia. This Privacy Policy explains how we collect, use, disclose, and safeguard your information.</p>
            </Section>

            <Section title="2. Information We Collect">
              <h3>Account Information</h3>
              <p>Name, email address, phone number, and profile information provided during registration.</p>
              <h3>Children&apos;s Information</h3>
              <p>Child&apos;s name, date of birth, medical notes, allergies, and emergency contact details. This information is collected with parental consent and shared with activity providers for safety purposes.</p>
              <h3>Payment Information</h3>
              <p>Payment details are processed and stored securely by Stripe. KINPASS does not store credit card numbers or bank account details on our servers.</p>
              <h3>Usage Data</h3>
              <p>Booking history, app usage patterns, device information, and location data (with your permission) to improve our services.</p>
            </Section>

            <Section title="3. How We Use Your Information">
              <ul>
                <li>To provide and operate the KINPASS platform</li>
                <li>To process bookings and payments</li>
                <li>To share necessary child safety information with activity providers</li>
                <li>To send booking confirmations, reminders, and service updates</li>
                <li>To improve our platform and develop new features</li>
                <li>To comply with legal obligations</li>
              </ul>
            </Section>

            <Section title="4. Children's Data Protection">
              <p>We take special care with children&apos;s data. IC numbers and emergency contact information are encrypted using AES-256-GCM. Access to children&apos;s data is restricted to the parent/guardian and the booked activity provider. We obtain explicit parental consent before collecting or processing any child&apos;s personal data.</p>
            </Section>

            <Section title="5. Data Sharing">
              <p>We share your information only with:</p>
              <ul>
                <li><strong>Activity Partners:</strong> Child&apos;s name, age, medical notes, and emergency contact for booked classes</li>
                <li><strong>Payment Processors:</strong> Stripe, for processing payments securely</li>
                <li><strong>Service Providers:</strong> Hosting, email, and analytics providers who process data on our behalf</li>
                <li><strong>Legal Requirements:</strong> When required by Malaysian law or regulation</li>
              </ul>
            </Section>

            <Section title="6. Data Security">
              <p>We implement industry-standard security measures including encryption at rest and in transit, access controls, and regular security audits. Sensitive data such as children&apos;s IC numbers are encrypted with AES-256-GCM.</p>
            </Section>

            <Section title="7. Your Rights">
              <p>Under the PDPA, you have the right to:</p>
              <ul>
                <li>Access your personal data held by us</li>
                <li>Correct inaccurate or incomplete personal data</li>
                <li>Withdraw consent for data processing</li>
                <li>Request deletion of your account and associated data</li>
              </ul>
              <p>To exercise these rights, contact us at{" "}
                <a href="mailto:general@kinpass.com" className="font-medium text-primary hover:underline">general@kinpass.com</a>.
              </p>
            </Section>

            <Section title="8. Data Retention">
              <p>We retain your personal data for as long as your account is active or as needed to provide services. Upon account deletion, we will remove your personal data within 30 days, except where retention is required by law.</p>
            </Section>

            <Section title="9. Changes to This Policy">
              <p>We may update this Privacy Policy from time to time. We will notify you of material changes via email or in-app notification.</p>
            </Section>

            <Section title="Contact">
              <p>For privacy-related enquiries, contact our Data Protection Officer at{" "}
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
    <div className="mb-10 [&>h3]:mt-5 [&>h3]:text-base [&>h3]:font-semibold [&>h3]:text-gray-800 [&>p]:mt-3 [&>p]:text-base [&>p]:leading-relaxed [&>p]:text-gray-600 [&>ul]:mt-3 [&>ul]:list-disc [&>ul]:space-y-2 [&>ul]:pl-6 [&>ul]:text-base [&>ul]:text-gray-600 [&_li]:leading-relaxed [&_strong]:font-semibold [&_strong]:text-gray-800">
      <h2 className="text-xl font-bold text-gray-900">{title}</h2>
      {children}
    </div>
  );
}
