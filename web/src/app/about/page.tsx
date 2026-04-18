import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/layout/page-hero";
import { Flame, TrendingUp, Heart, Compass } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "KINPASS is Malaysia's leading children's activity discovery and booking platform. Learn about our mission to connect families with the best children's activities.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    icon: Flame,
    title: "Ignite The Spark",
    quote: "Curiosity is our compass; discovery is our destination.",
    description: "We believe every child is a universe of untapped potential. We exist to lower the barriers to exploration, ensuring that 'trying something new' is effortless, affordable, and exciting. We don't just fill schedules; we ignite the lifelong passions that define a child's future.",
    color: "#F97316",
  },
  {
    icon: TrendingUp,
    title: "Room For Betterment",
    quote: "Turning underutilized capacity into unlocked opportunity.",
    description: "We are obsessed with efficiency. For our partners, we are the bridge between an empty seat and a new regular client. We treat every 'perishable' session as a chance to grow a business and spark a mind, ensuring that no resource in the enrichment ecosystem goes to waste.",
    color: "#7C3AED",
  },
  {
    icon: Heart,
    title: "The Kinship Bond",
    quote: "Built for the village, by the village.",
    description: "Reflecting our 'Kin & Upbringing' identity, we act with the empathy of a parent and the precision of a professional. We foster a trusted ecosystem where parents feel secure, providers feel supported, and children feel seen. We are the digital infrastructure for a modern, shared upbringing.",
    color: "#EC4899",
  },
  {
    icon: Compass,
    title: "Ambition Without Border",
    quote: "Thinking regionally, impacting locally.",
    description: "Our goal of 1,000,000 sparks is audacious because the children of Southeast Asia deserve it. We embrace cultural diversity, rapid scalability, and the relentless pursuit of excellence. We aren't just building an app; we are setting the regional standard for how a generation discovers its brilliance.",
    color: "#3B82F6",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHero
          badge="About KINPASS"
          title="Our Story"
          description={
            <>
              Finding and booking children activities can be unnecessarily difficult. Parents spend hours searching social media, messaging providers on WhatsApp, and managing bookings manually.
              <br /><br />
              KINPASS simplifies the journey of upbringing by offering a single platform to a world of countless activities and helping local activity partners to fill their empty slots. We are determined to support every child in discovering activities they love — and make booking them effortless for parents.
            </>
          }
          badgeClassName="mb-4 inline-block rounded-full border border-secondary/30 bg-secondary/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange-200 backdrop-blur-sm"
        />

        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">Our Values</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {VALUES.map((value) => {
                const Icon = value.icon;
                return (
                  <div key={value.title} className="rounded-2xl border border-gray-100 bg-white p-7 shadow-card">
                    <div
                      className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl"
                      style={{ backgroundColor: `${value.color}12` }}
                    >
                      <Icon className="h-6 w-6" style={{ color: value.color }} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">{value.title}</h3>
                    <p className="mt-2 text-sm italic leading-relaxed text-gray-500">&ldquo;{value.quote}&rdquo;</p>
                    <p className="mt-2 text-sm leading-relaxed text-gray-500">{value.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
