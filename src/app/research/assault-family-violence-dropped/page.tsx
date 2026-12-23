import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, Shield, Scale, CheckCircle2 } from "lucide-react";
import { SITE } from "@/lib/site";
import { AttorneyAuthorBox } from "@/components/AttorneyAuthorBox";
import { ConsultationForm } from "@/components/ConsultationForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd, buildBreadcrumbSchema, buildFaqSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Can Assault Family Violence Charges Be Dropped in Texas? (73% Data)",
  description:
    "The complaining witness cannot drop an assault family violence charge in Texas—the prosecutor decides. See real Harris County dismissal data (73% of 6,173 misdemeanor cases), month-by-month survival rates, and 2025 MOEP rules.",
  alternates: { canonical: "/research/assault-family-violence-dropped" },
};

const SURVIVAL_ROWS = [
  { label: "Filing day", cases: "6,173 cases", dis: 73, def: 5, con: 11, other: 4, open: 7 },
  { label: "Open 3 months", cases: "4,932 cases", dis: 73, def: 6, con: 9, other: 4, open: 8 },
  { label: "Open 6 months", cases: "3,155 cases", dis: 67, def: 7, con: 9, other: 4, open: 13 },
  { label: "Open 9 months", cases: "1,768 cases", dis: 58, def: 8, con: 9, other: 1, open: 24 },
  { label: "Open 12 months", cases: "1,208 cases", dis: 47, def: 9, con: 8, other: 1, open: 35 },
];

const FAQS = [
  {
    question: "If my spouse signs an Affidavit of Non-Prosecution, will the DA dismiss the case?",
    answer:
      "Not automatically. Under Texas Code of Criminal Procedure Art. 32.02, only the prosecutor—with the judge's approval—can dismiss a criminal charge. An Affidavit of Non-Prosecution can support a broader defense strategy, but prosecutors routinely push forward using 911 audio, body-cam footage, and photographs unless defense counsel exposes weaknesses in the State's proof.",
  },
  {
    question: "Can my spouse refuse to testify against me in Texas?",
    answer:
      "No. Under Texas Rule of Evidence 504(b)(4), spousal privilege does NOT apply when the charged crime is against the spouse, a household member, or a minor child. The State can issue a subpoena compelling attendance.",
  },
  {
    question: "How long do Emergency Protective Orders (MOEPs) last after the 2025 Texas law change?",
    answer:
      "Under S.B. 2196 (effective Sept. 1, 2025, amending CCP Art. 17.292), standard MOEPs now last 61 to 91 days (previously 31 to 61), and MOEPs involving a deadly weapon last 91 to 121 days (previously 61 to 91). An attorney can petition the court to modify unworkable terms.",
  },
];

