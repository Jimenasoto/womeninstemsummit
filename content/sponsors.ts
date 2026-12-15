// ============================================================================
// SPONSORS: tiers, the benefits comparison, workshop-hosting options, and
// who's confirmed so far. Source: the 2027 sponsorship packet.
//
// To add a confirmed sponsor: add their name (and logo, once you have one)
// to the right tier's array in `confirmedSponsors`. An empty tier renders a
// clean "open for 2027" state instead of a blank gap.
// ============================================================================

export type TierName = "Gold" | "Silver" | "Bronze" | "Ally";

export const tiers: { name: TierName; price: string }[] = [
  { name: "Gold", price: "$5,000+" },
  { name: "Silver", price: "$2,000" },
  { name: "Bronze", price: "$1,000" },
  { name: "Ally", price: "$500*" },
];

// Footnote for the Ally tier's asterisk, shown under the tier cards.
export const allyFootnote =
  "*Ally sponsors are listed by name only (no logo) on printed and digital agenda and signage.";

// The full benefit-by-tier comparison table, straight from the packet.
export const benefitMatrix: { benefit: string; tiers: TierName[] }[] = [
  {
    benefit: "Printed/digital agenda logos and signage (*only name will be listed for Ally)",
    tiers: ["Gold", "Silver", "Bronze", "Ally"],
  },
  {
    benefit: "Corporate logo on all electronic communications",
    tiers: ["Gold", "Silver", "Bronze"],
  },
  {
    benefit: "Access to conducting a workshop for attendees",
    tiers: ["Gold", "Silver", "Bronze"],
  },
  {
    benefit: "Social media promotion (LinkedIn, Instagram, Facebook)",
    tiers: ["Gold", "Silver"],
  },
  {
    benefit: "Opportunity to display corporate banner at SHPE Region 6 activities",
    tiers: ["Gold", "Silver"],
  },
  {
    benefit: "Resume booklet",
    tiers: ["Gold"],
  },
  {
    benefit: "Keynote speaker slot (Opening Ceremony)",
    tiers: ["Gold"],
  },
];

// From the packet's Sponsorship Form page: how excess funding is handled.
export const sponsorshipDisclaimer =
  "Excess funding will be divided between the chapters that volunteered at the event and will be used to support their future programming, attendance to the SHPE National Conference, professional development, or other organizational initiatives.";

// Sponsors confirmed for THIS year, grouped by tier. Starts empty, the
// Sponsors page shows an "open for 2027" state per tier until these fill in.
export const confirmedSponsors: Record<TierName, { name: string; logo: string | null }[]> = {
  Gold: [],
  Silver: [],
  Bronze: [],
  Ally: [],
};

// The workshop types a sponsor can choose to host, from the packet's
// "Workshop Ideas" catalog. Shown on the Sponsors page as hosting options.
export const workshopHostingOptions = [
  {
    name: "Keynote",
    description: "An inspirational speech from a woman in STEM.",
  },
  {
    name: "Women in Power Panel Series",
    description: "Female executives share lessons from their leadership paths.",
  },
  {
    name: "Day in the Life",
    description:
      "A firsthand look at STEM careers: current projects, workplace culture, and insights.",
  },
  {
    name: "Own the Room: Public Speaking for Women in STEM",
    description:
      "Strengthen public speaking and communication skills in professional settings.",
  },
  {
    name: "Networking without Awkwardness",
    description:
      "Build confidence with elevator pitches, conversation starters, and coffee-chat requests.",
  },
  {
    name: "AI in Action",
    description: "Real-world applications of AI across STEM industries.",
  },
  {
    name: "Career Crossroads",
    description:
      "Explore diverse STEM roles: research, sales, management, and entrepreneurship.",
  },
  {
    name: "Technical Interview Prep",
    description:
      "Strategies for approaching technical interview questions and problem-solving.",
  },
  {
    name: "STEM in Unexpected Career Paths",
    description:
      "How STEM backgrounds lead to patent law, public policy, finance, consulting, and business.",
  },
  {
    name: "Beyond Burnout: Building a Sustainable STEM Career",
    description:
      "Strategies for managing stress and maintaining a healthy work-life balance.",
  },
  {
    name: "Workshop Rotations: Hands-On Career Development",
    description:
      "20-minute rotations covering resume building, mock interviews, LinkedIn, and networking 101.",
  },
  {
    name: "StartUp Booths",
    description:
      "Chicagoland-area startups get a booth during the lunch exhibit.",
  },
] as const;
