// ============================================================================
// SPONSORS: tiers, the benefits comparison, workshop-hosting options, and
// who's confirmed so far. Source: the 2027 sponsorship packet.
//
// To add a confirmed sponsor: add their name (and logo, once you have one)
// to the right tier's array in `confirmedSponsors`. An empty tier renders a
// clean "open for 2027" state instead of a blank gap.
// ============================================================================

export type TierName = "Platinum" | "Gold" | "Silver" | "Bronze";

export const tiers: { name: TierName; price: string }[] = [
  { name: "Platinum", price: "$10,000+" },
  { name: "Gold", price: "$7,500" },
  { name: "Silver", price: "$5,000" },
  { name: "Bronze", price: "$2,500" },
];

// The full benefit-by-tier comparison table, straight from the packet.
export const benefitMatrix: { benefit: string; tiers: TierName[] }[] = [
  {
    benefit: "Corporate logo on all electronic communications",
    tiers: ["Platinum", "Gold", "Silver", "Bronze"],
  },
  {
    benefit: "Access to conducting a workshop for attendees",
    tiers: ["Platinum", "Gold", "Silver", "Bronze"],
  },
  {
    benefit: "Social media promotion (LinkedIn, Instagram, Facebook)",
    tiers: ["Platinum", "Gold", "Silver"],
  },
  {
    benefit: "Corporate banner display at SHPE Region 6 activities",
    tiers: ["Platinum", "Gold"],
  },
  {
    benefit: "Resume booklet",
    tiers: ["Platinum", "Gold"],
  },
  {
    benefit: "Keynote speaker slot (Opening Ceremony)",
    tiers: ["Platinum"],
  },
  {
    benefit: "Private networking dinner with the committee team",
    tiers: ["Platinum"],
  },
];

// Sponsors confirmed for THIS year, grouped by tier. Starts empty, the
// Sponsors page shows an "open for 2027" state per tier until these fill in.
export const confirmedSponsors: Record<TierName, { name: string; logo: string | null }[]> = {
  Platinum: [],
  Gold: [],
  Silver: [],
  Bronze: [],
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
