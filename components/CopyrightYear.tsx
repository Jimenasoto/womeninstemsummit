"use client";

// Next.js statically prerenders this whole site, so `new Date()` can't be
// called directly in a Server Component (the page would be rendered once,
// at build time, with no way to stay current). Isolating it here, on the
// client, keeps the footer's year accurate without making the rest of the
// page dynamic.
export function CopyrightYear() {
  return <>{new Date().getFullYear()}</>;
}
