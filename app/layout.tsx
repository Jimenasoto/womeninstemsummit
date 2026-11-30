import type { Metadata } from "next";
import { Fraunces, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { SkipLink } from "@/components/SkipLink";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { event } from "@/content/event";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "900"],
  style: ["normal", "italic"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// Update this once the site has a real domain (Vercel assigns one on first
// deploy), it's what makes Open Graph / Twitter image URLs absolute.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://womeninstemsummit.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${event.name} \u00b7 ${event.tagline}`,
    template: `%s \u00b7 ${event.tagline}`,
  },
  description: event.mission,
  openGraph: {
    title: `${event.name} \u00b7 ${event.tagline}`,
    description: event.mission,
    url: siteUrl,
    siteName: event.tagline,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${event.name} \u00b7 ${event.tagline}`,
    description: event.mission,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${instrumentSerif.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-bg text-ink">
        <SkipLink />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
