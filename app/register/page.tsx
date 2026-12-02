import type { Metadata } from "next";
import Link from "next/link";
import clsx from "clsx";
import { Section } from "@/components/Section";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { GlowOrbs } from "@/components/GlowOrbs";
import { Reveal } from "@/components/Reveal";
import { event } from "@/content/event";
import { config } from "@/content/config";

export const metadata: Metadata = {
  title: "Register",
  description: "Registration for the Women in STEM Summit opens soon. Fill out the interest form to get notified.",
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
    description: "All provided. We'll ask about dietary needs and allergies when registration opens.",
  },
  {
    name: "A real network",
    description: "Mentors, peers, and recruiters you can stay in touch with after the day ends.",
  },
  {
    name: "Resume review",
    description: "Resume submissions open with registration, so companies can review yours before the career fair.",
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
            { color: "indigo", size: 300, bottom: "-140px", right: "-100px" },
            { color: "coral", size: 160, top: "20px", right: "12%" },
          ]}
        />
        <div className="relative mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center flex flex-col items-center">
          <Reveal className="flex flex-col items-center">
            <p className="font-sans font-bold text-xs tracking-[0.18em] uppercase text-magenta-deep mb-4">
              Register
            </p>
            <h1 className="font-display font-black text-4xl sm:text-6xl text-ink leading-[1.05] mb-6">
              Registration opens{" "}
              <span className="font-script font-normal text-magenta">soon</span>
            </h1>
            <p className="text-lg text-ink-muted leading-relaxed mb-6 max-w-lg">
              Your seat at {event.name} is almost ready. Fill out the interest form and
              you&apos;ll be the first to know when registration opens.
            </p>

            <ul className="flex flex-wrap justify-center gap-2 mb-8">
              {[
                event.date.display,
                `${event.location.city}, ${event.location.state}`,
              ].map((detail) => (
                <li
                  key={detail}
                  className="rounded-full bg-white/70 backdrop-blur px-4 py-1.5 text-sm font-bold text-ink shadow-[0_1px_3px_rgba(42,27,94,0.08)]"
                >
                  {detail}
                </li>
              ))}
            </ul>

            <Button href={config.interestFormUrl} external variant="primary">
              Fill out the interest form
            </Button>
          </Reveal>
        </div>
      </section>

      {/* ============ WHAT YOU GET ============ */}
      <Section tone="surface">
        <Reveal className="text-center mb-10">
          <p className="font-sans font-bold text-xs tracking-[0.18em] uppercase text-magenta-deep mb-3">
            Your day at the summit
          </p>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-ink">
            What the summit offers
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
          {INCLUDED.map((item, i) => {
            // An odd card out on the last row sits centered instead of hugging the left.
            const isLoneLast = i === INCLUDED.length - 1 && INCLUDED.length % 2 === 1;
            return (
              <Reveal
                key={item.name}
                delay={Math.min(i * 0.06, 0.3)}
                className={clsx(isLoneLast && "sm:col-span-2 sm:w-[calc(50%-0.625rem)] sm:mx-auto")}
              >
                <Card className="p-6 h-full">
                  <p className="font-display font-black text-magenta text-sm mb-2">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="font-display font-bold text-ink mb-1">{item.name}</p>
                  <p className="text-sm text-ink-muted leading-relaxed">{item.description}</p>
                </Card>
              </Reveal>
            );
          })}
        </div>

        {/* Teaser: a past summit awarded one $1,000 scholarship, by application,
            open only to attendees. This year's isn't confirmed, so no promise. */}
        <Reveal delay={0.2} className="max-w-3xl mx-auto mt-5">
          <div className="rounded-3xl border-2 border-dashed border-magenta/40 bg-bg px-6 py-7 text-center">
            <p className="font-display font-black text-2xl text-ink">
              <span className="text-magenta">+</span> Stay tuned for{" "}
              <span className="font-script font-normal text-magenta text-3xl">more&hellip;</span>
            </p>
            <p className="mt-2 text-sm text-ink-muted leading-relaxed max-w-md mx-auto">
              At a past summit, one attendee was awarded a $1,000 scholarship through an
              application open only to those at the conference. We&apos;ll share what&apos;s in
              store this year as details are confirmed.
            </p>
          </div>
        </Reveal>
      </Section>

      {/* ============ RESUME UPLOAD ============ */}
      <Section tone="bg">
        <Reveal className="max-w-xl mx-auto">
          <Card className="p-8 sm:p-10 text-center flex flex-col items-center gap-4">
            <span className="rounded-full bg-magenta/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-magenta-deep">
              Opens with registration
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-ink">
              Want sponsors to see your resume?
            </h2>
            <p className="text-ink-muted leading-relaxed">
              Resume submissions will open when registration opens. Once they do, you can upload
              your resume so sponsoring companies can review it before the career fair.
            </p>
          </Card>
        </Reveal>
      </Section>

      {/* ============ FINAL CTA ============ */}
      <Section tone="surface">
        <Reveal className="flex flex-col items-center text-center gap-5">
          <h2 className="font-display font-black text-3xl sm:text-4xl text-ink">
            Don&apos;t miss registration!
          </h2>
          <p className="text-ink-muted max-w-md">
            One quick form now, and we&apos;ll reach out the moment spots open up.
          </p>
          <Button href={config.interestFormUrl} external variant="primary">
            Fill out the interest form
          </Button>
          <p className="text-sm text-ink-muted">
            Questions first? Check the <Link href="/faq" className="font-bold text-magenta-deep hover:underline">FAQ</Link>.
          </p>
        </Reveal>
      </Section>
    </>
  );
}
