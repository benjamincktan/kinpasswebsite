import { AnimatedButton } from "@/components/ui/animated-button";
import { PLANS } from "@/lib/constants";
import { Check, Sparkles } from "lucide-react";

export function PlansTitle() {
  return (
    <div className="mb-14 text-center">
      <span className="mb-3 inline-block rounded-full bg-primary-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
        Pricing Tiers
      </span>
      <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
        Flexible & Reasonable Membership
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
        Choose a plan that fits your family. Top up credits at any time.
      </p>
    </div>
  );
}

export function PlansGrid() {
  return (
    <>
      {PLANS.map((plan) => (
        <article
          key={plan.id}
          className={`relative flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
            plan.popular
              ? "border-primary bg-white shadow-lg ring-2 ring-primary"
              : "border-gray-200 bg-white shadow-card hover:shadow-card-hover"
          }`}
        >
          {plan.popular && (
            <div className="flex items-center gap-1.5 px-8 pt-6">
              <span className="inline-flex items-center gap-1 rounded-full bg-primary-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                <Sparkles className="h-3 w-3" />
                Most Popular
              </span>
            </div>
          )}

          <div className="flex flex-1 flex-col p-8 pt-5">
            {/* Plan name */}
            <h3 className="text-2xl font-bold text-primary">{plan.name}</h3>
            <p className="mt-1 text-sm text-gray-500">{plan.subtitle}</p>

            {/* Credits */}
            <div className="mt-5 flex items-baseline gap-2">
              <span className="text-5xl font-extrabold tracking-tight text-gray-900">
                {plan.credits}
              </span>
              <span className="text-lg font-bold text-gray-900">credits</span>
            </div>

            {/* Price */}
            <p className="mt-2 text-base font-semibold text-gray-600">
              RM {plan.price}/month
            </p>

            {/* Features */}
            <ul className="mb-8 mt-6 flex-1 space-y-3.5">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                    <Check className="h-3 w-3 text-emerald-600" />
                  </div>
                  <span className="text-sm leading-relaxed text-gray-600">{feature}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <AnimatedButton
              href="#download"
              variant={plan.popular ? "primary" : "outline"}
              className="w-full justify-center"
            >
              Get Started
            </AnimatedButton>
          </div>
        </article>
      ))}
    </>
  );
}

export function PlansFooter() {
  return (
    <p className="mt-10 text-center text-sm text-gray-500">
      No commitment — cancel anytime. Pay-per-session also available.
    </p>
  );
}
