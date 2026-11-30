import { type ReactNode } from "react";
import clsx from "clsx";

type SectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  /** Background treatment for this section. */
  tone?: "bg" | "surface" | "warm";
  /** Remove default vertical padding (for sections that manage their own). */
  tight?: boolean;
};

const TONE_CLASSES: Record<NonNullable<SectionProps["tone"]>, string> = {
  bg: "bg-bg",
  surface: "bg-surface",
  warm: "bg-surface-warm",
};

/** Consistent page-section wrapper: max width, horizontal gutter, vertical rhythm. */
export function Section({ children, className, id, tone = "bg", tight = false }: SectionProps) {
  return (
    <section id={id} className={clsx(TONE_CLASSES[tone], className)}>
      <div
        className={clsx(
          "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8",
          !tight && "py-16 sm:py-20 lg:py-24"
        )}
      >
        {children}
      </div>
    </section>
  );
}
