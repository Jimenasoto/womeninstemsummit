import Link from "next/link";
import Image from "next/image";
import { event } from "@/content/event";
import { CopyrightYear } from "@/components/CopyrightYear";

const LINKS = [
  { href: "/about", label: "About" },
  { href: "/schedule", label: "Schedule" },
  { href: "/speakers", label: "Speakers" },
  { href: "/last-year", label: "Last Year" },
  { href: "/sponsors", label: "Sponsors" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-surface border-t border-ink/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          <div>
            <p className="font-display font-black text-lg text-ink">
              Illuminating <span className="font-script font-normal text-magenta">the Future</span>
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              {event.date.display} &middot; {event.location.city}, {event.location.state}
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm font-bold text-ink hover:text-magenta-deep">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-2">
            <a href={`mailto:${event.contact.email}`} className="text-sm font-bold text-ink hover:text-magenta-deep">
              {event.contact.email}
            </a>
            <div className="flex gap-4">
              <a
                href={event.contact.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-ink hover:text-magenta-deep"
              >
                Instagram
              </a>
              <a
                href={event.contact.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-ink hover:text-magenta-deep"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-ink/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Image
              src="/images/brand/shpetinas-logo.png"
              alt={`${event.organizer.name}, ${event.organizer.region}`}
              width={140}
              height={56}
              className="h-10 w-auto"
            />
            <span className="text-xs text-ink-muted">
              Organized by {event.organizer.name} &middot; {event.organizer.region}
            </span>
          </div>
          <p className="text-xs text-ink-muted">
            &copy; <CopyrightYear /> {event.tagline}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
