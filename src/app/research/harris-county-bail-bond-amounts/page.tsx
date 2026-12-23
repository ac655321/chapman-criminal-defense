import type { Metadata } from "next";
import Link from "next/link";
import { Scale, CheckCircle2, AlertTriangle } from "lucide-react";
import { SITE } from "@/lib/site";
import { HarrisBondsExplorer } from "@/components/research/HarrisBondsExplorer";
import { AttorneyAuthorBox } from "@/components/AttorneyAuthorBox";
import { ConsultationForm } from "@/components/ConsultationForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd, buildBreadcrumbSchema, buildFaqSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "How Much Is Bail in Harris County? (Real Bond Amounts by Charge)",
  description:
    "Interactive Harris County bail & bond lookup across 393,363 District Clerk cases (2022–2025): real median bond amounts, 25th–75th ranges, Bond Denied rates, $100 General Order Bonds, and 2025 S.B. 9 rules.",
  alternates: { canonical: "/research/harris-county-bail-bond-amounts" },
};

const FAQS = [
  {
    question: "Why is the median misdemeanor bond in Harris County only $100?",
    answer:
      "Under Harris County's General Order Bond (GOB) rules enacted following the ODonnell bail litigation, over half of misdemeanor arrestees (50.7% in 2025—including 76.5% of first-offense DWIs) qualify for prompt release on an unsecured $100 personal bond. However, domestic violence, repeat DWIs, protective-order violations, and defendants with prior holds do NOT receive automatic GOB release.",
  },
  {
    question: "How did Texas S.B. 9 (2025) change felony bail in Harris County?",
    answer:
      "Effective late 2025–2026, S.B. 9 barred appointed magistrates from granting bail on certain serious violent offenses (murder, capital murder, aggravated kidnapping, aggravated sexual assault) or to defendants arrested for a new felony while already on felony bail, probation, or parole—requiring an elected District Judge to set or review bail, and allowing prosecutors to appeal bonds they claim are too low.",
  },
  {
    question: "Can a criminal defense lawyer get a high bond reduced or 'Bond Denied' lifted in Harris County?",
    answer:
      "Yes. Under Texas Code of Criminal Procedure Art. 17.15, bail cannot be used as an instrument of oppression. An attorney can file a Writ of Habeas Corpus / Motion for Bond Reduction, present community ties, employment, and financial proof to the District Judge, and challenge improper 'No Bond' holds.",
  },
];

