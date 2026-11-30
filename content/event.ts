// ============================================================================
// EVENT: the core facts about the summit itself. Date, place, mission,
// the "why", and the headline numbers from last year.
//
// Edit the values below. Nothing here is a component or a type you need to
// touch, just text and numbers.
// ============================================================================

export const event = {
  name: "Illuminating the Future",
  tagline: "Women in STEM Summit",

  // Organizer credit, shown small, in the footer and on the About page.
  // See the README if you ever need to turn this off.
  organizer: {
    name: "SHPEtinas",
    region: "SHPE Region 6",
  },

  date: {
    // ISO string with timezone. This is what the countdown timer on the
    // Home page counts down to. Keep the format exactly like this.
    iso: "2027-02-27T09:00:00-06:00",
    display: "Saturday, February 27, 2027",
    startTime: "9:00 AM",
    endTime: "7:00 PM",
  },

  location: {
    city: "Chicago",
    state: "Illinois",
    // Venue is TBD. Leave this as `null` until it's announced. Every page
    // that shows the venue already knows how to render a graceful
    // "Venue announced soon" state when this is null.
    venue: null as string | null,
    address: null as string | null,
  },

  // Public contact info, safe to show anywhere on the site.
  // NOTE: this is intentionally different from the program manager's email
  // in the sponsorship packet. Never swap in a personal/internal email here.
  contact: {
    email: "womeninstemsummit@gmail.com",
    instagram: {
      handle: "@womeninstemsummit",
      url: "https://instagram.com/womeninstemsummit",
    },
    linkedin: {
      label: "Women in STEM Summit",
      // Swap in the real LinkedIn company page URL once it exists.
      url: "https://www.linkedin.com/company/women-in-stem-summit",
    },
  },

  // The mission statement, shown on About.
  mission:
    "To Inspire, Empower, and Connect. Not just Latinas in STEM, but Women in STEM.",

  // The "why" behind the summit, adapted from the background section of
  // the sponsorship packet. Shown on About, right above the stat moment.
  why: "Women in STEM still hear they got the job because of a quota, that they're too emotional, that they can't have it all. Representation matters: the numbers below aren't just statistics, they're missed opportunity. We created this summit because women lift each other up as we rise.",

  // The representation stat, treated as a real data moment on About, not
  // buried in body text. Source: event background section of the 2027
  // sponsorship packet.
  representationStat: {
    workforcePercent: 18,
    workforceLabel: "of the U.S. STEM workforce is women",
    latinaPercent: 2,
    latinaLabel: "of the U.S. STEM workforce is Latina",
  },

  // The three goals, in order. Each maps to one icon + one short line on
  // the About page.
  goals: [
    {
      name: "Inspire",
      description:
        "Show every attendee women whose careers prove what's possible in STEM.",
    },
    {
      name: "Empower",
      description:
        "Hands-on skills: interviewing, negotiating, public speaking. Not just talk.",
    },
    {
      name: "Connect",
      description:
        "Build a real network: mentors, peers, and recruiters who stay in touch after the day ends.",
    },
  ],

  // Last year's numbers, the strongest proof point on the whole site.
  // These power the animated stats band on Home and the recap on Last Year.
  previousSummit: {
    attendees: "200+",
    workshops: 16,
    companies: "15+",
    volunteers: 40,
  },

  // Campuses represented last year (shown on the Last Year page). `logo` is
  // a path under /public/images/campuses/ once you have one; null falls
  // back to a clean text card. Most of these were sourced from Wikimedia
  // Commons for attribution; swap in a campus's own logo file if they ever
  // send one. Two notes on substitutes made here:
  //  - UIC and UIUC share one generic University of Illinois System seal
  //    on Wikipedia, so each uses its own campus wordmark instead (so the
  //    two don't look identical on the wall).
  //  - Wilbur Wright College has no standalone logo on Wikipedia (only a
  //    building photo), so it uses the City Colleges of Chicago system
  //    logo instead (Wright is one of the City Colleges of Chicago).
  pastCampuses: [
    { name: "University of Illinois Chicago", logo: "/images/campuses/uic.png" as string | null },
    { name: "Northwestern University", logo: "/images/campuses/northwestern.svg" as string | null },
    {
      name: "University of Illinois Urbana-Champaign",
      logo: "/images/campuses/uiuc.svg" as string | null,
    },
    {
      name: "Illinois Institute of Technology",
      logo: "/images/campuses/iit.svg" as string | null,
    },
    { name: "Iowa State University", logo: "/images/campuses/iowa-state.svg" as string | null },
    { name: "Southern Illinois University", logo: "/images/campuses/siu.png" as string | null },
    { name: "Wilbur Wright College", logo: "/images/campuses/wilbur-wright.png" as string | null },
    {
      name: "Milwaukee School of Engineering",
      logo: "/images/campuses/msoe.svg" as string | null,
    },
  ],

  // Past sponsor companies (logo marquee on Home, full list on Last Year
  // and Sponsors). Logos are not required, the marquee falls back to a
  // clean wordmark chip when no logo file is set. Drop logo files in
  // /public/images/sponsors/ and reference them here when you have them.
  // Most of these were sourced from Wikimedia Commons for sponsor
  // recognition; swap in the company's own logo file if they ever send one.
  pastSponsors: [
    { name: "Microsoft", logo: "/images/sponsors/microsoft.svg" as string | null },
    { name: "Bank of America", logo: "/images/sponsors/bank-of-america.svg" as string | null },
    { name: "Ford", logo: "/images/sponsors/ford.svg" as string | null },
    { name: "Amazon", logo: "/images/sponsors/amazon.svg" as string | null },
    { name: "Accenture", logo: "/images/sponsors/accenture.svg" as string | null },
    { name: "Emerson", logo: "/images/sponsors/emerson.svg" as string | null },
    { name: "UL Solutions", logo: "/images/sponsors/ul-solutions.svg" as string | null },
    { name: "ComEd / Exelon", logo: "/images/sponsors/comed.png" as string | null },
    { name: "Burns & McDonnell", logo: "/images/sponsors/burns-mcdonnell.png" as string | null },
    { name: "Wabtec", logo: "/images/sponsors/wabtec.svg" as string | null },
    { name: "HDR", logo: "/images/sponsors/hdr.png" as string | null },
    {
      name: "Rockwell Automation",
      logo: "/images/sponsors/rockwell-automation.svg" as string | null,
    },
    { name: "HLAI", logo: null as string | null },
    { name: "GE Appliances", logo: "/images/sponsors/ge-appliances.svg" as string | null },
  ],
};
