"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import clsx from "clsx";

type StatCounterProps = {
  /** e.g. "200+", "15+", or a plain number like 16 */
  value: string | number;
  className?: string;
};

function parseValue(value: string | number): { target: number; suffix: string } {
  const str = String(value);
  const match = str.match(/^(\d+)(.*)$/);
  if (!match) return { target: 0, suffix: str };
  return { target: parseInt(match[1], 10), suffix: match[2] };
}

/** A number that counts up from 0 once it scrolls into view. Jumps straight
 * to the final value when the viewer prefers reduced motion. */
export function StatCounter({ value, className }: StatCounterProps) {
  const { target, suffix } = parseValue(value);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion) {
      // Deliberate exception to react-hooks/set-state-in-effect: this skips
      // straight to the final value when motion is off, which depends on
      // `inView` (an effect-driven ref observation), not a render-time
      // computation.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDisplay(target);
      return;
    }
    let start: number | null = null;
    const duration = 1400;
    let frame: number;
    function step(ts: number) {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      // ease-out cubic for a confident, settling finish
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, prefersReducedMotion, target]);

  return (
    <span ref={ref} className={clsx("font-display font-black tabular-nums", className)}>
      {display}
      {suffix}
    </span>
  );
}
