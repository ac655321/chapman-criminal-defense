import type { Metadata } from "next";
import Link from "next/link";
import { Scale, CheckCircle2, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { OcaTrialsExplorer } from "@/components/research/OcaTrialsExplorer";
import { AttorneyAuthorBox } from "@/components/AttorneyAuthorBox";
import { ConsultationForm } from "@/components/ConsultationForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd, buildBreadcrumbSchema, buildFaqSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Harris County Jury Trial Acquittal Rates & Sentencing Data (2022–2025)",
  description:
    "Official Texas Office of Court Administration (OCA) data for Harris County (2022–2025): 56.6% misdemeanor jury acquittal rate, 22.7% felony jury acquittal rate, 43.8% felony bench acquittal rate, and felony sentencing trends.",
  alternates: { canonical: "/research/harris-county-jury-trials" },
};

const FAQS = [
  {
    question: "How often do defendants win misdemeanor jury trials in Harris County?",
    answer:
      "According to official Texas Office of Court Administration (OCA) annual activity reports from 2022 through 2025, Harris County misdemeanor juries returned 249 Not Guilty verdicts versus 191 Guilty verdicts—a 56.6% acquittal rate across 440 jury trials.",
  },
  {
    question: "What is the felony jury trial acquittal rate in Harris County District Courts?",
    answer:
      "From 2022 through 2025, Harris County felony juries returned 277 Not Guilty verdicts versus 941 Guilty verdicts (a 22.7% jury acquittal rate). In felony bench trials decided by a judge, defendants won 85 acquittals versus 109 convictions (43.8%).",
  },
  {
    question: "Why did Harris County felony 'Local Jail' sentences rise while Prison sentences dropped?",
    answer:
      "Under Texas Penal Code § 12.44(a), a judge can punish a State Jail Felony with Class A misdemeanor county jail time instead of State Jail or TDCJ prison. Official OCA data shows Harris County felony prison sentences dropped 29% from 2022 to 2025 while Local Jail dispositions climbed to 10,800.",
  },
];

export default function HarrisCountyJuryTrialsPage() {
  const faqSchema = buildFaqSchema(FAQS);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Court Data & Research", url: `${SITE.url}/research` },
          {
            name: "Harris County Jury Trial Data",
            url: `${SITE.url}/research/harris-county-jury-trials`,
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
            / <span className="text-brass-light">Jury Trials &amp; Sentencing</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <span className="inline-block border border-brass/40 bg-obsidian-soft px-3 py-1 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-light">
              Texas Office of Court Administration (OCA) · 2022–2025
            </span>
            <h1 className="mt-4 font-editorial text-4xl font-medium leading-tight tracking-tight text-ivory sm:text-5xl">
              Harris County Jury Trial Acquittal Rates &amp; Felony Sentencing Data
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Most defendants assume going to trial in Houston is hopeless.
              Official Texas OCA court reports tell a very different story: from
              2022 through 2025,{" "}
              <strong className="text-brass-light">
                56.6% of Harris County misdemeanor jury trials
              </strong>{" "}
              and{" "}
              <strong className="text-ivory">
                nearly 1 in 4 felony jury trials (22.7%)
              </strong>{" "}
              ended in a Not Guilty verdict.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-alabaster py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-12">
              <AttorneyAuthorBox updatedAt="December 16, 2026" />

              <OcaTrialsExplorer />

              <div className="border-l-4 border-brass bg-ivory p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-2 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-dark">
                  <Scale className="h-4 w-4" />
                  Why Trial Credibility Matters—Even If Your Case Never Sees a Jury
                </div>
                <h2 className="mt-2 font-editorial text-3xl font-medium text-ink">
                  Prosecutors Price Plea Offers Around Trial Risk
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Out of more than 97,000 cases disposed in Harris County in
                  2025, fewer than 1% reached a jury verdict—yet those jury
                  verdicts set the leverage for every single negotiation in
                  1201 Franklin Street:
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
                  {[
                    "Harris County juries hold the State strictly to 'beyond a reasonable doubt'—especially in misdemeanor DWI, assault, and contested credibility cases.",
                    "When the District Attorney's Office sees a defense lawyer with over a decade of felony trial experience who actually tries cases, dismissable files get dismissed earlier rather than pushed to trial.",
                    "Meanwhile, the 56% surge in felony probation revocations (2,233 in 2022 to 3,486 in 2025) underscores why accepting a bad probation deal can backfire far worse than fighting for dismissal upfront.",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-dark" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-5 border-t border-slate-line pt-4">
                  <Link
                    href="/research/will-my-charge-be-dismissed"
                    className="inline-flex items-center gap-1.5 font-meta text-xs uppercase tracking-[0.14em] text-brass-dark hover:underline"
                  >
                    Dismissal Rates by Charge <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/research/houston-criminal-appeals-2026"
                    className="inline-flex items-center gap-1.5 font-meta text-xs uppercase tracking-[0.14em] text-brass-dark hover:underline"
                  >
                    2026 Houston Appeal Wins <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div>
                <h2 className="font-editorial text-3xl font-medium text-ink">
                  Frequently Asked Questions
                </h2>
                <div className="mt-4">
                  <FaqAccordion items={FAQS} />
                </div>
              </div>

              <p className="border-t border-slate-line pt-6 text-xs leading-relaxed text-ink-muted">
                <strong>Source:</strong> Texas Office of Court Administration
                (OCA) official District Court and Statutory County Court
                Activity Reports for Harris County (Calendar Years 2022–2025,
                100% reporting rate). Cases that proceed to jury trial are a
                self-selected subset and do not predict the outcome of any
                individual trial.
              </p>
            </div>

            <aside className="lg:sticky lg:top-24 lg:col-span-4">
              <ConsultationForm
                variant="light"
                compact
                heading="Need Trial-Ready Defense Counsel?"
                subheading="Speak directly with former Harris County Chief Prosecutor Aaron Chapman — 24/7 confidential review."
              />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
