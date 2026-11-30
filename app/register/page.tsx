import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/Section";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { GlowOrbs } from "@/components/GlowOrbs";
import { Reveal } from "@/components/Reveal";
import { event } from "@/content/event";
import { config } from "@/content/config";

export const metadata: Metadata = {
  title: "Register",
  description: "Register for the Women in STEM Summit.",
};

const INCLUDED = [
  {
    name: "A full day of workshops",
    description: "Three sessions, pick what fits your path: technical skills, leadership, career strategy, and more.",
  },
  {
    name: "Career fair access",
    description: "Meet recruiters from the companies sponsoring the summit, in person.",
  },
  {
    name: "Breakfast, lunch, and dinner",
    description: "All provided. Dietary needs and allergies are collected on the registration form.",
  },
  {
    name: "A real network",
    description: "Mentors, peers, and recruiters you can stay in touch with after the day ends.",
  },
  {
    name: "Resume review",
    description: "Upload your resume ahead of time so companies can review it before the career fair.",
  },
];

export default function RegisterPage() {
  return (
    <>
      {/* ============ HEADER ============ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#fff8f2] via-[#fdf0f7] to-[#eaf1fd]">
        <GlowOrbs
          orbs={[
            { color: "magenta", size: 340, top: "-110px", left: "-90px" },
            { color: "coral", size: 220, bottom: "-100px", right: "-60px" },
          ]}
        />
        <div className="relative mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center flex flex-col items-center">
          <Reveal className="flex flex-col items-center">
            <p className="font-sans font-bold text-xs tracking-[0.18em] uppercase text-magenta-deep mb-4">
              Register
            </p>
            <h1 className="font-display font-black text-4xl sm:text-5xl text-ink leading-[1.05] mb-6">
              Save your spot
            </h1>
            <p className="text-lg text-ink-muted leading-relaxed mb-8">
              {event.date.display} &middot; {event.location.city}, {event.location.state}
            </p>
            <Button href={config.registerUrl} external variant="primary">
              Register now
            </Button>
          </Reveal>
        </div>
      </section>

      {/* ============ WHAT YOU GET ============ */}
      <Section tone="surface">
        <Reveal>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-ink mb-10 text-center">
            What registering gets you
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
          {INCLUDED.map((item, i) => (
            <Reveal key={item.name} delay={Math.min(i * 0.06, 0.3)}>
              <Card className="p-6 h-full">
                <p className="font-display font-bold text-ink mb-1">{item.name}</p>
                <p className="text-sm text-ink-muted leading-relaxed">{item.description}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ============ RESUME UPLOAD ============ */}
      <Section tone="bg">
        <Reveal className="max-w-xl mx-auto text-center flex flex-col items-center gap-5">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-ink">
            Already registered?
          </h2>
          <p className="text-ink-muted">
            Upload your resume so sponsoring companies can review it before the career fair.
          </p>
          <Button href={config.resumeUploadUrl} external variant="secondary">
            Upload your resume
          </Button>
        </Reveal>
      </Section>

      {/* ============ FINAL CTA ============ */}
      <Section tone="surface">
        <Reveal className="flex flex-col items-center text-center gap-5">
          <h2 className="font-display font-black text-3xl sm:text-4xl text-ink">
            Ready when you are
          </h2>
          <Button href={config.registerUrl} external variant="primary">
            Register now
          </Button>
          <p className="text-sm text-ink-muted">
            Questions first? Check the <Link href="/faq" className="font-bold text-magenta-deep hover:underline">FAQ</Link>.
          </p>
        </Reveal>
      </Section>
    </>
  );
}
