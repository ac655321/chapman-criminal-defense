import type { Metadata } from "next";
import Link from "next/link";
import { Scale, CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { DeferredAdjudicationExplorer } from "@/components/research/DeferredAdjudicationExplorer";
import { AttorneyAuthorBox } from "@/components/AttorneyAuthorBox";
import { ConsultationForm } from "@/components/ConsultationForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd, buildBreadcrumbSchema, buildFaqSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Deferred Adjudication in Harris County: Pros, Cons & Real Completion Rates",
  description:
    "Should you take deferred adjudication in Houston? Real Harris County District Clerk lifecycle data shows ~81% of misdemeanor deferred placements complete cleanly—while roughly 35% of resolved felony placements are revoked into final convictions.",
  alternates: { canonical: "/research/deferred-adjudication-harris-county" },
};

const FAQS = [
  {
    question: "How likely am I to finish deferred adjudication without getting revoked in Harris County?",
    answer:
      "In Harris County's mature 2020–2021 cohorts, about 81% of misdemeanor deferred adjudication clients completed successfully (12%–14% revoked). For felonies, completion is significantly harder: among resolved 2020 felony cases, 54.4% completed successfully while 34.5% were revoked/adjudicated into a felony conviction and 11.1% ended in unsatisfactory termination.",
  },
  {
    question: "What happens if you violate deferred adjudication in Texas?",
    answer:
      "The prosecutor files a Motion to Adjudicate Guilt (MAJ). Unlike straight probation—where your sentence is capped—violating deferred adjudication opens the entire statutory punishment range for the original offense (for example, 2 to 20 years on a 2nd-degree felony), decided by one judge under a 'preponderance of the evidence' standard.",
  },
  {
    question: "Does deferred adjudication automatically disappear from background checks?",
    answer:
      "No. Even after successful completion and dismissal, the arrest and deferred history stay visible on background checks until you obtain an Order of Nondisclosure (record sealing). Furthermore, family violence deferred adjudication CANNOT be sealed under Texas Government Code § 411.074.",
  },
  {
    question: "Can a judge terminate Texas deferred adjudication early?",
    answer:
      "Often yes. Under Texas Code of Criminal Procedure Art. 42A.111, judges have discretion to grant early termination and dismissal on many eligible offenses once you have complied with all conditions, paid fees/restitution, and demonstrated strong rehabilitation.",
  },
];

