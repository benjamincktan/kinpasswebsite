import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/layout/page-hero";
import { Mail, MessageCircle, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the KINPASS team. We're here to help with questions about bookings, partnerships, and more.",
  alternates: { canonical: "/contact" },
};

const CHANNELS = [
  {
    icon: Mail,
    title: "Email Us",
    description: "For general enquiries and support",
    action: "info@kinpass.com",
    href: "mailto:info@kinpass.com",
    color: "#7C3AED",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: "Quick questions and live support",
    action: "012-800 5534",
    href: "https://wa.me/60128005534",
    color: "#10B981",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    description: "Our office in Kuala Lumpur",
    action: "Kuala Lumpur, Malaysia",
    href: "#",
    color: "#3B82F6",
  },
  {
    icon: Clock,
    title: "Business Hours",
    description: "Monday to Friday",
    action: "9:00 AM - 6:00 PM MYT",
    href: "#",
    color: "#F97316",
  },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHero
          badge="Get In Touch"
          title="Contact Us"
          description="Have a question, suggestion, or need help? Our team is here for you."
        />

        <section className="py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-2">
              {CHANNELS.map((channel) => {
                const Icon = channel.icon;
                return (
                  <a
                    key={channel.title}
                    href={channel.href}
                    className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
                  >
                    <div
                      className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl"
                      style={{ backgroundColor: `${channel.color}12` }}
                    >
                      <Icon className="h-6 w-6" style={{ color: channel.color }} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">{channel.title}</h3>
                    <p className="mt-1 text-sm text-gray-500">{channel.description}</p>
                    <p className="mt-3 text-sm font-semibold text-primary group-hover:underline">
                      {channel.action}
                    </p>
                  </a>
                );
              })}
            </div>

            <div className="mt-16 rounded-2xl bg-primary-50 p-8 text-center md:p-12">
              <h2 className="text-2xl font-bold text-gray-900">Partnership Enquiries</h2>
              <p className="mx-auto mt-3 max-w-lg text-gray-600">
                Are you an activity partner interested in joining KINPASS? Visit our{" "}
                <a href="/partners" className="font-medium text-primary hover:underline">partner page</a>{" "}
                or email us at{" "}
                <a href="mailto:partners@kinpass.com" className="font-medium text-primary hover:underline">
                  partners@kinpass.com
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
