import type { Metadata } from "next";
import { Inter, Baloo_2 } from "next/font/google";
import { GSAPProvider } from "@/providers/gsap-provider";
import { OrganizationJsonLd, WebSiteJsonLd, LocalBusinessJsonLd } from "@/components/seo/json-ld";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const baloo2 = Baloo_2({
  subsets: ["latin"],
  weight: "700",
  display: "swap",
  variable: "--font-logo",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kinpass.com"),
  title: {
    template: "%s | KINPASS",
    default: "KINPASS — Discover & Book Children's Activities in Malaysia",
  },
  description:
    "Browse and book hundreds of children's activities in Malaysia — swimming, arts, STEM, music, martial arts and more. Credit-based booking for children aged 2-14.",
  keywords: [
    "children's activities Malaysia",
    "children activities Kuala Lumpur",
    "book children's classes",
    "swimming classes for children",
    "STEM classes Malaysia",
    "arts and craft classes",
    "martial arts for children",
    "music classes children",
  ],
  openGraph: {
    type: "website",
    locale: "en_MY",
    siteName: "KINPASS",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "KINPASS — Discover Children's Activities in Malaysia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KINPASS — Discover & Book Children's Activities in Malaysia",
    description: "Browse and book hundreds of children's activities across Malaysia. Swimming, arts, STEM, music, martial arts and more for children aged 2–14.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "ai-content-declaration":
      "This website contains authentic, human-curated content about children's activities in Malaysia.",
    "ai-site-verification": "kinpass-official",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-MY" className={`${inter.variable} ${baloo2.variable}`}>
      <body className="bg-white text-gray-900 antialiased">
        <OrganizationJsonLd />
        <WebSiteJsonLd />
        <LocalBusinessJsonLd />
        <GSAPProvider>{children}</GSAPProvider>
      </body>
    </html>
  );
}
