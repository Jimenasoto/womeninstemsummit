// ============================================================================
// SCHEDULE: the full day, block by block, shown as a visual timeline on
// the Schedule page.
//
// Each `workshop-session` block holds 4 workshop slots. A slot with
// `status: "tba"` renders as a "To Be Announced" placeholder card, flip it
// to "confirmed" and fill in the fields as sponsors lock in their workshops.
// You do NOT need to touch any component code to reveal a workshop,
// editing this file is enough.
// ============================================================================

export type WorkshopSlot = {
  id: string;
  status: "confirmed" | "tba";
  title: string | null; // null while status is "tba"
  hostCompany: string | null; // sponsoring company hosting this workshop
  description: string | null; // shown inside the workshop's modal
};

export type ScheduleBlock = {
  id: string;
  time: string; // display string, e.g. "12:00 PM – 12:50 PM"
  title: string;
  kind: "checkin" | "keynote" | "panel" | "session" | "break" | "fair" | "closing";
  // Only "session" blocks carry workshop slots.
  workshops?: WorkshopSlot[];
};

// Helper so each session starts with 4 clean "to be announced" slots.
// Swap `status` to "confirmed" and fill the fields in as workshops lock in.
function tbaSlot(id: string): WorkshopSlot {
  return { id, status: "tba", title: null, hostCompany: null, description: null };
}

export const schedule: ScheduleBlock[] = [
  {
    id: "checkin",
    time: "9:00 AM – 9:50 AM",
    title: "Check In & Breakfast",
    kind: "checkin",
  },
  {
    id: "keynote",
    time: "10:00 AM – 10:50 AM",
    title: "Opening Remarks + Keynote Speaker",
    kind: "keynote",
  },
  {
    id: "panel",
    time: "11:00 AM – 11:50 AM",
    title: "Latinas in STEM Cafecito",
    kind: "panel",
  },
  {
    id: "session-1",
    time: "12:00 PM – 12:50 PM",
    title: "Session 1",
    kind: "session",
    workshops: [
      tbaSlot("s1-w1"),
      tbaSlot("s1-w2"),
      tbaSlot("s1-w3"),
      tbaSlot("s1-w4"),
    ],
  },
  {
    id: "lunch",
    time: "1:00 PM – 2:10 PM",
    title: "Lunch + Pop-up Booths Tabling",
    kind: "break",
  },
  {
    id: "session-2",
    time: "2:20 PM – 3:10 PM",
    title: "Session 2",
    kind: "session",
    workshops: [
      tbaSlot("s2-w1"),
      tbaSlot("s2-w2"),
      tbaSlot("s2-w3"),
      tbaSlot("s2-w4"),
    ],
  },
  {
    id: "session-3",
    time: "3:20 PM – 4:10 PM",
    title: "Session 3",
    kind: "session",
    workshops: [
      tbaSlot("s3-w1"),
      tbaSlot("s3-w2"),
      tbaSlot("s3-w3"),
      tbaSlot("s3-w4"),
    ],
  },
  {
    id: "career-fair",
    time: "4:20 PM – 5:20 PM",
    title: "Career Fair",
    kind: "fair",
  },
  {
    id: "closing",
    time: "5:30 PM – 7:00 PM",
    title: "Dinner + Closing Remarks / Networking",
    kind: "closing",
  },
];

// A short note shown under the timeline, straight from the sponsorship
// packet's own disclaimer.
export const scheduleNote =
  "Agenda and workshops are subject to adjustment based on sponsor proposals and event needs.";
