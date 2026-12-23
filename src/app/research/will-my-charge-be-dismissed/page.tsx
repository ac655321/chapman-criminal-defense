import type { Metadata } from "next";
import Link from "next/link";
import { Scale, CheckCircle2 } from "lucide-react";
import { SITE } from "@/lib/site";
import { DismissalsExplorer } from "@/components/research/DismissalsExplorer";
import { AttorneyAuthorBox } from "@/components/AttorneyAuthorBox";
import { ConsultationForm } from "@/components/ConsultationForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd, buildBreadcrumbSchema, buildFaqSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Will My Charge Be Dismissed in Harris County? (Real Court Data)",
  description:
    "How often criminal charges were dismissed in Harris County, Texas across 31 common offenses (2022–2025), based on 100,236 District Clerk court records. Reviewed by former Chief Prosecutor Aaron Chapman.",
  alternates: { canonical: "/research/will-my-charge-be-dismissed" },
};

const FAQS = [
  {
    question: "Does a dismissed charge automatically disappear from my background check?",
    answer:
      "No. Even after a Harris County dismissal or Grand Jury No-Bill, the arrest, fingerprints, and court record remain visible on background checks until you obtain a formal Order of Expunction under Texas Code of Criminal Procedure Chapter 55A.",
  },
  {
    question: "Why are misdemeanor dismissal rates higher than felony dismissal rates?",
    answer:
      "Felony charges undergo higher initial intake screening by prosecutors and presentation to a Grand Jury, and often involve physical injuries, weapons, or multi-agency investigations. Still, substantial shares of felonies—such as 48% of under-1g drug possession cases and 33% of aggravated assault cases filed in 2024—ended in dismissal.",
  },
  {
    question: "What is the difference between an outright dismissal and a dismissal tied to another charge?",
    answer:
      "In this dataset, 'Dismissed' counts only charges dropped with no other charge from the same arrest date ending in a plea, conviction, or remaining open—giving a realistic picture of genuine dismissals rather than plea-bargain consolidations.",
  },
];

export default function WillMyChargeBeDismissedPage() {
  const faqSchema = buildFaqSchema(FAQS);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Court Data & Research", url: `${SITE.url}/research` },
          {
            name: "Harris County Dismissal Rates",
            url: `${SITE.url}/research/will-my-charge-be-dismissed`,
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
            / <span className="text-brass-light">Dismissal Rates</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <span className="inline-block border border-brass/40 bg-obsidian-soft px-3 py-1 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-light">
              Harris County District Clerk Public Dataset · 2022–2025
            </span>
            <h1 className="mt-4 font-editorial text-4xl font-medium leading-tight tracking-tight text-ivory sm:text-5xl">
              Will My Charge Be Dismissed in Harris County?
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              No ethical lawyer can promise a dismissal—but official court
              records show how often dismissals actually happen. Of{" "}
              <strong className="text-ivory">
                100,236 criminal cases filed in Harris County in 2024
              </strong>
              , <strong className="text-brass-light">47% were dismissed</strong>{" "}
              (excluding dismissals tied to another charge), ranging from 12% to
              73% depending on the offense.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-alabaster py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <AttorneyAuthorBox updatedAt="December 16, 2026" />

              <DismissalsExplorer />

              {/* Former Chief Prosecutor Perspective (replaces blank draft box) */}
              <div className="mt-12 border-l-4 border-brass bg-ivory p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-2 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-dark">
                  <Scale className="h-4 w-4" />
                  Former Harris County Chief Prosecutor Analysis
                </div>
                <h2 className="mt-2 font-editorial text-3xl font-medium text-ink">
                  What Actually Makes a Dismissal More—or Less—Likely
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Raw court statistics show the landscape, but they do not show{" "}
                  <em>why</em> one case gets dismissed while an identical charge
                  ends in a conviction. After over a decade inside the Harris
                  County District Attorney&apos;s Office, these are the four
                  factors that move the needle most:
                </p>
                <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-ink-muted">
                  {[
                    [
                      "Constitutional & Evidentiary Defects:",
                      "Illegal traffic stops, defective search warrants, missing forensic lab confirmations, or body-cam footage contradicting the officer's offense report force prosecutors to re-evaluate whether they can prove guilt beyond a reasonable doubt.",
                    ],
                    [
                      "Early Independent Investigation:",
                      "Witness memories fade and surveillance footage overwrites within days. Preserving Ring video, receipts, text threads, and witness statements early—before Grand Jury indictment—frequently produces No-Bills and outright dismissals.",
                    ],
                    [
                      "Witness Availability & Confrontation Rights:",
                      "In assault and family violence cases, prosecutors must prove every element with admissible evidence under Texas hearsay and Confrontation Clause rules—not just an initial police summary.",
                    ],
                    [
                      "Trial Readiness vs. Plea-Mill Posture:",
                      "Prosecutors track which defense attorneys file real motions and pick juries. When the State knows your counsel is prepared to try the case—and knows the DA's internal proof thresholds—leverage shifts dramatically.",
                    ],
                  ].map(([title, body]) => (
                    <li key={title} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-dark" />
                      <span>
                        <strong className="text-ink">{title}</strong> {body}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Clearing Record Note */}
              <div className="mt-10 border border-slate-line bg-ivory p-6 sm:p-7">
                <h2 className="font-editorial text-2xl font-medium text-ink">
                  Does a Dismissal Automatically Clear My Record?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  No. Even after your Harris County case is dismissed, the
                  arrest and docket entry remain visible on background checks
                  until a judge signs an{" "}
                  <Link
                    href="/criminal-defense/expunction-nondisclosure"
                    className="font-medium text-brass-dark underline"
                  >
                    Order of Expunction
                  </Link>
                  . We guide eligible clients from dismissal straight through
                  record destruction.
                </p>
              </div>

              <div className="mt-12">
                <h2 className="font-editorial text-3xl font-medium text-ink">
                  Frequently Asked Questions
                </h2>
                <div className="mt-4">
                  <FaqAccordion items={FAQS} />
                </div>
              </div>

              <p className="mt-10 border-t border-slate-line pt-6 text-xs leading-relaxed text-ink-muted">
                <strong>Methodology &amp; Disclaimer:</strong> Source: Harris
                County District Clerk public datasets as of December 12, 2026.
                Each case number is counted once under the original complaint
                offense. Counts from 1 to 9 are suppressed. Cases later expunged
                or sealed may be omitted, particularly in older years. This page
                is general information, not legal advice; past statistical
                patterns do not predict the outcome of any individual case.
              </p>
            </div>

            <aside className="lg:sticky lg:top-24 lg:col-span-4">
              <ConsultationForm
                variant="light"
                compact
                heading="Evaluate Your Dismissal Odds"
                subheading="Get an honest, charge-specific assessment from former Harris County Chief Prosecutor Aaron Chapman."
              />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
