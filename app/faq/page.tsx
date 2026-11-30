import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { faq } from "@/content/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Common questions about cost, who can attend, accessibility, and more.",
};

export default function FaqPage() {
  return (
    <>
      {/* ============ HEADER ============ */}
      <Section tone="bg">
        <Reveal className="max-w-2xl">
          <p className="font-sans font-bold text-xs tracking-[0.18em] uppercase text-magenta-deep mb-4">
            FAQ
          </p>
          <h1 className="font-display font-black text-4xl sm:text-5xl text-ink leading-[1.05] mb-6">
            Questions, answered
          </h1>
          <p className="text-lg text-ink-muted leading-relaxed">
            Don&apos;t see what you&apos;re looking for? Reach out on the Contact page.
          </p>
        </Reveal>
      </Section>

      {/* ============ ACCORDION ============ */}
      {/* Native <details>/<summary>: keyboard and screen-reader support come
          for free, no custom focus management needed. */}
      <Section tone="surface">
        <div className="max-w-3xl mx-auto divide-y divide-ink/10">
          {faq.map((item, i) => (
            <Reveal key={item.question} delay={Math.min(i * 0.04, 0.3)}>
              <details className="group py-6">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display font-bold text-lg sm:text-xl text-ink [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="w-5 h-5 shrink-0 text-magenta-deep transition-transform duration-200 group-open:rotate-45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                  </svg>
                </summary>
                <p className="mt-3 text-ink-muted leading-relaxed">{item.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
