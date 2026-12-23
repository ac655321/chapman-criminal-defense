import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { SITE } from "@/lib/site";
import { DistrictCourtsExplorer } from "@/components/research/DistrictCourtsExplorer";
import { AttorneyAuthorBox } from "@/components/AttorneyAuthorBox";
import { ConsultationForm } from "@/components/ConsultationForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd, buildBreadcrumbSchema, buildFaqSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "Harris County Criminal District Courts (174th–497th): Case Data, Bonds & Deferred Rates",
  description:
    "Assigned to a Harris County Felony District Court? Explore verified District Clerk statistics across all 29 criminal district courts (174th–497th): dismissals, grand jury no-bills, median felony bonds, jury verdicts, and deferred adjudication completion rates.",
  alternates: { canonical: "/research/harris-county-district-courts" },
};

const FAQS = [
  {
    question: "How are felony cases assigned to a Harris County District Court?",
    answer:
      "When a felony charge is filed in Harris County, the District Clerk assigns it randomly across the 29 active Criminal District Courts (174th through 497th), unless you already have a prior pending felony or open probation in a specific court—in which case the new charge is typically routed to that same court.",
  },
  {
    question:
      "Why do deferred adjudication completion and revocation rates vary across Harris County District Courts?",
    answer:
      "Multiple factors drive court-to-court differences: judicial transitions across 2020–2026 election cycles, whether a court grants deferred adjudication to higher-risk defendants (which raises revocation rates even though the court gave more second chances), and whether a court uses Unsatisfactory Terminations instead of adjudicating guilt when a probation nears expiration.",
  },
  {
    question: "Where are the Harris County Criminal District Courts located?",
    answer:
      "All 29 Harris County Felony Criminal District Courts are located inside the Harris County Criminal Justice Center at 1201 Franklin St., Houston, TX 77002. Plan to arrive 30–45 minutes early for downtown parking, courthouse security screening, and elevator wait times.",
  },
  {
    question: "Can I ask to move my felony case to a different Harris County District Court?",
    answer:
      "Generally no. Defendants cannot 'judge shop' or choose their court. Cases only transfer between courts for narrow administrative reasons—such as consolidating related indictments, judicial recusal, specialty court admission, or countywide docket equalization into newly created courts.",
  },
  {
    question: "Does my assigned court number determine whether my felony gets dismissed?",
    answer:
      "No. Across all 29 Harris County Felony District Courts, 2025–2026 dismissal and no-bill shares cluster fairly tightly between roughly 49% and 59%. Evidence quality, witness cooperation, constitutional search/seizure issues, grand jury defense packets, and trial readiness matter far more than which courtroom number appears on your paperwork.",
  },
];

