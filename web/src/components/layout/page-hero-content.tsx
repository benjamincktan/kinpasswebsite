interface PageHeroContentProps {
  badge: string;
  title: string;
  description: React.ReactNode;
  badgeClassName?: string;
}

export function PageHeroContent({ badge, title, description, badgeClassName }: PageHeroContentProps) {
  return (
    <>
      <span data-animate className={badgeClassName || "mb-4 inline-block rounded-full border border-primary-400/30 bg-primary-800/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary-300 backdrop-blur-sm"}>
        {badge}
      </span>
      <h1 data-animate className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
        {title}
      </h1>
      <p data-animate className="mx-auto mt-4 max-w-xl text-lg text-primary-200/80">
        {description}
      </p>
    </>
  );
}
