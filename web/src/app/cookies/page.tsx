import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/layout/page-hero";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "KINPASS Cookie Policy. Learn how we use cookies and similar technologies on our website.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHero badge="Legal" title="Cookie Policy" description="Last updated: March 2026" />

        <section className="py-20">
          <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Section title="What Are Cookies?">
              <p>Cookies are small text files stored on your device when you visit a website. They help us provide a better experience by remembering your preferences and understanding how you use our site.</p>
            </Section>

            <Section title="Cookies We Use">
              <h3>Essential Cookies</h3>
              <p>Required for the website to function properly. These cannot be disabled. They include session management and security-related cookies.</p>
              <h3>Analytics Cookies</h3>
              <p>Help us understand how visitors interact with our website by collecting anonymous usage data. We use this information to improve our site and services.</p>
              <h3>Preference Cookies</h3>
              <p>Remember your settings and preferences, such as language selection, so you don&apos;t have to re-enter them each time you visit.</p>
            </Section>

            <Section title="Managing Cookies">
              <p>You can control and manage cookies through your browser settings. Most browsers allow you to:</p>
              <ul>
                <li>View what cookies are stored and delete them individually</li>
                <li>Block third-party cookies</li>
                <li>Block cookies from specific sites</li>
                <li>Block all cookies</li>
                <li>Delete all cookies when you close your browser</li>
              </ul>
              <p>Please note that disabling cookies may affect the functionality of the KINPASS website.</p>
            </Section>

            <Section title="Third-Party Cookies">
              <p>Some cookies on our site are set by third-party services we use:</p>
              <ul>
                <li><strong>Stripe:</strong> For secure payment processing</li>
                <li><strong>Sentry:</strong> For error tracking and performance monitoring</li>
              </ul>
            </Section>

            <Section title="Updates">
              <p>We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated revision date.</p>
            </Section>

            <Section title="Contact">
              <p>If you have questions about our use of cookies, contact us at{" "}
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
