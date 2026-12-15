import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { event } from "@/content/event";
import { config } from "@/content/config";
import {
  tiers,
  benefitMatrix,
  confirmedSponsors,
  workshopHostingOptions,
  allyFootnote,
  sponsorshipDisclaimer,
} from "@/content/sponsors";

export const metadata: Metadata = {
  title: "Sponsors",
  description: "Sponsorship tiers, benefits, and workshop-hosting options for the summit.",
};

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 h-5 mx-auto text-magenta-deep" fill="none" stroke="currentColor" strokeWidth={2.5}>
      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function SponsorsPage() {
  const anyConfirmed = Object.values(confirmedSponsors).some((list) => list.length > 0);

  return (
    <>
      {/* ============ HEADER ============ */}
      <Section tone="bg">
        <Reveal className="max-w-2xl">
          <p className="font-sans font-bold text-xs tracking-[0.18em] uppercase text-magenta-deep mb-4">
            Sponsors
          </p>
          <h1 className="font-display font-black text-4xl sm:text-5xl text-ink leading-[1.05] mb-6">
            Meet 200+ future engineers, scientists, and leaders
          </h1>
          <p className="text-lg text-ink-muted leading-relaxed">
            Last year, 15+ companies sponsored the summit, hosted workshops, and recruited
            directly from the room. Here&apos;s how to join them in {new Date(event.date.iso).getFullYear()}.
          </p>
        </Reveal>
      </Section>

      {/* ============ TIERS ============ */}
      <Section tone="surface">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tiers.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.06}>
              <Card
                className={
                  tier.name === "Gold"
                    ? "p-6 h-full border-2 border-magenta-deep"
                    : "p-6 h-full"
                }
              >
                <p className="text-xs font-bold uppercase tracking-wide text-magenta-deep mb-2">
                  {tier.name}
                </p>
                <p className="font-display font-black text-3xl text-ink">{tier.price}</p>
              </Card>
            </Reveal>
          ))}
        </div>
        <p className="text-xs text-ink-muted mt-4">{allyFootnote}</p>
      </Section>

      {/* ============ BENEFITS COMPARISON ============ */}
      <Section tone="bg">
        <Reveal>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-ink mb-10">
            What each tier includes
          </h2>
        </Reveal>
        <Reveal>
          <div className="overflow-x-auto rounded-3xl bg-surface shadow-[0_1px_3px_rgba(42,27,94,0.1)]">
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr className="border-b border-ink/10">
                  <th className="text-left font-display font-bold text-ink p-4 sm:p-5">Benefit</th>
                  {tiers.map((tier) => (
                    <th key={tier.name} className="p-4 sm:p-5 text-center">
                      <p className="font-display font-bold text-ink">{tier.name}</p>
                      <p className="text-xs font-bold text-ink-muted">{tier.price}</p>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {benefitMatrix.map((row, i) => (
                  <tr key={row.benefit} className={i % 2 === 1 ? "bg-surface-warm/40" : undefined}>
                    <td className="p-4 sm:p-5 text-sm font-bold text-ink">{row.benefit}</td>
                    {tiers.map((tier) => (
                      <td key={tier.name} className="p-4 sm:p-5 text-center">
                        {row.tiers.includes(tier.name) ? <CheckIcon /> : null}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Section>

      {/* ============ CONFIRMED SPONSORS ============ */}
      <Section tone="surface">
        {anyConfirmed ? (
          <>
            <Reveal>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-ink mb-10">
                This year&apos;s sponsors
              </h2>
            </Reveal>
            <div className="flex flex-col gap-10">
              {tiers.map((tier) => {
                const list = confirmedSponsors[tier.name];
                if (list.length === 0) return null;
                return (
                  <div key={tier.name}>
                    <p className="text-xs font-bold uppercase tracking-wide text-magenta-deep mb-4">
                      {tier.name}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {list.map((sponsor) => (
                        <span
                          key={sponsor.name}
                          className="inline-block rounded-full bg-surface-warm px-4 py-2 text-sm font-bold text-ink"
                        >
                          {sponsor.name}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <Reveal>
            <Card className="max-w-xl mx-auto p-10 sm:p-14 text-center flex flex-col items-center gap-4">
              <p className="font-display font-black text-3xl text-ink">
                Sponsorship for {new Date(event.date.iso).getFullYear()} is open
              </p>
              <p className="text-ink-muted">
                Be the first to sign on. Every tier is available, and workshop slots fill on a
                first-confirmed basis.
              </p>
              <Button href="/contact" variant="primary">
                Become a sponsor
              </Button>
            </Card>
          </Reveal>
        )}
      </Section>

      {/* ============ WORKSHOP HOSTING OPTIONS ============ */}
      <Section tone="bg">
        <Reveal>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-ink mb-3">
            Workshop hosting options
          </h2>
          <p className="text-ink-muted mb-10 max-w-xl">
            Every tier can host a workshop. Pick from the catalog below, or pitch your own.
            Final assignments are confirmed with our Program Manager.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {workshopHostingOptions.map((option, i) => (
            <Reveal key={option.name} delay={Math.min(i * 0.04, 0.3)}>
              <Card className="p-5 h-full">
                <p className="font-display font-bold text-ink mb-1">{option.name}</p>
                <p className="text-sm text-ink-muted leading-relaxed">{option.description}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ============ DOWNLOAD + CONTACT ============ */}
      <Section tone="surface">
        <Reveal className="flex flex-col items-center text-center gap-5 max-w-xl mx-auto">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-ink">
            Ready to support?
          </h2>
          <p className="text-ink-muted">
            Download the full sponsorship packet, or reach out directly and we&apos;ll follow up
            to set up a conversation.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button href={config.sponsorPacketUrl} external variant="secondary">
              Download the packet (PDF)
            </Button>
            <Button href="/contact" variant="primary">
              Contact us
            </Button>
          </div>
          <p className="text-xs text-ink-muted max-w-md pt-2">{sponsorshipDisclaimer}</p>
        </Reveal>
      </Section>
    </>
  );
}
