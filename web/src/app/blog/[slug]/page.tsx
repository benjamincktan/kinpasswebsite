import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { BLOG_POSTS, getBlogPost } from "@/lib/blog-data";
import { ArrowLeft, Clock } from "lucide-react";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      images: [{ url: post.image, width: 1280, height: 720, alt: post.title }],
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) notFound();

  return (
    <>
      <Header />
      <main id="main-content">
        {/* Hero */}
        <div className="relative overflow-hidden bg-gradient-to-b from-primary-950 via-primary-900 to-primary-800 pt-28 pb-0">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-40 top-0 h-[400px] w-[400px] rounded-full bg-primary-600/20 blur-[120px]" />
          </div>
          <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/blog"
              className="mb-6 inline-flex items-center gap-1.5 text-sm text-primary-300 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Blog
            </Link>
            <span
              className="mb-4 inline-block rounded-full px-3 py-1 text-xs font-semibold text-white"
              style={{ backgroundColor: post.color }}
            >
              {post.category}
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            <div className="mt-4 flex items-center gap-4 text-sm text-primary-300">
              <span>{post.date}</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> {post.readTime}
              </span>
            </div>
          </div>

          {/* Image */}
          <div className="relative z-10 mx-auto mt-10 max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-t-2xl shadow-hero">
              <Image
                src={post.image}
                alt={post.title}
                width={1280}
                height={720}
                priority
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Content */}
        <section className="py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-6">
              {post.content.map((paragraph, i) => (
                <p key={i} className="text-lg leading-relaxed text-gray-600">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="mt-16 rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100/50 p-8 text-center">
              <h2 className="text-xl font-bold text-gray-900">
                Ready to explore activities?
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-gray-600">
                Download KINPASS and browse hundreds of children&apos;s activities in
                Malaysia. Book instantly with credits.
              </p>
              <Link
                href="/#download"
                className="mt-5 inline-flex rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
              >
                Download the App
              </Link>
            </div>

            {/* Back link */}
            <div className="mt-12 border-t border-gray-100 pt-8">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary-700"
              >
                <ArrowLeft className="h-4 w-4" /> All articles
              </Link>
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
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            image: `https://kinpass.com${post.image}`,
            datePublished: post.date,
            author: {
              "@type": "Organization",
              name: "KINPASS",
              url: "https://kinpass.com",
            },
            publisher: {
              "@type": "Organization",
              name: "KINPASS",
              logo: {
                "@type": "ImageObject",
                url: "https://kinpass.com/images/logo/Kin%20Pass_Logo.png",
              },
            },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `https://kinpass.com/blog/${post.slug}`,
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://kinpass.com" },
              { "@type": "ListItem", position: 2, name: "Blog", item: "https://kinpass.com/blog" },
              { "@type": "ListItem", position: 3, name: post.title },
            ],
          }),
        }}
      />
    </>
  );
}
