// ============================================================================
// GALLERY: the Last Year recap page: real photos from the 2026 summit,
// plus space for attendee quotes.
//
// To add more photos: drop the file in /public/images/last-year/ and add an
// entry below. To add a quote: add an object to `quotes`.
// ============================================================================

export type GalleryPhoto = {
  src: string;
  alt: string;
};

export const galleryPhotos: GalleryPhoto[] = [
  {
    src: "/images/last-year/speaker-mic.jpg",
    alt: "A SHPEtinas organizer speaking into a microphone to welcome attendees",
  },
  {
    src: "/images/last-year/panel-audience.jpg",
    alt: "Attendees in a lecture hall listening to the Women in Power panel",
  },
  {
    src: "/images/last-year/startup-booth.jpg",
    alt: "Attendees chatting at a lunch exhibit table under the 'Climbing up the Ladder' workshop display",
  },
];

export type Quote = {
  quote: string;
  attribution: string;
};

// Real attendee quotes go here as they come in, this stays empty rather
// than shipping with invented testimonials.
export const quotes: Quote[] = [];

// A few real session titles from last year's workshop tracker, shown on
// the Last Year page as a quick taste of what was covered. Add or swap
// titles here; no need to list all 18.
export const pastWorkshopHighlights: string[] = [
  "Her Path Forward: Stories of Resilience, Growth, and Innovation",
  "Know Your Worth: Negotiating with Confidence in STEM",
  "Investing in You: Building Wealth Through Career Strategy",
  "Data, Leadership & Impact: Building Your Career in Tech and Operations",
  "Using Your STEM Degree to Build a Career in Patent Law",
  "Balancing Passion & Profession: The Power of \"AND\"",
];
