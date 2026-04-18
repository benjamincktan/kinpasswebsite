import Image from "next/image";
import { AnimatedButton } from "@/components/ui/animated-button";
import { ArrowRight } from "lucide-react";

export function PartnerCtaText() {
  return (
    <>
      <span className="mb-4 inline-block rounded-full border border-primary-400/30 bg-primary-800/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-secondary">
        For Activity Providers
      </span>
      <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
        Are You an Activity Partner?
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-lg text-primary-200/80 lg:mx-0">
        Join 120+ partners growing their business with KINPASS. Get a free
        dashboard, automatic attendance tracking, and reach thousands of
        parents.
      </p>
      <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
        <AnimatedButton href="/partners" variant="secondary" size="lg">
          Learn More About Becoming a Partner
          <ArrowRight className="ml-2 h-4 w-4" />
        </AnimatedButton>
      </div>
    </>
  );
}

export function PartnerCtaImage() {
  return (
    <div className="relative mx-auto max-w-md">
      <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-secondary/20 to-primary-400/20 blur-xl" />
      <div className="relative overflow-hidden rounded-2xl shadow-hero ring-1 ring-white/10">
        <Image
          src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80"
          alt="Activity instructor engaging with children in a classroom setting"
          width={1280}
          height={853}
          className="h-auto w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-950/30 via-transparent to-transparent" />
      </div>
    </div>
  );
}
