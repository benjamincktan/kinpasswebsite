import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/layout/page-hero";
import { MapPin, Clock, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join the KINPASS team. We're building Malaysia's leading children's activity platform and looking for passionate people to help us grow.",
  alternates: { canonical: "/careers" },
};

const POSITIONS = [
  {
    title: "Full-Stack Engineer",
    team: "Engineering",
    location: "Kuala Lumpur / Remote",
    type: "Full-time",
    description: "Build and ship features across our React Native mobile app, Next.js dashboards, and Hono API. TypeScript proficiency required.",
  },
  {
    title: "Product Designer",
    team: "Design",
    location: "Kuala Lumpur",
    type: "Full-time",
    description: "Design delightful experiences for parents and activity providers. Own the end-to-end design process from research to pixel-perfect handoff.",
  },
  {
    title: "Partnership Manager",
    team: "Growth",
    location: "Kuala Lumpur",
    type: "Full-time",
    description: "Onboard and support activity providers across Malaysia. Build relationships, solve problems, and grow our partner network.",
  },
  {
    title: "Marketing Executive",
    team: "Marketing",
    location: "Kuala Lumpur",
    type: "Full-time",
    description: "Drive user acquisition through content marketing, social media, and community campaigns. Experience with the Malaysian market preferred.",
  },
];

export default function CareersPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHero
          badge="Join Us"
          title="Careers at KINPASS"
          description="Help us build the future of children's activities in Malaysia. We're looking for people who care about making a difference for families."
        />

        <section className="py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold text-gray-900">Open Positions</h2>
              <p className="mt-3 text-lg text-gray-500">
                We&apos;re a small team with big ambitions. Every role has real impact.
              </p>
            </div>

            <div className="space-y-4">
              {POSITIONS.map((position) => (
                <a
                  key={position.title}
                  href="mailto:general@kinpass.com"
                  className="group block rounded-2xl border border-gray-200 bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover sm:p-8"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex-1">
                      <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary">{position.team}</div>
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary">{position.title}</h3>
                      <p className="mt-2 text-sm text-gray-500">{position.description}</p>
                      <div className="mt-3 flex flex-wrap gap-3">
                        <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                          <MapPin className="h-3.5 w-3.5" /> {position.location}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                          <Clock className="h-3.5 w-3.5" /> {position.type}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 shrink-0 text-gray-300 transition-colors group-hover:text-primary" />
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-12 rounded-2xl bg-primary-50 p-8 text-center">
              <h3 className="text-lg font-bold text-gray-900">Don&apos;t see your role?</h3>
              <p className="mt-2 text-sm text-gray-600">
                We&apos;re always looking for talented people. Send your CV to{" "}
                <a href="mailto:general@kinpass.com" className="font-medium text-primary hover:underline">
                  general@kinpass.com
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            POSITIONS.map((pos) => ({
              "@context": "https://schema.org",
              "@type": "JobPosting",
              title: pos.title,
              description: pos.description,
              employmentType: pos.type === "Full-time" ? "FULL_TIME" : "PART_TIME",
              hiringOrganization: {
                "@type": "Organization",
                name: "KINPASS",
                sameAs: "https://kinpass.com",
                logo: "https://kinpass.com/images/logo/Kin%20Pass_Logo.png",
              },
              jobLocation: {
                "@type": "Place",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: pos.location?.includes("Remote") ? "Remote" : "Kuala Lumpur",
                  addressCountry: "MY",
                },
              },
              datePosted: "2026-03-01",
            }))
          ),
        }}
      />
    </>
  );
}
