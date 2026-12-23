import type { Metadata } from "next";
import Link from "next/link";
import { Scale, CheckCircle2, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { DwiTimingExplorer } from "@/components/research/DwiTimingExplorer";
import { AttorneyAuthorBox } from "@/components/AttorneyAuthorBox";
import { ConsultationForm } from "@/components/ConsultationForm";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "How Long Does a DWI Take in Harris County, TX? (7.6-Month Median)",
  description:
    "Half of Harris County DWI cases filed in 2024 reached an outcome within 7.6 months, based on 11,105 District Clerk court records. Compare timing by charge type, outcome, and year.",
  alternates: { canonical: "/research/how-long-does-a-dwi-take" },
};

const BY_CHARGE = [
  ["First offense", "8.9 months", "5.1 to 17.0 months", "6,335"],
  ["First, alcohol 0.15 or higher", "8.6 months", "5.1 to 16.8 months", "2,192"],
  ["Second DWI", "5.6 months", "3.6 to 7.9 months", "1,371"],
  ["Third or more (Felony)", "6.2 months", "3.8 to 9.1 months", "925"],
  ["With a child passenger", "5.5 months", "3.4 to 8.6 months", "282"],
];

const BY_OUTCOME = [
  ["Guilty plea or conviction", "6.0 months", "4.1 to 8.6 months", "5,546"],
  ["Dismissed after pretrial intervention (estimate)", "18.3 months", "16.6 to 20.0 months", "2,053"],
  ["Other dismissals", "7.6 months", "3.8 to 12.7 months", "2,915"],
  ["Pleaded to a lesser offense", "5.9 months", "3.8 to 8.8 months", "354"],
  ["Deferred adjudication", "7.7 months", "5.9 to 10.9 months", "158"],
];

const BY_YEAR = [
  ["Filed in 2022", "11.5 months", "7.1 to 16.9 months", "10,809"],
  ["Filed in 2023", "8.9 months", "5.4 to 14.5 months", "10,578"],
  ["Filed in 2024", "7.6 months", "4.7 to 15.0 months", "11,105"],
];

