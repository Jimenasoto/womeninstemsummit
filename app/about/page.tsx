import type { Metadata } from "next";
import Image from "next/image";
import { Section } from "@/components/Section";
import { Card } from "@/components/Card";
import { GlowOrbs } from "@/components/GlowOrbs";
import { StatCounter } from "@/components/StatCounter";
import { Reveal } from "@/components/Reveal";
import { InspireIcon, EmpowerIcon, ConnectIcon } from "@/components/icons";
import { event } from "@/content/event";
import { team, founder } from "@/content/team";

export const metadata: Metadata = {
  title: "About",
  description: event.mission,
};

const GOAL_ICONS = [InspireIcon, EmpowerIcon, ConnectIcon];

function Initials({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span className="font-display font-black text-2xl text-violet" aria-hidden="true">
      {initials}
    </span>
  );
}

export default function AboutPage() {
  return (
    <>
      {/* ============ HEADER ============ */}
      <Section tone="bg">
        <Reveal className="max-w-2xl">
          <p className="font-sans font-bold text-xs tracking-[0.18em] uppercase text-magenta-deep mb-4">
            About
          </p>
          <h1 className="font-display font-black text-4xl sm:text-5xl text-ink leading-[1.05] mb-6">
            Built by Latinas in STEM.{" "}
            <span className="font-script font-normal text-magenta text-5xl sm:text-6xl block">
              For every woman in STEM.
            </span>
          </h1>
          <p className="text-lg text-ink-muted leading-relaxed">{event.mission}</p>
        </Reveal>
      </Section>

      {/* ============ THE WHY: DATA MOMENT ============ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#fff8f2] via-[#fdf0f7] to-[#eaf1fd]">
        <GlowOrbs
          orbs={[
            { color: "magenta", size: 340, top: "-120px", right: "-100px" },
            { color: "indigo", size: 320, bottom: "-140px", left: "-100px" },
          ]}
        />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <Reveal>
            <Card variant="glass" className="px-6 py-10 sm:px-14 sm:py-14">
              <p className="font-display font-bold text-xl sm:text-2xl text-ink text-center max-w-2xl mx-auto mb-10 leading-snug">
                {event.why}
              </p>
              <div className="grid grid-cols-2 gap-6 sm:gap-10 max-w-md mx-auto">
                <div className="text-center">
                  <div className="flex items-baseline justify-center">
                    <StatCounter
                      value={event.representationStat.workforcePercent}
                      className="text-5xl sm:text-6xl text-magenta"
                    />
                    <span className="font-display font-black text-5xl sm:text-6xl text-magenta">
                      %
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-bold text-ink-muted">
                    {event.representationStat.workforceLabel}
                  </p>
                </div>
                <div className="text-center">
                  <div className="flex items-baseline justify-center">
                    <StatCounter
                      value={event.representationStat.latinaPercent}
                      className="text-5xl sm:text-6xl text-violet"
                    />
                    <span className="font-display font-black text-5xl sm:text-6xl text-violet">
                      %
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-bold text-ink-muted">
                    {event.representationStat.latinaLabel}
                  </p>
                </div>
              </div>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* ============ GOALS ============ */}
      <Section tone="surface">
        <Reveal>
          <h2 className="text-center font-display font-black text-3xl sm:text-4xl text-ink mb-12">
            Our goal, in three words
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {event.goals.map((goal, i) => {
            const Icon = GOAL_ICONS[i];
            return (
              <Reveal key={goal.name} delay={i * 0.1}>
                <Card className="p-8 h-full flex flex-col items-center text-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-surface-warm flex items-center justify-center">
                    <Icon className="w-7 h-7 text-magenta-deep" />
                  </div>
                  <h3 className="font-display font-black text-2xl text-ink">{goal.name}</h3>
                  <p className="text-ink-muted leading-relaxed">{goal.description}</p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* ============ FOUNDER ============ */}
      {/* Photo overlaps the quote card (negative margin, pulled above/beside
          it with a higher z-index) rather than sitting inside a tidy circle,
          an intentionally more editorial, "pinned photo" composition. */}
      <Section tone="bg">
        <Reveal>
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-stretch">
            {founder.photo && (
              <div className="relative z-10 w-40 sm:w-52 mx-auto sm:mx-0 -mb-12 sm:mb-0 sm:-mr-12 shrink-0">
                <Image
                  src={founder.photo}
                  alt={founder.name}
                  width={400}
                  height={600}
                  className="w-full h-auto rounded-[1.75rem] object-cover border-4 border-surface shadow-[0_20px_40px_rgba(42,27,94,0.25)] rotate-[-3deg]"
                />
              </div>
            )}
            <Card className="w-full pt-20 sm:pt-10 px-8 sm:px-10 sm:pl-20 pb-10">
              <p className="text-xs font-bold uppercase tracking-wide text-magenta-deep mb-1 text-center sm:text-left">
                {founder.role}
              </p>
              {founder.linkedin ? (
                <a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-display font-black text-2xl text-ink mb-1 hover:text-magenta-deep transition-colors text-center sm:text-left w-full sm:w-auto"
                >
                  {founder.name}
                </a>
              ) : (
                <p className="font-display font-black text-2xl text-ink mb-1 text-center sm:text-left">
                  {founder.name}
                </p>
              )}
              <p className="text-sm text-ink-muted mb-4 text-center sm:text-left">
                {founder.program}
              </p>
              <p className="text-ink leading-relaxed italic">&ldquo;{founder.quote}&rdquo;</p>
            </Card>
          </div>
        </Reveal>
      </Section>

      {/* ============ TEAM ============ */}
      <Section tone="surface">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <h2 className="font-display font-black text-3xl sm:text-4xl text-ink mb-3">
              This year, carried forward by
            </h2>
            <p className="text-ink-muted">
              Organized by {event.organizer.name}, {event.organizer.region}.
            </p>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.06}>
              <Card className="p-5 flex flex-col items-center text-center gap-3 h-full">
                <div className="w-24 h-24 rounded-full bg-surface-warm overflow-hidden flex items-center justify-center">
                  {member.photo ? (
                    <Image
                      src={member.photo}
                      alt={member.name}
                      width={160}
                      height={160}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Initials name={member.name} />
                  )}
                </div>
                <div>
                  <p className="font-display font-bold text-ink leading-snug">{member.name}</p>
                  <p className="text-sm text-ink-muted">{member.role}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