export default function AfvChargesDroppedPage() {
  const faqSchema = buildFaqSchema(FAQS);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Court Data & Research", url: `${SITE.url}/research` },
          {
            name: "Can AFV Charges Be Dropped?",
            url: `${SITE.url}/research/assault-family-violence-dropped`,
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
            / <span className="text-brass-light">Assault Family Violence</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <span className="inline-block border border-brass/40 bg-obsidian-soft px-3 py-1 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-light">
              Harris County District Clerk Data · Tex. Code Crim. Proc. Art. 32.02
            </span>
            <h1 className="mt-4 font-editorial text-4xl font-medium leading-tight tracking-tight text-ivory sm:text-5xl">
              Can Assault Family Violence Charges Be Dropped in Texas?
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              <strong className="text-ivory">
                Yes, they can be dismissed—but the complaining witness does not
                get to decide.
              </strong>{" "}
              Once police file charges, the case belongs to the State of Texas.
              Under Article 32.02, only the prosecutor can move to dismiss, with
              the judge&apos;s approval.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-alabaster py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-12">
              <AttorneyAuthorBox updatedAt="December 16, 2026" />

              {/* Hero 73% Stat Feature */}
              <div className="border border-slate-line bg-ivory p-6 sm:p-8">
                <span className="font-meta text-[11px] uppercase tracking-[0.18em] text-brass-dark">
                  Harris County District Clerk Records (Filed 2024)
                </span>
                <div className="mt-4 grid items-center gap-6 sm:grid-cols-12">
                  <div className="sm:col-span-4">
                    <div className="font-editorial text-7xl font-semibold tracking-tight text-obsidian">
                      73%
                    </div>
                    <div className="mt-1 font-meta text-[11px] uppercase tracking-[0.14em] text-brass-dark">
                      Misdemeanor AFV Dismissed
                    </div>
                  </div>
                  <div className="sm:col-span-8">
                    <p className="text-base leading-relaxed text-ink">
                      of <strong>6,173 misdemeanor Assault — Family Member</strong>{" "}
                      cases filed in Harris County in 2024 had been dismissed as
                      of December 12, 2026 (including diversion dismissals and
                      excluding dismissals tied to another charge).
                    </p>
                    <div className="mt-4 h-3 w-full bg-parchment">
                      <div className="h-full bg-brass" style={{ width: "73%" }} />
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                      <strong>Felony family violence charges</strong> were
                      dismissed far less often: <strong>38%</strong> for Assault
                      by Impeding Breath/Blood (strangulation) and{" "}
                      <strong>37%</strong> for Family Assault with a prior
                      conviction.
                    </p>
                  </div>
                </div>
              </div>

              {/* Critical 3-Point Warning Box */}
              <div className="border border-obsidian-border bg-obsidian p-6 text-ivory sm:p-8">
                <div className="flex items-center gap-2 font-meta text-xs uppercase tracking-[0.18em] text-brass-light">
                  <AlertTriangle className="h-4 w-4" />
                  Read This Before Contacting the Other Person
                </div>
                <h2 className="mt-2 font-editorial text-3xl font-medium text-ivory">
                  Three Mistakes That Turn a Defensible Case Into a New Felony
                </h2>
                <div className="mt-6 space-y-5">
                  {[
                    [
                      "01",
                      "Never violate a No-Contact Bond Condition or MOEP",
                      "Their invitation or forgiveness does not lift a court order. Violating an MOEP (which lasts 61–91 days, or 91–121 days with a deadly weapon under 2025 S.B. 2196) is a separate crime under Penal Code § 25.07—and a State Jail Felony if a deadly weapon is involved (H.B. 2073).",
                    ],
                    [
                      "02",
                      "Never pressure them to drop charges or skip court",
                      "Asking or offering anything to make a witness change their story or avoid court can be charged as Witness Tampering—at least a 3rd-Degree Felony in a family violence case (Tex. Penal Code § 36.05).",
                    ],
                    [
                      "03",
                      "Never relay messages through friends or family",
                      "Third-party contact violates standard no-contact bond conditions. Route every communication strictly through your criminal defense attorney.",
                    ],
                  ].map(([num, title, desc]) => (
                    <div
                      key={num}
                      className="grid gap-2 border-t border-obsidian-border pt-4 sm:grid-cols-12"
                    >
                      <div className="font-meta text-xs text-brass-light sm:col-span-1">
                        {num}
                      </div>
                      <div className="sm:col-span-11">
                        <h3 className="font-editorial text-xl font-medium text-ivory">
                          {title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-300">
                          {desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Month-by-Month Survival Chart */}
              <div className="border border-slate-line bg-ivory p-6 sm:p-8">
                <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
                  Pending Case Survival Analysis (Filed 2024)
                </span>
                <h2 className="mt-1 font-editorial text-3xl font-medium text-ink">
                  My Case Has Been Open for Months—Can It Still Be Dismissed?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  <strong>Yes.</strong> Even among Harris County misdemeanor AFV
                  cases still open at 6 months, <strong>67%</strong> eventually
                  ended in dismissal; even at 12 months open,{" "}
                  <strong>47%</strong> were dismissed (with 35% still pending).
                </p>

                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-meta text-[11px] text-ink-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 bg-brass" /> Dismissed
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 bg-brass-light/60" /> Deferred
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 bg-obsidian" /> Convicted
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 bg-slate-300" /> Other
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 bg-slate-500" /> Still Open
                  </span>
                </div>

                <div className="mt-6 space-y-4">
                  {SURVIVAL_ROWS.map((row) => (
                    <div
                      key={row.label}
                      className="grid items-center gap-2 sm:grid-cols-12 sm:gap-4"
                    >
                      <div className="sm:col-span-3">
                        <div className="text-sm font-semibold text-ink">
                          {row.label}
                        </div>
                        <div className="font-meta text-[10px] text-ink-muted">
                          {row.cases}
                        </div>
                      </div>
                      <div className="flex h-8 w-full overflow-hidden sm:col-span-9">
                        <div
                          className="flex items-center bg-brass px-2 font-meta text-xs font-semibold text-obsidian"
                          style={{ width: `${row.dis}%` }}
                          title={`Dismissed: ${row.dis}%`}
                        >
                          {row.dis}%
                        </div>
                        <div
                          className="bg-brass-light/60"
                          style={{ width: `${row.def}%` }}
                          title={`Deferred adjudication: ${row.def}%`}
                        />
                        <div
                          className="flex items-center justify-center bg-obsidian px-1 font-meta text-[10px] text-ivory"
                          style={{ width: `${row.con}%` }}
                          title={`Convicted: ${row.con}%`}
                        >
                          {row.con >= 9 ? `${row.con}%` : ""}
                        </div>
                        <div
                          className="bg-slate-300"
                          style={{ width: `${row.other}%` }}
                          title={`Other: ${row.other}%`}
                        />
                        <div
                          className="flex items-center justify-center bg-slate-500 px-1 font-meta text-[10px] text-white"
                          style={{ width: `${row.open}%` }}
                          title={`Still open: ${row.open}%`}
                        >
                          {row.open >= 10 ? `${row.open}%` : ""}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why Outcome Matters + Aaron's Approach */}
              <div className="border-l-4 border-brass bg-ivory p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-2 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-dark">
                  <Scale className="h-4 w-4" />
                  How Former Chief Prosecutor Aaron Chapman Approaches Dismissal
                </div>
                <h2 className="mt-2 font-editorial text-3xl font-medium text-ink">
                  Why Avoiding an Affirmative Finding Changes Your Entire Future
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  In Texas, even <strong>deferred adjudication</strong> on a
                  family violence charge <strong>cannot be sealed</strong> with
                  an Order of Nondisclosure (Tex. Gov&apos;t Code § 411.074),
                  and an Affirmative Finding of Family Violence permanently
                  upgrades any future allegation to a 3rd-degree felony while
                  jeopardizing federal firearm rights (18 U.S.C. § 922(g)(9)).
                </p>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink-muted">
                  {[
                    "Audit 911 audio, body-worn camera footage, and medical photos for self-defense, mutual combat, or Confrontation Clause hearsay defects.",
                    "Submit disciplined Grand Jury defense packets in felony strangulation or prior-conviction cases to seek a No-Bill before indictment.",
                    "Petition promptly to modify restrictive MOEP and bond terms so you can return home safely without risking a § 25.07 violation.",
                    "Push for outright dismissal—then follow through with a full Texas expunction so the arrest comes off your background check.",
                  ].map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-dark" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-slate-line pt-4">
                  <Link
                    href="/criminal-defense/domestic-violence"
                    className="inline-flex items-center gap-2 font-meta text-xs uppercase tracking-[0.14em] text-brass-dark hover:underline"
                  >
                    <Shield className="h-4 w-4" />
                    Read Our Complete Houston Domestic Violence Defense Page →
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
                Source: Harris County District Clerk public datasets as of
                December 12, 2026. General legal information only—not legal
                advice. Past statistical patterns do not predict the outcome of
                any individual case.
              </p>
            </div>

            <aside className="lg:sticky lg:top-24 lg:col-span-4">
              <ConsultationForm
                variant="light"
                compact
                defaultCharge="Domestic Violence / Assault Family Member"
                heading="Discuss Your Family Violence Case"
                subheading="Before accepting any plea or violating an MOEP, speak confidentially with Attorney Aaron Chapman."
              />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
