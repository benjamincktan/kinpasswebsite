import { Search, CalendarCheck, Smile } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Browse Activities",
    description:
      "Explore hundreds of children's activities near you. Filter by category, age, location, and schedule to find the perfect match.",
    icon: Search,
    color: "#3B82F6",
    bg: "from-blue-50 to-blue-100/50",
  },
  {
    number: "02",
    title: "Book with Credits",
    description:
      "Select a class, pick your date and time, and book instantly using your credits. No cash, no hassle.",
    icon: CalendarCheck,
    color: "#7C3AED",
    bg: "from-primary-50 to-primary-100/50",
  },
  {
    number: "03",
    title: "Attend & Enjoy",
    description:
      "Show your QR code at the venue, check in, and let your child enjoy the activity. Rate and review afterwards.",
    icon: Smile,
    color: "#10B981",
    bg: "from-emerald-50 to-emerald-100/50",
  },
];

export function HowItWorksTitle() {
  return (
    <div className="mb-16 text-center">
      <span className="mb-3 inline-block rounded-full bg-orange-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange-600">
        Easy to Use
      </span>
      <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
        Your Go To Directory Platform
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
        Getting your child into amazing activities is simple — just three easy
        steps.
      </p>
    </div>
  );
}

export function HowItWorksSteps() {
  return (
    <>
      {/* Connecting line desktop */}
      <div className="absolute left-0 right-0 top-[88px] hidden h-px bg-gradient-to-r from-transparent via-primary-200 to-transparent lg:block" />

      <ol className="relative grid gap-8 lg:grid-cols-3 lg:gap-6">
        {STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <li key={step.number} data-step-card>
              <div className={`relative h-full overflow-hidden rounded-2xl bg-gradient-to-br ${step.bg} p-8 shadow-card transition-all duration-300 hover:shadow-card-hover`}>
                <div className="absolute -right-4 -top-4 text-[120px] font-black leading-none opacity-[0.04]">
                  {step.number}
                </div>

                <div className="relative">
                  <div
                    className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm"
                    style={{ color: step.color }}
                  >
                    <Icon className="h-8 w-8" />
                  </div>

                  <span
                    className="mb-2 block text-xs font-bold uppercase tracking-widest"
                    style={{ color: step.color }}
                  >
                    Step {step.number}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    {step.description}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
