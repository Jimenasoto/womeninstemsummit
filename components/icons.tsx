// Small stroke-style icons for the three About-page goals. Always paired
// with a visible text label, so each is aria-hidden.

type IconProps = { className?: string };

export function InspireIcon({ className }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.75}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.25" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function EmpowerIcon({ className }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.75}>
      <path d="M8 13V7a2 2 0 1 1 4 0v5M12 12V5a2 2 0 1 1 4 0v7M16 12.5V8a2 2 0 1 1 4 0v6c0 3.9-3.1 7-7 7h-1a7 7 0 0 1-6-3.4L4.3 14a1.8 1.8 0 0 1 2.8-2.2L8 13" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ConnectIcon({ className }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.75}>
      <path d="M8 12.5l2.5 2.5L16 9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 8.5a3 3 0 0 1 3-3h1M21 15.5a3 3 0 0 1-3 3h-1" strokeLinecap="round" />
      <rect x="4" y="4" width="16" height="16" rx="7" />
    </svg>
  );
}
