"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import clsx from "clsx";
import { config } from "@/content/config";
import { Button } from "@/components/Button";

const LINKS = [
  { href: "/about", label: "About" },
  { href: "/schedule", label: "Schedule" },
  { href: "/speakers", label: "Speakers" },
  { href: "/last-year", label: "Last Year" },
  { href: "/sponsors", label: "Sponsors" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-surface/90 backdrop-blur-md border-b border-ink/10">
      <nav aria-label="Primary" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <Image
              src="/images/brand/logo-mark.png"
              alt=""
              aria-hidden="true"
              width={44}
              height={44}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full"
            />
            <span className="hidden sm:inline font-display font-black text-lg text-ink">
              Illuminating <span className="font-script font-normal text-magenta">the Future</span>
            </span>
            <span className="sr-only sm:hidden">Illuminating the Future: Women in STEM Summit</span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-6">
            {LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={clsx(
                      "text-sm font-bold transition-colors",
                      active ? "text-magenta-deep" : "text-ink hover:text-magenta-deep"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:block">
            <Button href={config.registerUrl} external variant="primary" className="!px-5 !py-2.5 !text-sm">
              Register
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="lg:hidden rounded-full w-10 h-10 flex items-center justify-center text-ink"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2}>
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu panel */}
        {open && (
          <div id="mobile-menu" className="lg:hidden pb-6">
            <ul className="flex flex-col gap-1">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className={clsx(
                      "block rounded-xl px-3 py-3 text-base font-bold",
                      pathname === link.href ? "text-magenta-deep bg-surface-warm" : "text-ink"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <Button href={config.registerUrl} external variant="primary" className="w-full">
                Register
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
