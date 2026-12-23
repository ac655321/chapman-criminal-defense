import type { Metadata } from "next";
import Link from "next/link";
import { Scale, CheckCircle2, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { GrandJuryExplorer } from "@/components/research/GrandJuryExplorer";
import { AttorneyAuthorBox } from "@/components/AttorneyAuthorBox";
import { ConsultationForm } from "@/components/ConsultationForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd, buildBreadcrumbSchema, buildFaqSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Harris County Grand Jury No-Bill Rates by Felony Charge (2022–2025)",
  description:
    "Real Harris County District Clerk Grand Jury data: 98.2% of felony cases are indicted overall, but No-Bill rates jump to 4.2% for Aggravated Assault, 5.7% for Sexual Assault, and 6.2% for Injury to a Child.",
  alternates: { canonical: "/research/harris-county-grand-jury-no-bills" },
};

const FAQS = [
  {
    question: "How rare is a Grand Jury No-Bill in Harris County?",
    answer:
      "Overall, Harris County Grand Juries indicted 98.2% of felony cases presented in 2024 (672 No-Bills out of 37,472 actions). That is precisely why waiting passively guarantees an indictment—whereas submitting a disciplined Grand Jury Defense Packet in self-defense, contested credibility, or civil-dispute cases gives grand jurors the exculpatory proof the police report left out.",
  },
  {
    question: "Why are Aggravated Assault and Family Strangulation No-Billed more than twice as often as average?",
    answer:
      "Assault, family violence, injury-to-a-child, and sexual assault allegations frequently involve Texas self-defense claims, conflicting witness accounts, or missing physical corroboration—areas where well-documented defense packets directly persuade citizen grand jurors.",
  },
  {
    question: "If a Harris County Grand Jury No-Bills my felony, is it permanently over?",
    answer:
      "A No-Bill dismisses the pending felony immediately and ends bond conditions. While the State legally retains authority to re-present with new evidence before the statute of limitations expires, in practice most No-Billed cases stay closed—and become eligible for full Texas expunction.",
  },
];

export default function HarrisCountyGrandJuryNoBillsPage() {
  const faqSchema = buildFaqSchema(FAQS);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Court Data & Research", url: `${SITE.url}/research` },
          {
            name: "Grand Jury No-Bill Rates",
            url: `${SITE.url}/research/harris-county-grand-jury-no-bills`,
          },
        ])}
      />
      {faqSchema && <JsonLd data={faqSchema} />}

      <section className="bg-obsidian bg-architectural-grid py-14 text-ivory sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="font-meta text-[11px] uppercase tracking-[0.16em] text-slate-400">
            <Link href="/" className="hover:text-brass-light">
              Home
            </Link>{" "}
            /{" "}
            <Link href="/research" className="hover:text-brass-light">
              Court Data
            </Link>{" "}
            / <span className="text-brass-light">Grand Jury No-Bills</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <span className="inline-block border border-brass/40 bg-obsidian-soft px-3 py-1 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-light">
              Harris County District Clerk Records · Tex. CCP Ch. 20A
            </span>
            <h1 className="mt-4 font-editorial text-4xl font-medium leading-tight tracking-tight text-ivory sm:text-5xl">
              Harris County Grand Jury No-Bill Rates by Felony Charge
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Across <strong className="text-ivory">37,472 felony Grand Jury actions in 2024</strong>,
              Harris County Grand Juries returned indictments{" "}
              <strong className="text-ivory">98.2% of the time</strong>—and{" "}
              <strong className="text-brass-light">No-Bills just 1.8%</strong>{" "}
              overall. Yet on specific felonies like Injury to a Child (6.2%),
              Sexual Assault (5.7%), Aggravated Assault (4.2%), and Family
              Strangulation (3.5%), No-Bills happen 2x to 3.5x more often.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-alabaster py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-12">
              <AttorneyAuthorBox updatedAt="December 16, 2026" />

              <GrandJuryExplorer />

              <div className="border-l-4 border-brass bg-ivory p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-2 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-dark">
                  <Scale className="h-4 w-4" />
                  Why a Former Harris County Chief Prosecutor Changes the Grand Jury Odds
                </div>
                <h2 className="mt-2 font-editorial text-3xl font-medium text-ink">
                  Don&apos;t Let the State Present an Unchallenged Police Report
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  The 1.8% overall No-Bill rate reflects a simple truth: the
                  vast majority of felony defendants never submit a Grand Jury
                  Defense Packet, so the 12 citizen grand jurors hear only a
                  3-minute prosecution summary of the arresting officer&apos;s
                  narrative.
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
                  {[
                    "Having presented hundreds of felony cases to Harris County Grand Juries during 10+ years at the DA's Office, Aaron Chapman knows exactly what evidence makes grand jurors stop and vote No-Bill.",
                    "A persuasive packet supplies the missing half of the story: self-defense video, Ring footage, financial contracts proving a civil dispute, medical context, and sworn witness affidavits.",
                    "Even when a Grand Jury indicts, an early packet puts the prosecutor on notice that key legal defects exist—creating immediate leverage for post-indictment dismissal.",
                  ].map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-dark" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-slate-line pt-4">
                  <Link
                    href="/guides/harris-county-grand-jury-defense-packet"
                    className="inline-flex items-center gap-2 font-meta text-xs uppercase tracking-[0.14em] text-brass-dark hover:underline"
                  >
                    Read Our Full Guide: How a Grand Jury Defense Packet Works
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div>
                <h2 className="font-editorial text-3xl font-medium text-ink">
                  Grand Jury Frequently Asked Questions
                </h2>
                <div className="mt-4">
                  <FaqAccordion items={FAQS} />
                </div>
              </div>

              <p className="border-t border-slate-line pt-6 text-xs leading-relaxed text-ink-muted">
                Source: Harris County District Clerk public historical datasets
                (as of December 12, 2026), aggregating recorded `gj_cdp` Grand
                Jury actions (`FID`, `FIN`, `MID`, `RID` vs. `NOB`) by filing
                year and original complaint offense. General legal information
                only; past statistics do not predict any individual outcome.
              </p>
            </div>

            <aside className="lg:sticky lg:top-24 lg:col-span-4">
              <ConsultationForm
                variant="light"
                compact
                heading="Pending Harris County Grand Jury?"
                subheading="Time before indictment is short (often 30–90 days). Speak with former Chief Prosecutor Aaron Chapman today."
              />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
