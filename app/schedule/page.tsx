import type { Metadata } from "next";
import clsx from "clsx";
import { Section } from "@/components/Section";
import { Card } from "@/components/Card";
import { Reveal } from "@/components/Reveal";
import { WorkshopSlotCard } from "@/components/WorkshopSlotCard";
import { event } from "@/content/event";
import { schedule, scheduleNote, type ScheduleBlock } from "@/content/schedule";

export const metadata: Metadata = {
  title: "Schedule",
  description: "The full day, from check-in to closing remarks.",
};

const KIND_LABEL: Record<ScheduleBlock["kind"], string> = {
  checkin: "Check In",
  keynote: "Keynote",
  panel: "Cafecito",
  session: "Workshops",
  break: "Break",
  fair: "Career Fair",
  closing: "Closing",
};

const KIND_DOT: Record<ScheduleBlock["kind"], string> = {
  checkin: "bg-ink-muted",
  keynote: "bg-magenta-deep",
  panel: "bg-violet",
  session: "bg-purple",
  break: "bg-sky",
  fair: "bg-magenta-deep",
  closing: "bg-ink-muted",
};

export default function SchedulePage() {
  return (
    <>
      {/* ============ HEADER ============ */}
      <Section tone="bg">
        <Reveal className="max-w-2xl">
          <p className="font-sans font-bold text-xs tracking-[0.18em] uppercase text-magenta-deep mb-4">
            Schedule
          </p>
          <h1 className="font-display font-black text-4xl sm:text-5xl text-ink leading-[1.05] mb-6">
            The full day, start to finish
          </h1>
          <p className="text-lg text-ink-muted leading-relaxed">
            {event.date.display} &middot; {event.date.startTime} to {event.date.endTime} &middot;{" "}
            {event.location.city}, {event.location.state}
          </p>
          <p className="mt-2">
            {event.location.venue ? (
              <span className="font-bold text-ink">{event.location.venue}</span>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full bg-surface-warm px-4 py-1.5 text-sm font-bold text-ink-muted">
                Venue announced soon
              </span>
            )}
          </p>
        </Reveal>
      </Section>

      {/* ============ TIMELINE ============ */}
      <Section tone="surface">
        <div className="relative max-w-3xl mx-auto">
          {/* Connecting line */}
          <div
            aria-hidden="true"
            className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-ink/10"
          />

          <ol className="flex flex-col gap-10">
            {schedule.map((block, i) => (
              <Reveal key={block.id} delay={Math.min(i * 0.04, 0.3)}>
                <li className="relative pl-8 sm:pl-10">
                  <span
                    aria-hidden="true"
                    className={clsx(
                      "absolute left-0 top-1.5 w-[15px] h-[15px] sm:w-[19px] sm:h-[19px] rounded-full ring-4 ring-surface",
                      KIND_DOT[block.kind]
                    )}
                  />

                  <p className="text-xs font-bold uppercase tracking-wide text-ink-muted mb-1">
                    {block.time} &middot; {KIND_LABEL[block.kind]}
                  </p>
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-ink mb-3">
                    {block.title}
                  </h2>

                  {block.workshops && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                      {block.workshops.map((slot) => (
                        <WorkshopSlotCard key={slot.id} slot={slot} />
                      ))}
                    </div>
                  )}
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal>
          <Card className="max-w-3xl mx-auto mt-14 p-6 text-center">
            <p className="text-sm text-ink-muted italic">{scheduleNote}</p>
          </Card>
        </Reveal>
      </Section>
    </>
  );
}
