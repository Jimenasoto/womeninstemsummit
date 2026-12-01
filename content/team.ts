// ============================================================================
// TEAM: the organizing committee, shown as a card grid on the About page.
//
// To add or update someone:
//   1. Drop their photo in /public/images/team/ (square, at least 400x400px
//      see /public/README.md for exact export guidance)
//   2. Add/edit an entry below with their name, role, and the photo path
//
// `photo: null` renders a clean initials avatar instead of a broken image,
// safe to leave as null until a photo is ready.
// ============================================================================

export type TeamMember = {
  name: string;
  role: string;
  photo: string | null;
};

// The founder, shown in her own spotlight section above the team grid.
// `program` is her current title/background (shown small, under "Founder").
export const founder = {
  name: "Monsserrat Berrum",
  role: "Founder",
  program: "UIC Computer Science Alumna · Software Engineer at JPMorgan Chase & Co.",
  photo: "/images/team/monsserrat-full.jpg" as string | null,
  linkedin: "https://www.linkedin.com/in/monsbe2509/" as string | null,
  quote:
    "I created the Women in STEM Summit alongside an incredible team because, as a first-generation Latina in engineering and technology, I've experienced obstacles many women face in these fields. But what has kept me going, even during moments of doubt, has been the women I've met along the way. Women who shared similar paths, challenges, and dreams. Their stories made me feel seen, supported, and empowered, and reminded me that I was never alone.",
};

export const team: TeamMember[] = [
  {
    name: "Ingrid Villagomez",
    role: "Project Lead",
    photo: "/images/team/ingrid.jpg",
  },
  {
    name: "Sally Roman",
    role: "Finance & Budgeting",
    photo: "/images/team/sally.jpg",
  },
  {
    name: "Jimena Soto",
    role: "Marketing & Outreach",
    photo: "/images/team/jimena.jpg",
  },
  {
    name: "Melany Gonzalez",
    role: "Program & Content",
    photo: "/images/team/melany.jpg",
  },
  {
    name: "Paulina Saqueda Malave",
    role: "Logistics & Operations",
    photo: "/images/team/paulina.jpg",
  },
];
