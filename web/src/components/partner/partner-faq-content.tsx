import { BarChart3, PiggyBank, Users, Gift, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PARTNER_FAQS } from "@/lib/partner-faq-data";

const FAQ_ICONS: LucideIcon[] = [BarChart3, PiggyBank, Users, Gift, ShieldCheck];

function FaqCard({ icon: Icon, question, answer }: { icon: LucideIcon; question: string; answer: string }) {
  return (
    <div className="text-center">
      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-100">
        <Icon className="h-7 w-7 text-primary" />
      </div>
      <h3 className="text-base font-bold text-gray-900 leading-snug">
        {question}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-gray-500">
        {answer}
      </p>
    </div>
  );
}

export function PartnerFaqContent() {
  const faqs = PARTNER_FAQS.map((faq, i) => ({ ...faq, icon: FAQ_ICONS[i] }));

  return (
    <>
      <div className="mb-16 text-center">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
          Frequently asked questions about
          <br />
          partnering with KINPASS
        </h2>
      </div>

      <div className="mx-auto max-w-6xl">
        {/* Top row — 3 cards */}
        <div className="grid gap-10 md:grid-cols-3">
          {faqs.slice(0, 3).map((faq, index) => (
            <FaqCard key={index} icon={faq.icon} question={faq.question} answer={faq.answer} />
          ))}
        </div>
        {/* Bottom row — 2 cards centered */}
        <div className="mt-10 grid gap-10 md:grid-cols-2 md:mx-auto md:max-w-4xl">
          {faqs.slice(3).map((faq, index) => (
            <FaqCard key={index + 3} icon={faq.icon} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </>
  );
}
