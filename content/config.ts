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
  // Paste the real registration form link here (Google Form, Luma, etc.)
  // Every "Register" button and link on the site reads from this one value.
  registerUrl: "https://forms.gle/REPLACE-WITH-REGISTRATION-FORM",

  // Paste the real resume-upload link here (this may be the same form as
  // registration, or a separate one, both are supported).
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