export default function HarrisCountyBailBondAmountsPage() {
  const faqSchema = buildFaqSchema(FAQS);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Court Data & Research", url: `${SITE.url}/research` },
          {
            name: "Harris County Bail & Bond Amounts",
            url: `${SITE.url}/research/harris-county-bail-bond-amounts`,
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
            / <span className="text-brass-light">Bail &amp; Bond Amounts</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <span className="inline-block border border-brass/40 bg-obsidian-soft px-3 py-1 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-light">
              393,363 Harris County District Clerk Cases · 2022–2025
            </span>
            <h1 className="mt-4 font-editorial text-4xl font-medium leading-tight tracking-tight text-ivory sm:text-5xl">
              How Much Is Bail in Harris County? Real Bond Amounts &amp;
              &ldquo;No-Bond&rdquo; Rates by Charge
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              In 2025, the typical (median) Harris County felony bond was{" "}
              <strong className="text-brass-light">$15,000</strong> with{" "}
              <strong className="text-ivory">10.3% denied bond outright</strong>
              —while over half of misdemeanors qualified for an unsecured{" "}
              <strong className="text-ivory">$100 General Order Bond</strong>.
              Look up exact bail ranges across 30 Houston offenses below.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-alabaster py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-12">
              <AttorneyAuthorBox updatedAt="December 16, 2026" />

              {/* Featured Charge-Specific Deep-Dive Banner */}
              <div className="flex flex-col justify-between gap-4 border-l-4 border-brass bg-ivory p-5 shadow-sm sm:flex-row sm:items-center">
                <div>
                  <span className="font-meta text-[10px] uppercase tracking-[0.16em] text-brass-dark">
                    Charge-Specific Bond Skyline Deep-Dive
                  </span>
                  <div className="mt-1 font-editorial text-xl font-medium text-ink">
                    Domestic Violence Bail in Harris County: Exact $1k / $5k /
                    $10k / $20k / $50k Groupings Across 5 Offenses
                  </div>
                </div>
                <Link
                  href="/research/domestic-violence-bond-harris-county"
                  className="inline-flex shrink-0 items-center gap-1.5 font-meta text-xs uppercase tracking-[0.14em] text-brass-dark hover:underline"
                >
                  Open DV Bond Chart →
                </Link>
              </div>

              <HarrisBondsExplorer />

              {/* 2025 Texas Bail Reform Alert */}
              <div className="border border-obsidian-border bg-obsidian p-6 text-ivory sm:p-8">
                <div className="flex items-center gap-2 font-meta text-xs uppercase tracking-[0.18em] text-brass-light">
                  <AlertTriangle className="h-4 w-4" />
                  Important 2025–2026 Texas Bail Law Changes (S.B. 9 &amp; H.B. 2492)
                </div>
                <h2 className="mt-2 font-editorial text-3xl font-medium text-ivory">
                  Why Some Arrests Now Trigger Automatic Holds or District Judge Review
                </h2>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-300">
                  <li>
                    <strong className="text-ivory">S.B. 9 (Felony Bail Restrictions):</strong>{" "}
                    Appointed probable-cause magistrates can no longer release
                    defendants charged with certain top-tier violent felonies—or
                    anyone arrested for a new felony while already on felony
                    bail, probation, or parole—requiring a hearing before the
                    assigned Felony District Judge.
                  </li>
                  <li>
                    <strong className="text-ivory">H.B. 2492 (Mandatory 4-Hour Hold):</strong>{" "}
                    In family violence arrests, jails are now{" "}
                    <em>required</em> (rather than permitted) to hold the
                    arrestee for at least 4 hours after bond is posted.
                  </li>
                  <li>
                    <strong className="text-ivory">S.B. 2196 (Longer Protective Orders):</strong>{" "}
                    Magistrate&apos;s Orders of Emergency Protection (MOEPs)
                    issued at bail magistration now last{" "}
                    <strong>61–91 days</strong> (or <strong>91–121 days</strong>{" "}
                    with a deadly weapon).
                  </li>
                </ul>
              </div>

              {/* How Aaron Helps With Bail Reductions */}
              <div className="border-l-4 border-brass bg-ivory p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-2 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-dark">
                  <Scale className="h-4 w-4" />
                  How Counsel Lowers Excessive Bonds &amp; Modifies Conditions
                </div>
                <h2 className="mt-2 font-editorial text-3xl font-medium text-ink">
                  Don&apos;t Overpay a Bondsman Before Speaking With a Lawyer
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  A bail bondsman&apos;s 10% fee is non-refundable—meaning on a
                  $60,000 felony bond, a family can lose $6,000 immediately
                  before hiring a lawyer. Calling defense counsel first lets us:
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
                  {[
                    "Appear promptly at Harris County Probable Cause Court or file an emergency Motion for Bond Reduction before your assigned District Judge.",
                    "Challenge unconstitutional 'No-Bond' holds via a Writ of Habeas Corpus under Texas CCP Art. 17.15.",
                    "Push back on crippling bond conditions (24/7 house arrest, ignition interlocks, or overly broad stay-away orders) so you can keep working while we fight your case.",
                    "Coordinate discreet walk-through surrenders when an arrest warrant is pending so you avoid public arrest and minimize jail time.",
                  ].map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-dark" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-editorial text-3xl font-medium text-ink">
                  Harris County Bail &amp; Bond FAQs
                </h2>
                <div className="mt-4">
                  <FaqAccordion items={FAQS} />
                </div>
              </div>

              <p className="border-t border-slate-line pt-6 text-xs leading-relaxed text-ink-muted">
                <strong>Source &amp; Notes:</strong> Harris County District
                Clerk public historical datasets (as of December 12, 2026)
                covering 393,363 unique criminal cases filed 2022–2025. Bond
                amounts reflect the recorded `bam` field and `bamexp` exception
                status on each case. Judges set bail individually based on
                offense facts, prior history, and statutory limits; past medians
                do not guarantee any specific bond amount.
              </p>
            </div>

            <aside className="lg:sticky lg:top-24 lg:col-span-4">
              <ConsultationForm
                variant="light"
                compact
                heading="Need Urgent Bail or Warrant Help?"
                subheading="Call (936) 463-8641 24/7 or request an immediate callback for a Harris County bond reduction or walk-through."
              />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
