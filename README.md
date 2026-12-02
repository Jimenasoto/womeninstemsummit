# Illuminating the Future: Website

The website for the Women in STEM Summit. This README is written for **you, the person
updating the content**, not just engineers. If something below is confusing, that's a bug,
tell Jimena/Claude and it should get fixed.

## Running it on your computer

You need [Node.js](https://nodejs.org) installed (version 20.9 or newer). Then, in this folder:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The site reloads
automatically as files change.

## The one rule: content lives in `/content`, never in a component

Every piece of real text and data on the site lives in a `.ts` file inside the `/content`
folder. You should basically never need to open anything in `/app` or `/components` to make
a content change. Each file is commented at the top explaining what it controls.

| File | Controls |
|---|---|
| `content/event.ts` | Event name, date, location, mission, stats, past sponsors/campuses |
| `content/config.ts` | Registration link, resume-upload link, sponsorship packet PDF, form endpoint |
| `content/schedule.ts` | The full day's timeline and the 12 workshop slots |
| `content/speakers.ts` | 2027 speaker slots + the "past speakers" section |
| `content/sponsors.ts` | Tiers, benefits table, confirmed sponsors, workshop-hosting catalog |
| `content/team.ts` | The organizing team card grid on About |
| `content/faq.ts` | The FAQ accordion |
| `content/gallery.ts` | Last Year's photos, attendee quotes, workshop highlights |

### How to: swap the interest form or resume-upload link

Open `content/config.ts` and replace `interestFormUrl` and/or `resumeUploadUrl`.
Every "Register Now" button on the site goes to the `/register` page, which currently says
registration opens soon and links to the interest form. When registration opens, update the
copy and buttons in `app/register/page.tsx` (the resume upload button was removed until then).

### How to: reveal a workshop as sponsors confirm

Open `content/schedule.ts`. Find the workshop slot (search for `tbaSlot` calls, or a slot
with `status: "tba"`), and replace it with:

```ts
{
  id: "s1-w1",
  status: "confirmed",
  title: "Your Workshop Title",
  hostCompany: "Company Name",
  description: "What the workshop covers, shown in the modal when someone clicks it.",
}
```

### How to: add or update a speaker

Open `content/speakers.ts`. For a 2027 speaker, find an unannounced slot in the `speakers`
array and set `announced: true`, then fill in `name`, `title`, `company`, `bio`, and `photo`
(see the photo guidance below). The Speakers page switches from the "Coming soon" banner to
individual cards automatically once at least one speaker is announced.

### How to: add a sponsor and its tier

Open `content/sponsors.ts`. Find `confirmedSponsors` and add `{ name: "Company", logo: null }`
to the right tier's array (`Platinum`, `Gold`, `Silver`, or `Bronze`). The Sponsors page
switches from the "open for 2027" banner to showing sponsors by tier automatically.

### How to: swap photos

1. Export the new photo (see `/public/README.md` for exact sizing).
2. Drop the file in the matching folder under `/public/images/` (`team/`, `speakers/`,
   `last-year/`, `sponsors/`).
3. Update the `photo` field for that person/item in the matching content file to the new
   file's path, e.g. `/images/team/new-photo.jpg`.

A `photo: null` always falls back to a clean initials avatar, it never shows a broken image.

### How to: update the sponsorship packet PDF

Replace `/public/sponsorship-packet.pdf` with the new file (same filename), or change
`sponsorPacketUrl` in `content/config.ts` if you rename it. The current PDF was assembled from
the 2027 sponsorship packet, with the Sponsorship Form and Contact Information pages left out
because those show the program manager's personal email instead of the public one.

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import that repository.
3. Vercel auto-detects Next.js, no configuration needed, click Deploy.
4. Once deployed, Vercel gives you a URL like `womeninstemsummit.vercel.app`. If you later add a
   custom domain, also set the `NEXT_PUBLIC_SITE_URL` environment variable in Vercel's project
   settings to that domain (used for SEO/social-share links), then redeploy.

Every push to the connected branch redeploys automatically.

## Wiring up the real forms

The email-capture block (Home) and the Contact form both submit to `/app/api/contact/route.ts`,
which is already wired up to send an email via **Resend** to the public contact address
(`content/event.ts` -> `contact.email`). You just need an API key:

1. Sign up at [resend.com](https://resend.com) (free tier is enough).
2. Create an API key in the Resend dashboard.
3. Copy `.env.example` to a new file named `.env.local` and paste the key in as
   `RESEND_API_KEY=...`. This file is gitignored, it never gets committed.
4. Restart `npm run dev`. Submissions will now actually email you.
5. On Vercel, add the same `RESEND_API_KEY` under Project Settings -> Environment Variables,
   then redeploy, so it works on the live site too.

**One Resend quirk to know about:** until you verify a sending domain in the Resend dashboard,
it only lets you send to the email address on your own Resend account, not anyone else. So test
with the email you signed up to Resend with. Once you verify a domain, update `FROM_ADDRESS` in
`app/api/contact/route.ts` and you can send to anyone, including the real public inbox.

Without an API key set, the route falls back to just logging the submission (so local dev still
works before you've set anything up).

Prefer Formspree instead? Sign up at [formspree.io](https://formspree.io), then point
`content/config.ts`'s `formEndpoint` at your Formspree endpoint URL and remove the Resend code
from the route file.

## Project structure (for reference)

```
app/            One folder per page (route). Page-specific layout and copy live here.
components/     Reusable pieces: Button, Card, Modal, Countdown, etc.
content/        Everything described in the table above. Edit here first.
public/         Images, the sponsorship packet PDF, and other static files.
```

## Checking accessibility and performance

This site was built with accessibility in mind (semantic HTML, keyboard-navigable modals and
accordions, visible focus states, alt text, a skip link, and `prefers-reduced-motion` support).
If you make substantial changes, it's worth re-running a check:

1. Open the site in Chrome.
2. Open DevTools (F12) → Lighthouse tab.
3. Run an audit for "Performance", "Accessibility", "Best Practices", and "SEO".

---

_Below this line is the original create-next-app README, kept for engineers._

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts)
to load Fraunces, Instrument Serif, and Plus Jakarta Sans.
