import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import clsx from "clsx";
import { Section } from "@/components/Section";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { GlowOrbs } from "@/components/GlowOrbs";
import { Reveal } from "@/components/Reveal";
import { SpeakerCard } from "@/components/SpeakerCard";
import { speakers, pastSpeakers, pastCompanyWorkshops, type PastSpeaker } from "@/content/speakers";
import { event } from "@/content/event";

export const metadata: Metadata = {
  title: "Speakers",
  description: "Meet the women in STEM speaking at the summit.",
};

function initialsOf(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/** Portrait photo, or a soft brand-gradient panel with initials until a photo is added. */
function SpeakerPortrait({
  speaker,
  sizes,
  className,
}: {
  speaker: PastSpeaker;
  sizes: string;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-[#fdf0f7] via-[#f6efff] to-[#eaf1fd]",
        className
      )}
    >
      {speaker.photo ? (
        <Image
          src={speaker.photo}
          alt={`Portrait of ${speaker.name}`}
          fill
          sizes={sizes}
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display font-black text-5xl text-violet/70" aria-hidden="true">
            {initialsOf(speaker.name)}
          </span>
        </div>
      )}
    </div>
  );
}

function KeynoteCard({ speaker }: { speaker: PastSpeaker }) {
  return (
    <div className="group relative max-w-4xl mx-auto">
      <Glow className="opacity-50" />
      <Card className="relative overflow-hidden grid sm:grid-cols-[2fr_3fr] ring-1 ring-white/50">
        <SpeakerPortrait
          speaker={speaker}
          sizes="(min-width: 640px) 360px, 100vw"
          className="sm:aspect-auto sm:h-full sm:min-h-[26rem]"
        />
        <div className="p-8 sm:p-12 flex flex-col justify-center gap-3">
          <span className="self-start rounded-full bg-magenta/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-magenta-deep">
            Keynote
          </span>
          <p className="font-display font-black text-3xl sm:text-4xl text-ink leading-tight">
            {speaker.name}
          </p>
          <p className="font-bold text-violet">
            {speaker.jobTitle ? `${speaker.jobTitle} · ${speaker.company}` : speaker.company}
          </p>
          <div className="h-px w-16 bg-magenta/40 my-2" />
          <p className="text-ink-muted leading-relaxed">
            {speaker.bio ?? `Delivered the opening keynote at the ${event.previousSummit.year} summit.`}
          </p>
          {speaker.linkedin && (
            <a
              href={speaker.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 self-start inline-flex items-center gap-2 text-sm font-bold text-magenta-deep hover:text-magenta-deep-dark"
            >
              <LinkedInIcon className="w-4 h-4 text-[#0a66c2]" />
              Connect on LinkedIn
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </Card>
    </div>
  );
}

/** Soft brand-gradient halo behind a card. It brightens on hover, echoing the glow orbs. */
function Glow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={clsx(
        "absolute -inset-1 rounded-[1.75rem] bg-gradient-to-br from-magenta via-purple to-[#ff6b35] blur-lg opacity-40 transition duration-500 group-hover:opacity-80 group-hover:blur-xl",
        className
      )}
    />
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

/** Full-bleed portrait with a glowing edge; name, role and session sit over the photo.
 * Links to the speaker's LinkedIn when one is set. */
function GlowSpeakerCard({ speaker }: { speaker: PastSpeaker }) {
  const body = (
    <>
      <Glow />
      <div className="relative aspect-[4/5] rounded-3xl overflow-hidden ring-1 ring-white/50 bg-gradient-to-br from-magenta via-purple to-violet">
        {speaker.photo ? (
          <Image
            src={speaker.photo}
            alt={`Portrait of ${speaker.name}`}
            fill
            sizes="(min-width: 1024px) 320px, 50vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center pb-16">
            <span className="font-display font-black text-6xl text-white/80" aria-hidden="true">
              {initialsOf(speaker.name)}
            </span>
          </div>
        )}

        {speaker.linkedin && (
          <span className="absolute top-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/85 backdrop-blur text-[#0a66c2] shadow-sm transition group-hover:bg-white">
            <LinkedInIcon className="w-4 h-4" />
          </span>
        )}

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#6a1fc4]/90 via-[#7603d9]/45 to-transparent px-4 sm:px-5 pb-4 sm:pb-5 pt-20 [text-shadow:0_1px_8px_rgba(42,27,94,0.45)]">
          <p className="text-[0.65rem] sm:text-xs font-bold uppercase tracking-wider text-[#ffb8d6]">
            {speaker.company}
          </p>
          <p className="font-display font-bold text-white text-base sm:text-xl leading-tight mt-0.5">
            {speaker.name}
          </p>
          {speaker.jobTitle && (
            <p className="text-[0.7rem] sm:text-xs text-white/80 leading-snug mt-1 line-clamp-2">
              {speaker.jobTitle}
            </p>
          )}
          {speaker.title && (
            // Always reserve three lines (leading-snug = 1.375em each) so the
            // divider sits at the same height on every card in a row.
            <p className="text-xs sm:text-sm font-semibold text-white leading-snug mt-2 pt-2 border-t border-white/25 line-clamp-3 box-content h-[4.125em]">
              {speaker.title}
            </p>
          )}
        </div>
      </div>
    </>
  );

  if (!speaker.linkedin) return <div className="group relative">{body}</div>;

  return (
    <a
      href={speaker.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${speaker.name} on LinkedIn (opens in a new tab)`}
      className="group relative block rounded-3xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-magenta/60"
    >
      {body}
    </a>
  );
}

/** True for the last item when an odd count leaves it alone on a two-column row. */
function isLoneLast(index: number, total: number) {
  return index === total - 1 && total % 2 === 1;
}

function SubHeading({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-4 mb-8">
      <h3 className="font-display font-black text-xl sm:text-2xl text-ink whitespace-nowrap">
        {children}
      </h3>
      <div className="h-px flex-1 bg-ink/10" />
    </div>
  );
}

export default function SpeakersPage() {
  const announcedCount = speakers.filter((s) => s.announced).length;
  const keynote = pastSpeakers.find((s) => s.role === "keynote");
  const panelists = pastSpeakers.filter((s) => s.role === "panel");
  const workshopSpeakers = pastSpeakers.filter((s) => s.role === "workshop");

  return (
    <>
      {/* ============ HEADER ============ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#fff8f2] via-[#fdf0f7] to-[#eaf1fd]">
        <GlowOrbs
          orbs={[
            { color: "indigo", size: 320, top: "-120px", right: "-80px" },
            { color: "magenta", size: 260, bottom: "-130px", left: "-70px" },
          ]}
        />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center flex flex-col items-center">
          <Reveal className="flex flex-col items-center">
            <p className="font-sans font-bold text-xs tracking-[0.18em] uppercase text-magenta-deep mb-4">
              Speakers
            </p>
            <h1 className="font-display font-black text-4xl sm:text-6xl text-ink leading-[1.05] mb-6">
              Women leading in STEM,{" "}
              <span className="font-script font-normal text-magenta">right now</span>
            </h1>
            <p className="text-lg text-ink-muted leading-relaxed max-w-xl">
              {announcedCount > 0
                ? `${announcedCount} of ${speakers.length} speakers announced. The rest are revealing soon, follow along on Instagram to see them first.`
                : "Engineers, technologists, and leaders sharing what they've learned, and what they wish they'd known sooner."}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============ 2027 LINEUP ============ */}
      <Section tone="surface">
        <Reveal className="text-center mb-10">
          <p className="font-sans font-bold text-xs tracking-[0.18em] uppercase text-magenta-deep mb-3">
            {event.date.display.split(", ").pop()} lineup
          </p>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-ink">
            This year&apos;s speakers
          </h2>
        </Reveal>
        {announcedCount === 0 ? (
          // Nobody's announced yet: one confident banner reads better than
          // 12 identical empty cards. Flip any speaker's `announced` to
          // `true` in content/speakers.ts and the full grid takes over.
          <Reveal>
            <div className="max-w-xl mx-auto rounded-3xl border-2 border-dashed border-magenta/40 bg-bg p-10 sm:p-12 text-center flex flex-col items-center gap-4">
              <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-surface">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="w-7 h-7 text-magenta-deep" fill="none" stroke="currentColor" strokeWidth={1.75}>
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" strokeLinecap="round" />
                </svg>
              </span>
              <p className="font-display font-black text-3xl text-ink">
                Revealing <span className="font-script font-normal text-magenta">soon</span>
              </p>
              <p className="text-ink-muted">
                We&apos;re locking in this year&apos;s lineup. Check back here, or follow{" "}
                <a
                  href={event.contact.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-magenta-deep hover:underline"
                >
                  {event.contact.instagram.handle}
                </a>{" "}
                to see each speaker the moment they&apos;re confirmed.
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {speakers.map((speaker, i) => (
              <Reveal key={speaker.id} delay={Math.min(i * 0.04, 0.3)}>
                <SpeakerCard speaker={speaker} />
              </Reveal>
            ))}
          </div>
        )}
      </Section>

      {/* ============ PAST SPEAKERS ============ */}
      {pastSpeakers.length > 0 && (
        <Section tone="bg">
          <Reveal className="text-center mb-12">
            <p className="font-sans font-bold text-xs tracking-[0.18em] uppercase text-magenta-deep mb-3">
              {event.previousSummit.year} summit
            </p>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-ink mb-3">
              Who spoke last year
            </h2>
            <p className="text-ink-muted max-w-xl mx-auto">
              Leaders from across industry who shared their expertise with our attendees.
            </p>
          </Reveal>

          {keynote && (
            <Reveal className="mb-16">
              <KeynoteCard speaker={keynote} />
            </Reveal>
          )}

          {panelists.length > 0 && (
            <div className="max-w-5xl mx-auto mb-16">
              <Reveal>
                <SubHeading>Women in Power Panel Series</SubHeading>
              </Reveal>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
                {panelists.map((speaker, i) => (
                  <Reveal key={speaker.name} delay={Math.min(i * 0.06, 0.3)}>
                    <GlowSpeakerCard speaker={speaker} />
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          <Reveal className="max-w-5xl mx-auto mb-16">
            <figure className="relative rounded-3xl overflow-hidden aspect-[16/9] sm:aspect-[21/9]">
              <Image
                src="/images/last-year/workshop-speaker.jpg"
                alt="Amari Griffin presenting to a room of attendees during her workshop at the summit"
                fill
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-cover object-[50%_30%]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent px-6 py-5 text-white font-bold text-sm sm:text-base">
                Amari Griffin (eBay) leading STEM + Business: Non-traditional Career Paths
              </figcaption>
            </figure>
          </Reveal>

          {workshopSpeakers.length > 0 && (
            <div className="max-w-5xl mx-auto">
              <Reveal>
                <SubHeading>Workshop speakers</SubHeading>
              </Reveal>
              {/* Flex-wrap (not grid) so a short last row sits centered. */}
              <div className="flex flex-wrap justify-center gap-5 sm:gap-8">
                {workshopSpeakers.map((speaker, i) => (
                  <Reveal
                    key={speaker.name}
                    delay={Math.min(i * 0.05, 0.3)}
                    className="w-[calc(50%-0.625rem)] sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.334rem)]"
                  >
                    <GlowSpeakerCard speaker={speaker} />
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          {pastCompanyWorkshops.length > 0 && (
            <div className="max-w-5xl mx-auto mt-16">
              <Reveal>
                <SubHeading>Company-led workshops</SubHeading>
                <p className="text-ink-muted -mt-4 mb-8 max-w-2xl">
                  Alongside our featured speakers, teams from our sponsoring companies and partner
                  organizations led {pastCompanyWorkshops.length} more workshops.
                </p>
              </Reveal>
              <Reveal>
                <Card className="px-6 sm:px-8 py-2">
                  <ul className="grid grid-cols-1 md:grid-cols-2 md:gap-x-10">
                    {pastCompanyWorkshops.map((workshop, i) => (
                      <li
                        key={workshop.title}
                        className={clsx(
                          "py-4 border-b border-ink/10 last:border-b-0 md:[&:nth-last-child(2):nth-child(odd)]:border-b-0",
                          isLoneLast(i, pastCompanyWorkshops.length) &&
                            "md:col-span-2 md:w-1/2 md:mx-auto md:text-center"
                        )}
                      >
                        <p className="text-xs font-bold uppercase tracking-wider text-magenta-deep">
                          {workshop.host}
                        </p>
                        <p className="font-display font-bold text-ink leading-snug mt-0.5">
                          {workshop.title}
                        </p>
                        {workshop.speakers && workshop.speakers.length > 0 && (
                          <p className="text-sm text-ink-muted leading-snug mt-1">
                            Led by {workshop.speakers.join(", ")}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            </div>
          )}
        </Section>
      )}

      {/* ============ WANT TO SPEAK ============ */}
      <Section tone="surface">
        <Reveal className="flex flex-col items-center text-center gap-5 max-w-xl mx-auto">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-ink">
            Know someone who should speak?
          </h2>
          <p className="text-ink-muted">
            If you or someone you know would be a great fit to speak at the summit, we&apos;d love to
            hear from you.
          </p>
          <Button href="/contact" variant="primary">
            Get in touch
          </Button>
        </Reveal>
      </Section>
    </>
  );
}
