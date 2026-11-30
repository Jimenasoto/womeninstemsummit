import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/Section";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { GlowOrbs } from "@/components/GlowOrbs";
import { Countdown } from "@/components/Countdown";
import { StatCounter } from "@/components/StatCounter";
import { LogoMarquee } from "@/components/LogoMarquee";
import { SpeakerCard } from "@/components/SpeakerCard";
import { Reveal } from "@/components/Reveal";
import { EmailCapture } from "@/components/EmailCapture";
import { event } from "@/content/event";
import { config } from "@/content/config";
import { speakers } from "@/content/speakers";
import { galleryPhotos } from "@/content/gallery";

const DAY_HIGHLIGHTS = [
  { time: "9:00 AM", label: "Check In & Breakfast" },
  { time: "10:00 AM", label: "Keynote Speaker" },
  { time: "11:00 AM", label: "Women in Power Panel" },
  { time: "12:00 PM", label: "Workshop Sessions" },
  { time: "4:20 PM", label: "Career Fair" },
  { time: "5:30 PM", label: "Dinner & Networking" },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `${event.name} · ${event.tagline}`,
    startDate: event.date.iso,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: event.location.venue ?? "Venue to be announced",
      address: {
        "@type": "PostalAddress",
        addressLocality: event.location.city,
        addressRegion: event.location.state,
      },
    },
    description: event.mission,
    organizer: {
      "@type": "Organization",
      name: event.organizer.name,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ============ HERO ============ */}
      {/* The logo IS the brand, it leads, full-bleed and unmissable, the
          way the previous site did. Everything else supports it. */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#fff8f2] via-[#fdf0f7] to-[#eaf1fd]">
        <GlowOrbs
          orbs={[
            { color: "magenta", size: 420, top: "-140px", left: "-120px" },
            { color: "indigo", size: 460, bottom: "-160px", right: "-120px" },
            { color: "coral", size: 180, top: "0px", right: "15%" },
          ]}
        />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-20 sm:pb-28 flex flex-col items-center text-center">
          <p className="font-sans font-bold text-xs tracking-[0.18em] uppercase text-magenta-deep mb-4">
            {event.organizer.name} &middot; {event.organizer.region}
          </p>

          <Image
            src="/images/brand/logo-mark.png"
            alt={`${event.name} · ${event.tagline}`}
            width={500}
            height={500}
            priority
            className="w-64 h-64 sm:w-96 sm:h-96 drop-shadow-[0_20px_50px_rgba(109,40,217,0.25)]"
          />

          <div className="w-full max-w-sm h-px bg-ink/15 my-6" />

          <p className="font-sans font-bold text-sm sm:text-base text-violet tracking-wide">
            {event.date.display.toUpperCase()} &middot; {event.location.city.toUpperCase()},{" "}
            {event.location.state.toUpperCase()}
          </p>

          <div className="mt-8">
            <Countdown targetIso={event.date.iso} />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <Button href={config.registerUrl} external variant="primary">
              Register
            </Button>
            <Button href="/sponsors" variant="secondary">
              Become a Sponsor
            </Button>
          </div>
        </div>
      </section>

      {/* ============ STATS BAND ============ */}
      <Section tone="surface">
        <Reveal>
          <p className="text-center font-display font-bold text-2xl sm:text-3xl text-ink mb-10">
            Last Year&apos;s Success!
          </p>
        </Reveal>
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

      {/* ============ WHAT THE DAY LOOKS LIKE ============ */}
      <Section tone="bg">
        <Reveal>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <h2 className="font-display font-black text-3xl sm:text-4xl text-ink">
              What the day looks like
            </h2>
            <Link href="/schedule" className="font-bold text-magenta-deep hover:text-magenta-deep-dark">
              Full schedule &rarr;
            </Link>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {DAY_HIGHLIGHTS.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.05}>
              <Card className="p-4 h-full">
                <p className="text-xs font-bold text-magenta-deep uppercase tracking-wide">{item.time}</p>
                <p className="mt-1 font-display font-bold text-ink leading-snug">{item.label}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ============ SPEAKER TEASER ============ */}
      <Section tone="surface">
        <Reveal>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <h2 className="font-display font-black text-3xl sm:text-4xl text-ink">Speakers</h2>
            <Link href="/speakers" className="font-bold text-magenta-deep hover:text-magenta-deep-dark">
              Meet them all &rarr;
            </Link>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {speakers.slice(0, 4).map((speaker, i) => (
            <Reveal key={speaker.id} delay={i * 0.06}>
              <SpeakerCard speaker={speaker} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ============ SPONSOR + CAMPUS MARQUEES ============ */}
      <Section tone="warm" tight>
        <div className="py-14 sm:py-16 flex flex-col gap-10">
          <div>
            <Reveal>
              <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-ink-muted mb-8">
                Companies who showed up last year
              </p>
            </Reveal>
            <LogoMarquee items={event.pastSponsors} label="sponsor" />
          </div>
          <div>
            <Reveal>
              <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-ink-muted mb-8">
                Campuses represented
              </p>
            </Reveal>
            <LogoMarquee items={event.pastCampuses} label="campus" reverse />
          </div>
        </div>
      </Section>

      {/* ============ PHOTO STRIP ============ */}
      <Section tone="bg">
        <Reveal>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <h2 className="font-display font-black text-3xl sm:text-4xl text-ink">
              The room, last year
            </h2>
            <Link href="/last-year" className="font-bold text-magenta-deep hover:text-magenta-deep-dark">
              See the recap &rarr;
            </Link>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {galleryPhotos.map((photo, i) => (
            <Reveal key={photo.src} delay={i * 0.08}>
              <div className="rounded-3xl overflow-hidden aspect-[4/3]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={600}
                  height={450}
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ============ EMAIL CAPTURE ============ */}
      <Section tone="surface">
        <Reveal className="flex flex-col items-center text-center gap-5">
          <h2 className="font-display font-black text-3xl sm:text-4xl text-ink">
            Not ready to register? Stay in the loop.
          </h2>
          <p className="text-ink-muted max-w-md">
            We&apos;ll email you when speakers, workshops, and the venue are announced.
          </p>
          <EmailCapture />
        </Reveal>
      </Section>
    </>
  );
}
