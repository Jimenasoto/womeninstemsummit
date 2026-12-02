// ============================================================================
// SITE CONFIG: the handful of values that change often.
//
// This is the ONE file to edit when:
//   - the external registration form link is ready
//   - the resume-upload link is ready
//   - you want to swap where the email-capture / contact forms submit to
//
// Nothing else in the codebase should need to change for these updates.
// ============================================================================

export const config = {
  // The interest form link. The "Fill out the interest form" buttons on the
  // Register page read from this value. (Every "Register Now" button on the
  // site goes to the /register page.)
  interestFormUrl: "https://forms.gle/ywJrJHQMR9unPQwf8",

  // Resume uploads open with registration. Not shown on the site right now;
  // paste the real link here and re-add the button on the Register page then.
  resumeUploadUrl: "https://forms.gle/REPLACE-WITH-RESUME-UPLOAD-FORM",

  // Where the Sponsor packet PDF lives in /public. Drop the real PDF at this
  // exact path (see /public/README.md) and this link updates automatically.
  sponsorPacketUrl: "/sponsorship-packet.pdf",

  // Where the email-capture block (Home page) and the Contact form post to.
  // Defaults to our own API route at /app/api/contact/route.ts, which is
  // already wired up to send real email via Resend (see the README section
  // "Wiring up the real forms" for the one-time API key setup).
  formEndpoint: "/api/contact",
} as const;
