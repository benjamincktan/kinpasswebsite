import Image from "next/image";
import { AnimatedButton } from "@/components/ui/animated-button";
import { Star, Users, Award } from "lucide-react";

const HERO_STATS = [
  { icon: Users, value: "1,000+", label: "Happy Families" },
  { icon: Star, value: "4.9", label: "App Rating" },
  { icon: Award, value: "120+", label: "Trusted Partners" },
] as const;

const TOP_ROW_IMAGES = [
  {
    src: "/images/hero-image-4.jpg",
    alt: "Child painting",
    rotate: "-3deg",
    offsetY: "0px",
  },
  {
    src: "/images/hero-image-2.jpg",
    alt: "Child boxing",
    rotate: "2deg",
    offsetY: "-20px",
  },
  {
    src: "/images/hero-image-3.jpg",
    alt: "Child baking",
    rotate: "4deg",
    offsetY: "0px",
  },
];

const BOTTOM_ROW_IMAGES = [
  {
    src: "/images/hero-image-5.jpg",
    alt: "Child building blocks",
    rotate: "-2deg",
  },
  {
    src: "/images/hero-image-1.jpg",
    alt: "Child on outdoor adventure",
    rotate: "3deg",
  },
];

export function HeroContent() {
  return (
    <>
      {/* Left content */}
      <div className="flex-1 text-center lg:text-left">
        <div
          data-hero-badge
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-400/30 bg-primary-800/60 px-4 py-2 backdrop-blur-sm"
        >
          <Star className="h-4 w-4 text-secondary" />
          <span className="text-sm font-medium text-primary-200">
            Malaysia&apos;s #1 Children Activity Platform
          </span>
        </div>

        <h1
          data-hero-heading
          className="text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl"
        >
          Enriching Every Child
          <span className="mt-1 block bg-gradient-to-r from-secondary via-secondary-500 to-amber-400 bg-clip-text text-transparent">
            Through Activity Discovery
          </span>
        </h1>

        <p
          data-hero-subtext
          className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-primary-200/80 lg:mx-0"
        >
          Browse hundreds of reviewed children activities across Malaysia
          and manage all booking under a single platform.
        </p>

        <div
          data-hero-cta
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start"
        >
          <AnimatedButton href="#download" variant="secondary" size="lg">
            Start Discovering
          </AnimatedButton>
          <AnimatedButton
            href="#how-it-works"
            variant="outline"
            size="lg"
            className="border-primary-400/30 text-white hover:bg-white/10 hover:text-white"
          >
            How It Works
          </AnimatedButton>
        </div>

        {/* Social proof stats */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 lg:justify-start">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              data-hero-stat
              className="flex items-center gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-700/50">
                <stat.icon className="h-5 w-5 text-secondary" />
              </div>
              <div>
                <p className="text-lg font-bold text-white">{stat.value}</p>
                <p className="text-xs text-primary-300">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right — 5 polaroid-style hero images */}
      <div data-hero-image className="flex-1" style={{ perspective: 800 }}>
        <div className="mx-auto flex max-w-xl flex-col gap-10">
          {/* Top row — 3 images */}
          <div className="flex justify-center gap-4">
            {TOP_ROW_IMAGES.map((img) => (
              <div
                key={img.src}
                data-polaroid
                className="w-[30%] cursor-pointer rounded-lg bg-white p-1.5 shadow-xl transition-all duration-300 ease-out hover:scale-105 hover:rotate-0 hover:shadow-2xl hover:z-10"
                style={{
                  transform: `rotate(${img.rotate}) translateY(${img.offsetY})`,
                }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={300}
                  height={400}
                  sizes="(max-width: 1024px) 30vw, 20vw"
                  className="rounded-md object-cover transition-transform duration-300 hover:brightness-105"
                  style={{ aspectRatio: "3/4" }}
                />
              </div>
            ))}
          </div>
          {/* Bottom row — 2 images centered */}
          <div className="flex justify-center gap-4">
            {BOTTOM_ROW_IMAGES.map((img) => (
              <div
                key={img.src}
                data-polaroid
                className="w-[32%] cursor-pointer rounded-lg bg-white p-1.5 shadow-xl transition-all duration-300 ease-out hover:scale-105 hover:rotate-0 hover:shadow-2xl hover:z-10"
                style={{ transform: `rotate(${img.rotate})` }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={300}
                  height={400}
                  sizes="(max-width: 1024px) 30vw, 20vw"
                  className="rounded-md object-cover transition-transform duration-300 hover:brightness-105"
                  style={{ aspectRatio: "3/4" }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