export default function HarrisCountyDistrictCourtsPage() {
  const faqSchema = buildFaqSchema(FAQS);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Court Data & Research", url: `${SITE.url}/research` },
          {
            name: "Harris County Criminal District Courts (174th–497th)",
            url: `${SITE.url}/research/harris-county-district-courts`,
          },
        ])}
      />
      {faqSchema && <JsonLd data={faqSchema} />}

      {/* Dark Editorial Hero */}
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
            /{" "}
            <span className="text-brass-light">
              Felony District Courts (174th–497th)
            </span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <span className="inline-block border border-brass/40 bg-obsidian-soft px-3 py-1 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-light">
              29 Active Felony Courts · 88,145 Filings Analyzed
            </span>
            <h1 className="mt-4 font-editorial text-4xl font-medium leading-tight tracking-tight text-ivory sm:text-5xl">
              Harris County Criminal District Courts: Case Data, Bonds &amp;
              Deferred Outcomes (174th–497th)
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Just saw a court number like the{" "}
              <strong className="text-ivory">183rd</strong>,{" "}
              <strong className="text-ivory">232nd</strong>, or{" "}
              <strong className="text-ivory">482nd District Court</strong> on
              your bond paperwork or indictment? Look up your exact felony
              courtroom below using official Harris County District Clerk
              records—comparing dismissal shares, grand jury no-bills, typical
              bond tiers, jury verdicts, and mature deferred adjudication
              completion rates against the countywide baseline.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Sidebar */}
      <section className="bg-alabaster py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-12">
              <AttorneyAuthorBox updatedAt="December 17, 2026" />

              <DistrictCourtsExplorer />

              {/* Practical Guide to 1201 Franklin */}
              <div className="border border-slate-line bg-ivory p-6 sm:p-8">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-brass-dark" />
                  <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
                    Practical Courthouse Guide · 1201 Franklin St
                  </span>
                </div>
                <h2 className="mt-2 font-editorial text-2xl font-medium text-ink sm:text-3xl">
                  What to Expect Inside a Harris County Felony District Court
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Having spent more than a decade trying felony cases and
                  serving as a Chief Prosecutor inside these exact courtrooms at
                  1201 Franklin, I tell clients that understanding courtroom
                  mechanics matters far more than rumors about a court number:
                </p>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink-muted">
                  {[
                    "Morning Docket Call Runs Early: Felony dockets typically open at 8:30 AM or 9:00 AM. Arriving late—even because of security lines or elevators at 1201 Franklin—can trigger a bond forfeiture warrant.",
                    "Early Settings Are for Evidence, Not Pleas: Your first several court settings are typically 'non-trial' reset dates while your defense lawyer demands body-cam video, lab reports, witness statements, and prepares any pre-indictment grand jury defense packet.",
                    "Your Bond Conditions Follow You Every Setting: Courts routinely monitor pretrial supervision check-ins, ignition interlock compliance, drug testing, and no-contact orders. A clean compliance record gives your lawyer real leverage for dismissal or bond modification.",
                    "Trial Readiness Moves Offers: Prosecutors across all 29 courts know which defense lawyers prepare suppression motions and try felony cases—and which ones push quick pleas.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-dark" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Cross-Links to Deeper Tools */}
              <div className="grid gap-4 sm:grid-cols-2">
                <Link
                  href="/research/deferred-adjudication-harris-county"
                  className="group border border-slate-line bg-ivory p-5 transition hover:border-brass"
                >
                  <span className="font-meta text-[10px] uppercase tracking-[0.16em] text-brass-dark">
                    Related Lifecycle Study
                  </span>
                  <h3 className="mt-1 font-editorial text-xl font-medium text-ink group-hover:text-brass-dark">
                    Deferred Adjudication: Completion vs. Revocation by Charge
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 font-meta text-[11px] uppercase tracking-[0.14em] text-brass-dark">
                    Explore 14 Charges <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>

                <Link
                  href="/research/harris-county-bail-bond-amounts"
                  className="group border border-slate-line bg-ivory p-5 transition hover:border-brass"
                >
                  <span className="font-meta text-[10px] uppercase tracking-[0.16em] text-brass-dark">
                    Related Bond Tool
                  </span>
                  <h3 className="mt-1 font-editorial text-xl font-medium text-ink group-hover:text-brass-dark">
                    Harris County Bail &amp; Bond Amounts by Felony Charge
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 font-meta text-[11px] uppercase tracking-[0.14em] text-brass-dark">
                    Check Bond Tiers <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </div>

              {/* FAQs */}
              <div>
                <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
                  Frequently Asked Questions
                </span>
                <h2 className="mt-2 font-editorial text-2xl font-medium text-ink sm:text-3xl">
                  Harris County Felony District Court FAQs
                </h2>
                <div className="mt-6">
                  <FaqAccordion items={FAQS} />
                </div>
              </div>
            </div>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <ConsultationForm
                variant="light"
                compact
                heading="Assigned to a Harris County Felony Court?"
                subheading="Tell me your court number and charge. Get a confidential review of your next setting at 1201 Franklin, bond timeline, and flat-fee defense plan."
              />

              <div className="border border-slate-line bg-ivory p-5 text-xs leading-relaxed text-ink-muted">
                <p className="font-semibold text-ink">
                  General Information Notice
                </p>
                <p className="mt-1.5">
                  The court statistics on this page are compiled from public
                  Harris County District Clerk data for general educational
                  purposes and do not constitute legal advice. Past court-wide
                  results do not guarantee a similar outcome in any individual
                  case.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
