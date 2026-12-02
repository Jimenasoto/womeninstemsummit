import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { GlowOrbs } from "@/components/GlowOrbs";
import { StatCounter } from "@/components/StatCounter";
import { Lightbox } from "@/components/Lightbox";
import { LogoMarquee } from "@/components/LogoMarquee";
import { Reveal } from "@/components/Reveal";
import { event } from "@/content/event";
import { galleryPhotos, quotes, pastWorkshopHighlights } from "@/content/gallery";

export const metadata: Metadata = {
  title: "Last Year",
  description: "A recap of the 2026 Women in STEM Summit: the room, the numbers, the companies.",
};

export default function LastYearPage() {
  return (
    <>
      {/* ============ HEADER ============ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#fff8f2] via-[#fdf0f7] to-[#eaf1fd]">
        <GlowOrbs
          orbs={[
            { color: "magenta", size: 360, top: "-120px", right: "-80px" },
            { color: "indigo", size: 300, bottom: "-120px", left: "-100px" },
          ]}
        />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center flex flex-col items-center">
          <Reveal className="flex flex-col items-center">
            <p className="font-sans font-bold text-xs tracking-[0.18em] uppercase text-magenta-deep mb-4">
              Last Year
            </p>
            <h1 className="font-display font-black text-4xl sm:text-5xl text-ink leading-[1.05] mb-6">
              A Community of Possibility
            </h1>
            <p className="text-lg text-ink-muted leading-relaxed max-w-xl">
              In 2026, the summit brought together students, professionals, and companies for a
              full day of learning, mentorship, and connection. Here&apos;s a look back.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <Section tone="surface">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {[
            { value: event.previousSummit.attendees, label: "Attendees" },
            { value: event.previousSummit.workshops, label: "Workshops" },
            { value: event.previousSummit.companies, label: "Companies" },
            { value: event.previousSummit.volunteers, label: "Volunteers" },
          ].map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <Card className="py-8 px-4 text-center">
                <StatCounter value={stat.value} className="text-3xl sm:text-5xl text-magenta" />
                <p className="mt-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-ink-muted">
                  {stat.label}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ============ PHOTO GALLERY ============ */}
      <Section tone="bg">
        <Reveal>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-ink mb-3">
            The room, in photos
          </h2>
          <p className="text-ink-muted mb-10 max-w-xl">
            Click a photo to see it full size.
          </p>
        </Reveal>
        <Reveal>
          <Lightbox photos={galleryPhotos} />
        </Reveal>
      </Section>

      {/* ============ SESSION HIGHLIGHTS ============ */}
      <Section tone="surface">
        <Reveal>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-ink mb-3">
            A few sessions from the day
          </h2>
          <p className="text-ink-muted mb-10 max-w-xl">
            {event.previousSummit.workshops} workshops in all. Here&apos;s a taste.
          </p>
        </Reveal>
        <div className="flex flex-wrap gap-3">
          {pastWorkshopHighlights.map((title, i) => (
            <Reveal key={title} delay={Math.min(i * 0.05, 0.3)}>
              <span className="inline-block rounded-2xl bg-surface-warm px-4 py-3 text-sm font-bold text-ink leading-snug max-w-xs">
                {title}
              </span>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ============ COMPANIES ============ */}
      <Section tone="bg" tight>
        <div className="py-16 sm:py-20">
          <Reveal>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-ink mb-10 px-4 sm:px-0 max-w-6xl mx-auto">
              Companies who showed up
            </h2>
          </Reveal>
          <Reveal>
            <LogoMarquee items={event.pastSponsors} label="sponsor" />
          </Reveal>
        </div>
      </Section>

      {/* ============ CAMPUSES ============ */}
      <Section tone="surface" tight>
        <div className="py-16 sm:py-20">
          <Reveal>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-ink mb-10 px-4 sm:px-0 max-w-6xl mx-auto">
              Campuses represented
            </h2>
          </Reveal>
          <Reveal>
            <LogoMarquee items={event.pastCampuses} label="campus" reverse />
          </Reveal>
        </div>
      </Section>

      {/* ============ QUOTES ============ */}
      <Section tone="bg">
        {quotes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {quotes.map((q) => (
              <Reveal key={q.attribution}>
                <Card className="p-8">
                  <p className="font-display font-bold text-xl text-ink leading-snug mb-4">
                    &ldquo;{q.quote}&rdquo;
                  </p>
                  <p className="text-sm font-bold text-ink-muted">{q.attribution}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="flex flex-col items-center text-center gap-5 max-w-xl mx-auto">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-ink">
              Were you there last year?
            </h2>
            <p className="text-ink-muted">
              We&apos;d love to feature your story here. Tell us what the summit meant to you.
            </p>
            <Button href={`mailto:${event.contact.email}`} variant="primary">
              Share your story
            </Button>
          </Reveal>
        )}
      </Section>
    </>
  );
}
