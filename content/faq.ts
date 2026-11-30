// ============================================================================
// FAQ: shown as an accordion on the FAQ page. Add a question by adding an
// object to the array below; nothing else needs to change.
// ============================================================================

export type FaqItem = {
  question: string;
  answer: string;
};

export const faq: FaqItem[] = [
  {
    question: "Is there a cost to attend?",
    answer: "There's no cost to attend this year. Just register below to save your spot.",
  },
  {
    question: "Who can attend?",
    answer:
      "This summit is geared toward women in STEM, but it's welcome to everyone, students, professionals, and allies who want to be part of the community.",
  },
  {
    question: "Is parking or transit available?",
    answer:
      "The venue is still being finalized. Once it's announced, this page will include parking, transit, and rideshare drop-off details.",
  },
  {
    question: "What should I bring?",
    answer:
      "Bring a notebook and business cards if you have them. Dress is business casual, comfortable enough for a full day of workshops and connecting with others.",
  },
  {
    question: "Can I upload my resume?",
    answer:
      "This summit is about community first, not a recruiting event, but if you'd like feedback or exposure to our sponsoring companies, you're welcome to upload a resume ahead of time. It's completely optional. You'll find the upload link on the Register page.",
  },
  {
    question: "Is the venue accessible?",
    answer:
      "Accessibility is a priority. We'll publish full accessibility details (step-free access, accessible restrooms, etc.) as soon as the venue is confirmed. Reach out to us in the meantime with any specific needs.",
  },
  {
    question: "What about dietary needs?",
    answer:
      "Breakfast, lunch, and dinner are provided. The registration form includes a field for dietary restrictions and allergies so we can accommodate you.",
  },
];
