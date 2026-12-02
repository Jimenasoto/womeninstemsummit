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
// while the 2027 lineup is still coming together. Sources: the 2026 workshop
// tracker spreadsheet and the 2026 event pamphlet.
//
// `role` decides which section a speaker appears in:
//   "keynote"  -> the large featured card
//   "panel"    -> the Women in STEM Panel Series grid (portrait cards)
//   "workshop" -> the workshop speakers list; `title` is the session they led
//
// Photos: drop a portrait (4:5, ~640x800, see /public/README.md) in
// /public/images/speakers/ named after the speaker, e.g. megan-wiens.jpg,
// then set `photo: "/images/speakers/megan-wiens.jpg"`. Initials show until
// then.
export type PastSpeaker = {
  name: string;
  role: "keynote" | "panel" | "workshop";
  title: string | null;
  company: string;
  photo: string | null;
  jobTitle?: string; // their role at the company, e.g. "EV Quality Lead"
  linkedin?: string; // the card links here when set
  bio?: string; // shown on the keynote card
};

export const pastSpeakers: PastSpeaker[] = [
  // ---- Keynote ----
  {
    name: "Breanna Alvarez",
    role: "keynote",
    title: null,
    company: "Ford",
    photo: "/images/speakers/breanna-alvarez.jpg",
    jobTitle: "Product Development EV Quality Lead",
    linkedin: "https://www.linkedin.com/in/breanna-alvarez-785255173/",
    bio: "A proud Houstonian and Texas A&M \"Aggie,\" Breanna Alvarez has spent the last five years at Ford Motor Company navigating the fast-paced world of automotive innovation. Currently serving as a Product Development EV Quality Lead, she plays a critical role in the transition to electric mobility by ensuring the highest standards for new vehicle programs. As a young professional who sat in these same classrooms just a few years ago, Breanna is dedicated to sharing her authentic journey to help empower the next generation of Latina engineers and leaders.",
  },

  // ---- Women in Power Panel Series ----
  // Job titles and LinkedIn URLs come from the 2026 speaker form responses.
  {
    name: "Sabrina Araujo",
    role: "panel",
    title: null,
    company: "Bank of America",
    photo: "/images/speakers/sabrina-araujo.jpg",
  },
  {
    name: "Cassandra Cortez",
    role: "panel",
    title: null,
    company: "Primerica",
    photo: "/images/speakers/cassandra-cortez.jpg",
    jobTitle: "Regional Vice President",
    linkedin: "https://www.linkedin.com/in/cassandra-cortez-b8236970",
  },
  {
    name: "Mimi Garcia-Cox",
    role: "panel",
    title: null,
    company: "Accenture",
    photo: "/images/speakers/mimi-garcia-cox.jpg",
    jobTitle: "Senior Manager, Customer Growth Strategy",
    linkedin: "https://www.linkedin.com/in/mimi-garcia-cox-8ab3b233/",
  },
  {
    name: "Dee Peterson",
    role: "panel",
    title: null,
    company: "Microsoft",
    photo: "/images/speakers/dee-peterson.jpg",
    jobTitle: "Customer Success Account Manager",
    linkedin: "https://www.linkedin.com/in/dee-peterson-49837b3/",
  },
  {
    name: "Tania Franco",
    role: "panel",
    title: null,
    company: "Chicago Department of Aviation",
    photo: "/images/speakers/tania-franco.jpg",
    jobTitle: "General Manager of Airport Operations",
  },
  {
    name: "Melissa Pedrazzani",
    role: "panel",
    title: null,
    company: "Orlando Health",
    photo: "/images/speakers/melissa-pedrazzani.jpg",
    jobTitle: "Director, Neuroscience & Surgical Advanced Practice Providers",
    linkedin: "https://www.linkedin.com/in/melped",
  },

  // ---- Workshop speakers ----
  // Session titles follow the 2026 pamphlet.
  {
    name: "Megan Wiens",
    role: "workshop",
    title: "Data-Driven Productivity: Aligning Work with Your Body's Cycle",
    company: "Emerson",
    photo: "/images/speakers/megan-wiens.jpg",
    jobTitle: "Platform Manager, Instrument Connectivity",
    linkedin: "https://www.linkedin.com/in/megan-wiens",
  },
  {
    name: "Alisha Gupta",
    role: "workshop",
    title: "Balancing Passion & Profession: The Power of \"AND\"",
    company: "Beauty in Balance",
    photo: "/images/speakers/alisha-gupta.jpg",
    jobTitle: "Founder · Strategy Consultant at Accenture",
    linkedin: "https://www.linkedin.com/in/alishag9/",
  },
  {
    name: "Kassie Ramirez",
    role: "workshop",
    title: "Transitioning From Intern to Full-Time",
    company: "HDR",
    photo: "/images/speakers/kassie-ramirez.jpg",
    jobTitle: "Roadway Coordinator",
    linkedin: "https://www.linkedin.com/in/kassieramirez",
  },
  {
    name: "Elisa Cruz",
    role: "workshop",
    title: "Data, Leadership & Impact: Building Your Career in Tech & Operations",
    company: "Amazon",
    photo: "/images/speakers/elisa-cruz.jpg",
  },
  {
    name: "Cassandra Cortez",
    role: "workshop",
    title: "Building Generational Wealth",
    company: "Primerica",
    photo: "/images/speakers/cassandra-cortez.jpg",
    jobTitle: "Regional Vice President",
    linkedin: "https://www.linkedin.com/in/cassandra-cortez-b8236970",
  },
  {
    name: "Meghan Shea",
    role: "workshop",
    title: "Know Your Worth: Negotiating Salary with Confidence in STEM",
    company: "GE Appliances",
    photo: "/images/speakers/meghan-shea.jpg",
    jobTitle: "Talent Acquisition Business Partner",
    linkedin: "https://www.linkedin.com/in/meghanshea/",
  },
  {
    name: "Natalia Vega Krutzfeldt",
    role: "workshop",
    title: "Investing in You: Building Wealth Through Career Strategy",
    company: "Bank of America",
    photo: "/images/speakers/natalia-vega-krutzfeldt.jpg",
  },
];

