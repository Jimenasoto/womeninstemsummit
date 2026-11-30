// ============================================================================
// SPEAKERS: the Speakers page grid.
//
// Every slot starts as `announced: false`, which renders a designed
// "Revealing Soon" placeholder card instead of a broken-looking empty one.
//
// To reveal a speaker: flip `announced` to `true` and fill in their name,
// title, company, photo, and bio. Nothing else needs to change.
// ============================================================================

export type Speaker = {
  id: string;
  announced: boolean;
  name: string | null;
  title: string | null;
  company: string | null;
  photo: string | null; // path under /public, e.g. "/images/speakers/jane-doe.jpg"
  bio: string | null;
};

function unannounced(id: string): Speaker {
  return {
    id,
    announced: false,
    name: null,
    title: null,
    company: null,
    photo: null,
    bio: null,
  };
}

export const speakers: Speaker[] = Array.from({ length: 12 }, (_, i) =>
  unannounced(`speaker-${i + 1}`)
);

// Past speakers, shown in their own section so the page has real substance
// while the 2027 lineup is still coming together. Source: the 2026 workshop
// tracker spreadsheet. `title` here is the workshop/session they led, not a
// job title, since that's what the tracker actually recorded. Add a `photo`
// path under /public/images/speakers/ once you have one; initials show
// until then.
export type PastSpeaker = {
  name: string;
  title: string;
  company: string;
  photo: string | null;
};

export const pastSpeakers: PastSpeaker[] = [
  { name: "Breanna Alvarez", title: "Keynote Speaker", company: "Ford", photo: null },
  {
    name: "Megan Wiens",
    title: "Data-Driven Productivity: Aligning Work with Your Body's Cycle",
    company: "Emerson",
    photo: null,
  },
  {
    name: "Alisha Gupta",
    title: "Balancing Passion & Profession: The Power of \"AND\"",
    company: "Beauty in Balance",
    photo: null,
  },
  {
    name: "Kassie Ramirez",
    title: "Transitioning From Intern to Full Time",
    company: "HDR",
    photo: null,
  },
  {
    name: "Elisa Cruz",
    title: "Data, Leadership & Impact: Building Your Career in Tech and Operations",
    company: "Amazon",
    photo: null,
  },
  {
    name: "Cassandra Cortez",
    title: "Building Generational Wealth",
    company: "Primerica",
    photo: null,
  },
  {
    name: "Meghan Shea",
    title: "Know Your Worth: Negotiating with Confidence in STEM",
    company: "GE Appliances",
    photo: null,
  },
  {
    name: "Natalia Vega Krutzfeldt",
    title: "Investing in You: Building Wealth Through Career Strategy",
    company: "Bank of America",
    photo: null,
  },
];
