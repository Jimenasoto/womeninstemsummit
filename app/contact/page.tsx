import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { Card } from "@/components/Card";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { event } from "@/content/event";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Women in STEM Summit team.",
};

export default function ContactPage() {
  return (
    <Section tone="bg">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
        <Reveal className="lg:col-span-2">
          <p className="font-sans font-bold text-xs tracking-[0.18em] uppercase text-magenta-deep mb-4">
            Contact
          </p>
          <h1 className="font-display font-black text-4xl text-ink leading-[1.05] mb-6">
            Say hello
          </h1>
          <p className="text-ink-muted leading-relaxed mb-8">
            Questions about attending, sponsoring, or speaking? Send us a message, or reach out
            directly.
          </p>

          <div className="flex flex-col gap-3">
            <a
              href={`mailto:${event.contact.email}`}
              className="font-bold text-ink hover:text-magenta-deep"
            >
              {event.contact.email}
            </a>
            <div className="flex gap-4">
              <a
                href={event.contact.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-ink hover:text-magenta-deep"
              >
                Instagram
              </a>
              <a
                href={event.contact.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-ink hover:text-magenta-deep"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-3" delay={0.1}>
          <Card className="p-6 sm:p-10">
            <ContactForm />
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
