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