export default function DeferredAdjudicationHarrisCountyPage() {
  const faqSchema = buildFaqSchema(FAQS);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Court Data & Research", url: `${SITE.url}/research` },
          {
            name: "Deferred Adjudication Completion Rates",
            url: `${SITE.url}/research/deferred-adjudication-harris-county`,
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
            / <span className="text-brass-light">Deferred Adjudication</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <span className="inline-block border border-brass/40 bg-obsidian-soft px-3 py-1 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-light">
              Harris County District Clerk Lifecycle Data · Tex. CCP Art. 42A.101
            </span>
            <h1 className="mt-4 font-editorial text-4xl font-medium leading-tight tracking-tight text-ivory sm:text-5xl">
              Deferred Adjudication in Harris County: Pros, Cons &amp; Real
              Completion vs. Revocation Rates
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Before signing a Texas deferred adjudication plea, look at what
              actually happens afterward. Tracking over{" "}
              <strong className="text-ivory">
                20,000 Harris County deferred placements
              </strong>{" "}
              from 2020–2022 through December 2026 shows{" "}
              <strong className="text-brass-light">
                ~81% of misdemeanor clients finish cleanly
              </strong>
              —while{" "}
              <strong className="text-ivory">
                more than a third of resolved felony placements end in
                revocation and a final felony conviction
              </strong>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <section className="bg-alabaster py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-12">
              <AttorneyAuthorBox updatedAt="December 17, 2026" />

              <DeferredAdjudicationExplorer />

              {/* Honest Pros vs. Cons Breakdown */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="border border-slate-line bg-ivory p-6">
                  <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
                    Where Deferred Adjudication Helps
                  </span>
                  <h2 className="mt-2 font-editorial text-2xl font-medium text-ink">
                    The Real Advantages
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
                    {[
                      "Avoids a final conviction under Texas law if you complete every condition.",
                      "For eligible charges, allows you to later petition for an Order of Nondisclosure to seal the case from private employer background checks.",
                      "Can allow early termination and dismissal once terms are satisfied on many offenses.",
                      "Avoids immediate prison or county jail on serious charges where the State's evidence is strong.",
                    ].map((pt, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-dark" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border border-obsidian-border bg-obsidian p-6 text-ivory">
                  <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-light">
                    The Risks People Underestimate
                  </span>
                  <h2 className="mt-2 font-editorial text-2xl font-medium text-ivory">
                    The Hidden Downsides
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
                    {[
                      "Full Statutory Punishment Range on Violation: One failed urinalysis or missed condition can trigger a Motion to Adjudicate Guilt—exposing you to the maximum prison term for the charge.",
                      "No Jury Trial on Revocation: A single judge decides revocation under a low 'preponderance of the evidence' standard.",
                      "Never Automatically Erased: Deferred adjudication cannot be expunged—and Family Violence deferred adjudication cannot even be sealed (Gov't Code § 411.074).",
                      "Firearm & Immigration Traps: Under federal immigration law, deferred adjudication still counts as a conviction, and felony/family-violence pleas carry major firearm restrictions.",
                    ].map((pt, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-brass-light" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Attorney Strategy Takeaway */}
              <div className="border-l-4 border-brass bg-ivory p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-2 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-dark">
                  <Scale className="h-4 w-4" />
                  Former Harris County Chief Prosecutor Perspective
                </div>
                <h2 className="mt-2 font-editorial text-3xl font-medium text-ink">
                  When Deferred Makes Sense—and When to Fight Instead
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Deferred adjudication is a powerful fallback tool when
                  fighting at trial carries unacceptable prison risk—but it
                  should <strong>never</strong> be the default first move when a
                  case can be dismissed, no-billed, or resolved through pretrial
                  intervention (which ends in full expunction).
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  And if you are <strong>already on deferred adjudication</strong>{" "}
                  and facing a Motion to Adjudicate Guilt (MAJ), remember our
                  official OCA finding: nearly <strong>60% of Harris County
                  felony revocation motions</strong> were denied or continued
                  between 2022 and 2025 when properly defended.
                </p>

                <div className="mt-6 flex flex-wrap gap-5 border-t border-slate-line pt-4">
                  <Link
                    href="/research/harris-county-district-courts"
                    className="inline-flex items-center gap-1.5 font-meta text-xs uppercase tracking-[0.14em] text-brass-dark hover:underline"
                  >
                    Compare All 29 Felony District Courts{" "}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/research/harris-county-probation-revocations"
                    className="inline-flex items-center gap-1.5 font-meta text-xs uppercase tracking-[0.14em] text-brass-dark hover:underline"
                  >
                    Probation Revocation (MTR/MAJ) Data{" "}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/guides/deferred-adjudication-gun-rights-texas"
                    className="inline-flex items-center gap-1.5 font-meta text-xs uppercase tracking-[0.14em] text-brass-dark hover:underline"
                  >
                    Deferred Adjudication &amp; Gun Rights{" "}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/criminal-defense/expunction-nondisclosure"
                    className="inline-flex items-center gap-1.5 font-meta text-xs uppercase tracking-[0.14em] text-brass-dark hover:underline"
                  >
                    Nondisclosure &amp; Record Sealing{" "}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div>
                <h2 className="font-editorial text-3xl font-medium text-ink">
                  Deferred Adjudication FAQs
                </h2>
                <div className="mt-4">
                  <FaqAccordion items={FAQS} />
                </div>
              </div>

              <p className="border-t border-slate-line pt-6 text-xs leading-relaxed text-ink-muted">
                <strong>Methodology:</strong> Source: Harris County District
                Clerk public historical datasets (snapshot December 12, 2026),
                tracking unique case numbers placed on `DEFERRED ADJUD OF GUILT`
                to subsequent terminal dispositions (`DEFERRED ADJUDICATION
                TERMINATED` / `DEFENDANT DISCHARGED`, `DEF ADJ GLT REVOKED` /
                `ADJUDICATED`, or `UNSATISFACTORY TERMINATION`). General
                information only—not legal advice.
              </p>
            </div>

            <aside className="lg:sticky lg:top-24 lg:col-span-4">
              <ConsultationForm
                variant="light"
                compact
                heading="Weighing a Plea Offer or Facing Revocation?"
                subheading="Get a candid, confidential second opinion or MAJ defense plan directly from Attorney Aaron Chapman."
              />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
