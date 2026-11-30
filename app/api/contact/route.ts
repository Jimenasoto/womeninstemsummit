import { NextResponse } from "next/server";
import { Resend } from "resend";
import { event } from "@/content/event";

// ============================================================================
// Contact / email-capture endpoint. Sends an email to the public inbox
// (content/event.ts -> contact.email) via Resend every time someone submits
// the Contact page form or the Home page email-capture block.
//
// SETUP (one-time, do this before launch):
//   1. Sign up at https://resend.com (free tier is plenty for this).
//   2. Create an API key in the Resend dashboard.
//   3. Add it to a `.env.local` file in the project root (never commit this
//      file): RESEND_API_KEY=re_your_key_here
//   4. On Vercel, add the same RESEND_API_KEY in Project Settings ->
//      Environment Variables, then redeploy.
//
// IMPORTANT Resend detail: until you verify a sending domain in the Resend
// dashboard, Resend only lets you send FROM their shared test address
// (onboarding@resend.dev) TO the email address on your own Resend account.
// So right after setup, test by submitting the form with the email address
// you signed up to Resend with. Once you verify a domain (e.g. the one
// behind womeninstemsummit@gmail.com's website, if you get one), you can
// send from your own address to anyone, update RESEND_FROM below to match.
//
// This route's URL (content/config.ts -> formEndpoint) is what both the
// Home page email-capture block and the Contact page form submit to, so you
// only need to change it in one of those two places, not both.
// ============================================================================

// Swap this once a domain is verified in Resend (see note above).
const FROM_ADDRESS = "Illuminating the Future <onboarding@resend.dev>";

type ContactPayload = {
  name?: string;
  email: string;
  role?: string;
  message?: string;
  source?: string;
};

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!body.email || !body.email.includes("@")) {
    return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
  }

  if (!process.env.RESEND_API_KEY) {
    // No API key set yet (e.g. local dev before setup): log instead of
    // failing outright, so the form still demos end to end. The Resend
    // client is only constructed below, once we know a key exists, since
    // its constructor throws immediately on a missing key.
    console.log("New contact/email-capture submission (RESEND_API_KEY not set):", body);
    return NextResponse.json({ ok: true });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const isFullContactForm = body.source === "contact-page";

  try {
    await resend.emails.send({
      from: FROM_ADDRESS,
      to: event.contact.email,
      replyTo: body.email,
      subject: isFullContactForm
        ? `New contact form message from ${body.name ?? body.email}`
        : `New email signup: ${body.email}`,
      text: isFullContactForm
        ? [
            `Name: ${body.name ?? "(not provided)"}`,
            `Email: ${body.email}`,
            `I am a: ${body.role ?? "(not provided)"}`,
            "",
            "Message:",
            body.message ?? "(no message)",
          ].join("\n")
        : `${body.email} signed up to be kept posted (from the Home page email-capture block).`,
    });
  } catch (err) {
    console.error("Resend send failed:", err);
    return NextResponse.json({ error: "Failed to send email." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