export default function HowLongDoesADwiTakePage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Court Data & Research", url: `${SITE.url}/research` },
          {
            name: "How Long Does a DWI Take?",
            url: `${SITE.url}/research/how-long-does-a-dwi-take`,
          },
        ])}
      />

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
            / <span className="text-brass-light">DWI Timeline Data</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <span className="inline-block border border-brass/40 bg-obsidian-soft px-3 py-1 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-light">
              11,105 Harris County DWI Cases · District Clerk Records
            </span>
            <h1 className="mt-4 font-editorial text-4xl font-medium leading-tight tracking-tight text-ivory sm:text-5xl">
              How Long Does a DWI Take in Harris County, Texas?
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              For DWI cases filed in 2024,{" "}
              <strong className="text-brass-light">
                half reached an outcome within 7.6 months
              </strong>
              , and the middle half took between{" "}
              <strong className="text-ivory">4.7 and 15 months</strong>—down
              significantly from an 11.5-month median in 2022.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-alabaster py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-12">
              <AttorneyAuthorBox updatedAt="December 16, 2026" />

              <DwiTimingExplorer />

              {/* Tables: By Charge, Outcome, and Year */}
              <div className="space-y-8">
                <div className="border border-slate-line bg-ivory p-6 sm:p-8">
                  <h2 className="font-editorial text-2xl font-medium text-ink sm:text-3xl">
                    Does the Type of DWI Charge Change the Timing?
                  </h2>
                  <div className="mt-5 overflow-x-auto border border-slate-line">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-line bg-obsidian font-meta text-[11px] uppercase tracking-[0.12em] text-ivory">
                          <th className="px-4 py-3">Charge (Filed 2024)</th>
                          <th className="px-4 py-3 text-right">Median</th>
                          <th className="px-4 py-3 text-right">Middle Half</th>
                          <th className="px-4 py-3 text-right">Cases</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-line">
                        {BY_CHARGE.map((r) => (
                          <tr key={r[0]} className="hover:bg-alabaster">
                            <td className="px-4 py-3 font-medium text-ink">{r[0]}</td>
                            <td className="px-4 py-3 text-right font-meta font-semibold text-brass-dark">
                              {r[1]}
                            </td>
                            <td className="px-4 py-3 text-right font-meta text-ink-muted">
                              {r[2]}
                            </td>
                            <td className="px-4 py-3 text-right font-meta text-ink-muted">
                              {r[3]}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="border border-slate-line bg-ivory p-6 sm:p-8">
                  <h2 className="font-editorial text-2xl font-medium text-ink sm:text-3xl">
                    Does the Outcome Change the Timing?
                  </h2>
                  <div className="mt-5 overflow-x-auto border border-slate-line">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-line bg-obsidian font-meta text-[11px] uppercase tracking-[0.12em] text-ivory">
                          <th className="px-4 py-3">Outcome (Filed 2024)</th>
                          <th className="px-4 py-3 text-right">Median</th>
                          <th className="px-4 py-3 text-right">Middle Half</th>
                          <th className="px-4 py-3 text-right">Cases</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-line">
                        {BY_OUTCOME.map((r) => (
                          <tr key={r[0]} className="hover:bg-alabaster">
                            <td className="px-4 py-3 font-medium text-ink">{r[0]}</td>
                            <td className="px-4 py-3 text-right font-meta font-semibold text-brass-dark">
                              {r[1]}
                            </td>
                            <td className="px-4 py-3 text-right font-meta text-ink-muted">
                              {r[2]}
                            </td>
                            <td className="px-4 py-3 text-right font-meta text-ink-muted">
                              {r[3]}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-ink-muted">
                    Pretrial intervention (PTI) typically begins after initial
                    discovery, then keeps the docket open for roughly 12 months
                    while program terms are completed before dismissal—which is
                    why PTI dismissals take a median 18.3 months.
                  </p>
                </div>

                <div className="border border-slate-line bg-ivory p-6 sm:p-8">
                  <h2 className="font-editorial text-2xl font-medium text-ink sm:text-3xl">
                    Are Harris County DWI Cases Moving Faster Than Before?
                  </h2>
                  <div className="mt-5 overflow-x-auto border border-slate-line">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-line bg-obsidian font-meta text-[11px] uppercase tracking-[0.12em] text-ivory">
                          <th className="px-4 py-3">Year Filed</th>
                          <th className="px-4 py-3 text-right">Median</th>
                          <th className="px-4 py-3 text-right">Middle Half</th>
                          <th className="px-4 py-3 text-right">Cases</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-line">
                        {BY_YEAR.map((r) => (
                          <tr key={r[0]} className="hover:bg-alabaster">
                            <td className="px-4 py-3 font-medium text-ink">{r[0]}</td>
                            <td className="px-4 py-3 text-right font-meta font-semibold text-brass-dark">
                              {r[1]}
                            </td>
                            <td className="px-4 py-3 text-right font-meta text-ink-muted">
                              {r[2]}
                            </td>
                            <td className="px-4 py-3 text-right font-meta text-ink-muted">
                              {r[3]}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Attorney Explanation (replaces blank draft TODO box) */}
              <div className="border-l-4 border-brass bg-ivory p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-2 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-dark">
                  <Scale className="h-4 w-4" />
                  Attorney Insight — Behind the Numbers
                </div>
                <h2 className="mt-2 font-editorial text-3xl font-medium text-ink">
                  What Makes a Harris County DWI Case Take Longer?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  A faster DWI resolution is not automatically a better one—the
                  data above shows guilty pleas finish fastest (6.0 months),
                  while outright dismissals (7.6 months) and PTI dismissals
                  (18.3 months) often require patience. Common drivers of
                  duration include:
                </p>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink-muted">
                  {[
                    [
                      "Forensic Blood Toxicology Backlogs:",
                      "Blood-draw DWI cases routinely wait several months for the Houston Forensic Science Center (HFSC) or DPS lab to complete gas chromatography analysis and turn over raw calibration records.",
                    ],
                    [
                      "Full Video & Discovery Audits:",
                      "Obtaining every squad-car dashcam, backup-officer bodycam, breath-room video, and Intoxilyzer maintenance log takes multiple court resets—but that exact audit is where dismissals are found.",
                    ],
                    [
                      "Contested Suppression Motions & Trial Settings:",
                      "Litigating a Fourth Amendment Motion to Suppress an unlawful traffic stop or setting a case for a Harris County jury trial adds months, yet also creates the strongest leverage for dismissal.",
                    ],
                    [
                      "Pretrial Intervention & Clean-Record Programs:",
                      "Completing a 12-month DWI diversion contract extends the calendar, but trades short-term waiting for a permanent dismissal and expunction path.",
                    ],
                  ].map(([title, desc]) => (
                    <li key={title} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-dark" />
                      <span>
                        <strong className="text-ink">{title}</strong> {desc}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-slate-line pt-4">
                  <Link
                    href="/research/harris-county-dwi-outcomes"
                    className="inline-flex items-center gap-2 font-meta text-xs uppercase tracking-[0.14em] text-brass-dark hover:underline"
                  >
                    See Complete Harris County DWI Outcomes &amp; Jury Verdicts
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <p className="border-t border-slate-line pt-6 text-xs leading-relaxed text-ink-muted">
                Source: Harris County District Clerk public datasets produced
                December 12, 2026. Time is measured from filing date to recorded
                outcome date. General legal information only; past timelines do
                not predict how long any individual case will take.
              </p>
            </div>

            <aside className="lg:sticky lg:top-24 lg:col-span-4">
              <ConsultationForm
                variant="light"
                compact
                defaultCharge="DWI / Alcohol Offense"
                heading="Plan Your DWI Defense Timeline"
                subheading="Speak directly with Attorney Aaron Chapman about your court date, bond terms, and 15-day ALR window."
              />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