// The rest of last year's workshops, led by company teams. Shown as a list
// of sessions rather than speaker cards. `speakers` lists the people who
// led each one, from the 2026 speaker form, and only includes people who
// gave consent there to use their information for promotion. If you get a
// headshot for one of them, they can move into `pastSpeakers` above.
export type CompanyWorkshop = {
  title: string;
  host: string;
  speakers?: string[];
};

export const pastCompanyWorkshops: CompanyWorkshop[] = [
  {
    title: "Climbing Up the Ladder",
    host: "Accenture",
    speakers: ["Kamila Achi", "Aileen Hirsch", "Mimi Garcia-Cox", "Marianne Cano"],
  },
  {
    title: "Day-In-The-Life: Inside Our Engineering Teams",
    host: "Burns & McDonnell",
    speakers: ["Monica Fernandez"],
  },
  { title: "Breaking Barriers in Industrial Sectors", host: "Wabtec" },
  {
    title: "STEM + Business: Non-traditional Career Paths",
    host: "NSBE",
    speakers: ["Amari Griffin (eBay)"],
  },
  {
    title: "Ask Me Anything: Women Leaders in STEM",
    host: "Rockwell Automation",
    speakers: ["Lillie Rodriguez", "Zully Laverde"],
  },
  {
    title: "Her Path Forward: Stories of Resilience, Growth, and Innovation",
    host: "UL Solutions",
    speakers: ["Dr. Ashley Jones-McCollum", "Marianna Fernandez", "Jasmine Martinez (moderator)"],
  },
  { title: "Leading Without Authority", host: "NSBE" },
  { title: "Financial Wellness: Eliminating Money Stress While Building Wealth", host: "Bank of America" },
  { title: "Tech Forward: Let's Talk Data", host: "Microsoft", speakers: ["Chris Vazquez"] },
  { title: "Networking & LinkedIn 101", host: "ComEd" },
  {
    title: "Using Your STEM Degree to Build a Career in Patent Law",
    host: "Marshall, Gerstein & Borun / HLAI",
    speakers: [
      "Matt Jorge",
      "Alejandra Camacho",
      "Daniela Dulworth",
      "Felipe Hernandez (P3ip)",
      "Maricely Ramírez-Hernández, Ph.D. (Argonne National Laboratory)",
    ],
  },
];
