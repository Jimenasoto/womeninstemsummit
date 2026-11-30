import type { Metadata } from "next";
import Image from "next/image";
import { Section } from "@/components/Section";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { SpeakerCard } from "@/components/SpeakerCard";
import { speakers, pastSpeakers } from "@/content/speakers";
import { event } from "@/content/event";

export const metadata: Metadata = {
  title: "Speakers",
  description: "Meet the women in STEM speaking at the summit.",
};

function PastSpeakerCard({ speaker }: { speaker: (typeof pastSpeakers)[number] }) {
  const initials = speaker.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Card className="p-5 flex flex-col items-center text-center gap-3 h-full">
      <div className="w-20 h-20 rounded-full bg-surface-warm overflow-hidden flex items-center justify-center">
        {speaker.photo ? (
          <Image
            src={speaker.photo}
            alt={speaker.name}
            width={160}
            height={160}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="font-display font-black text-xl text-violet" aria-hidden="true">
            {initials}
          </span>
        )}
      </div>
      <div>
        <p className="font-display font-bold text-ink leading-snug">{speaker.name}</p>
        <p className="text-sm text-ink-muted">
          {speaker.title} &middot; {speaker.company}
        </p>
      </div>
    </Card>
  );
}

export default function SpeakersPage() {
  const announcedCount = speakers.filter((s) => s.announced).length;

  return (
    <>
      {/* ============ HEADER ============ */}
      <Section tone="bg">
        <Reveal className="max-w-2xl">
          <p className="font-sans font-bold text-xs tracking-[0.18em] uppercase text-magenta-deep mb-4">
            Speakers
          </p>
          <h1 className="font-display font-black text-4xl sm:text-5xl text-ink leading-[1.05] mb-6">
            Women leading in STEM, right now
          </h1>
          <p className="text-lg text-ink-muted leading-relaxed">
            {announcedCount > 0
              ? `${announcedCount} of ${speakers.length} speakers announced. The rest are revealing soon, follow along on Instagram to see them first.`
              : "Our full 2027 lineup is still coming together. Follow along on Instagram to see each speaker the moment they're announced."}
          </p>
        </Reveal>
      </Section>

      {/* ============ 2027 LINEUP ============ */}
      <Section tone="surface">
        {announcedCount === 0 ? (
          // Nobody's announced yet: one confident banner reads better than
          // 12 identical empty cards. Flip any speaker's `announced` to
          // `true` in content/speakers.ts and the full grid takes over.
          <Reveal>
            <Card className="max-w-xl mx-auto p-10 sm:p-14 text-center flex flex-col items-center gap-4">
              <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-surface-warm">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="w-7 h-7 text-magenta-deep" fill="none" stroke="currentColor" strokeWidth={1.75}>
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" strokeLinecap="round" />
                </svg>
              </span>
              <p className="font-display font-black text-3xl text-ink">Coming soon</p>
              <p className="text-ink-muted">
                We&apos;re locking in this year&apos;s lineup. Check back here, or follow along on
                Instagram to see each one the moment they&apos;re confirmed.
              </p>
            </Card>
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
          <Reveal>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-ink mb-3">
              Who spoke last year
            </h2>
            <p className="text-ink-muted mb-10 max-w-xl">
              A taste of the caliber of speaker this summit attracts.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {pastSpeakers.map((speaker, i) => (
              <Reveal key={speaker.name} delay={Math.min(i * 0.06, 0.3)}>
                <PastSpeakerCard speaker={speaker} />
              </Reveal>
            ))}
          </div>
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
          <Button href={`mailto:${event.contact.email}`} variant="primary">
            Get in touch
          </Button>
        </Reveal>
      </Section>
    </>
  );
}
