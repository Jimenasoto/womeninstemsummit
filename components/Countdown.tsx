"use client";

import { useEffect, useState } from "react";

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };

function getTimeLeft(targetIso: string): TimeLeft {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function Unit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center min-w-[64px] rounded-2xl bg-surface px-3 py-3 shadow-[0_1px_3px_rgba(42,27,94,0.1),0_8px_24px_rgba(42,27,94,0.06)]">
      <span className="font-display font-black text-2xl sm:text-3xl text-magenta tabular-nums">
        {String(value).padStart(2, "0")}
      </span>
      <span className="text-[10px] font-bold uppercase tracking-wider text-ink-muted">
        {label}
      </span>
    </div>
  );
}

/** Live countdown to the event date. Updates every second; ticking seconds
 * are intentionally not announced to screen readers (the full date is
 * already stated in visible text nearby) to avoid spamming aria-live. */
export function Countdown({ targetIso }: { targetIso: string }) {
  // Start at null so server and first client render match (no clock skew
  // flash), then compute the real value once mounted.
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    // The initial setState here is a deliberate exception to
    // react-hooks/set-state-in-effect: the real value depends on the
    // client's clock (Date.now()) and can't be derived during render
    // without risking a server/client hydration mismatch, so it's computed
    // once on mount instead, same as the interval's recurring updates below.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTimeLeft(getTimeLeft(targetIso));
    const id = setInterval(() => setTimeLeft(getTimeLeft(targetIso)), 1000);
    return () => clearInterval(id);
  }, [targetIso]);

  const t = timeLeft ?? { days: 0, hours: 0, minutes: 0, seconds: 0 };

  return (
    <div role="timer" aria-label="Countdown to the summit" className="flex gap-3">
      <Unit value={t.days} label="Days" />
      <Unit value={t.hours} label="Hours" />
      <Unit value={t.minutes} label="Min" />
      <Unit value={t.seconds} label="Sec" />
    </div>
  );
}
