import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, Scale, CheckCircle2, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { DvBondSkyline } from "@/components/research/DvBondSkyline";
import { AttorneyAuthorBox } from "@/components/AttorneyAuthorBox";
import { ConsultationForm } from "@/components/ConsultationForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd, buildBreadcrumbSchema, buildFaqSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "How Much Is Bail for Domestic Violence in Harris County? (Real Bond Chart)",
  description:
    "See exact Harris County bail groupings for Assault Family Member ($1,000 & $5,000 peaks), Felony Strangulation ($20,000 typical), Prior Conviction ($25,000), Continuous Family Violence, and Aggravated Assault Family ($50,000 peak)—plus 2025 MOEP & 4-hour hold rules.",
  alternates: { canonical: "/research/domestic-violence-bond-harris-county" },
};

const FAQS = [
  {
    question: "Why didn't my loved one get a $100 personal bond for Assault Family Member in Harris County?",
    answer:
      "Although over half of Harris County misdemeanors qualify for an automatic $100 General Order Bond (GOB), family violence offenses are specifically carved out. In 2025, only 1.4% of misdemeanor Assault — Family Member cases received an unsecured GOB; typical bonds clustered at $1,000, $2,500, and $5,000.",
  },
  {
    question: "How long does Harris County Jail hold someone after posting a domestic violence bond?",
    answer:
      "Under Texas H.B. 2492 (effective September 1, 2025, amending Tex. Code Crim. Proc. Art. 17.291), jails are now required—not merely permitted—to hold a person arrested for family violence for at least 4 hours after bond is posted, and can hold up to 48 hours if a magistrate finds probable cause that violence would continue.",
  },
  {
    question: "Why do felony domestic violence bonds spike at $10,000, $20,000, and $50,000?",
    answer:
      "Harris County Probable Cause Court and District Judges set bail in recognizable tiers based on prior criminal history, prior prison trips (habitual felony enhancement exposure), documented injuries, and whether the defendant was already out on bond or probation at the time of arrest.",
  },
  {
    question: "Can a defense attorney lower a $30,000 or $50,000 domestic violence bond or lift 'Bond Denied'?",
    answer:
      "Yes. Before paying a non-refundable $3,000–$5,000+ bondsman fee, an attorney can petition the assigned District Judge for a Bond Reduction Hearing or Writ of Habeas Corpus—and simultaneously request reasonable modifications to overly broad Magistrate's Orders of Emergency Protection (MOEPs).",
  },
];

export default function DomesticViolenceBondHarrisCountyPage() {
  const faqSchema = buildFaqSchema(FAQS);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Court Data & Research", url: `${SITE.url}/research` },
          {
            name: "Bail & Bond Amounts",
            url: `${SITE.url}/research/harris-county-bail-bond-amounts`,
          },
          {
            name: "Domestic Violence Bail",
            url: `${SITE.url}/research/domestic-violence-bond-harris-county`,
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
            <Link
              href="/research/harris-county-bail-bond-amounts"
              className="hover:text-brass-light"
            >
              Bail &amp; Bonds
            </Link>{" "}
            / <span className="text-brass-light">Domestic Violence</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <span className="inline-block border border-brass/40 bg-obsidian-soft px-3 py-1 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-light">
              Harris County District Clerk Records · 5 Family Violence Offenses
            </span>
            <h1 className="mt-4 font-editorial text-4xl font-medium leading-tight tracking-tight text-ivory sm:text-5xl">
              How Much Is Bail for Domestic Violence in Harris County?
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Family violence bonds in Houston do not fall randomly—they cluster
              into unmistakable courthouse tiers. Explore real Harris County
              bond groupings across{" "}
              <strong className="text-ivory">
                over 11,600 family violence arrests in 2025 alone
              </strong>
              —from Class A Misdemeanor Assault to Felony Strangulation,
              Continuous Violence, and Aggravated Assault.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Consultation Sidebar */}
      <section className="bg-alabaster py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-12">
              <AttorneyAuthorBox updatedAt="December 16, 2026" />

              <DvBondSkyline />

              {/* 2025 Texas Family Violence Bail & Release Rules */}
              <div className="border border-obsidian-border bg-obsidian p-6 text-ivory sm:p-8">
                <div className="flex items-center gap-2 font-meta text-xs uppercase tracking-[0.18em] text-brass-light">
                  <AlertTriangle className="h-4 w-4" />
                  Three Things Every Family Needs to Know Before Posting Bail (2025–2026 Law)
                </div>
                <h2 className="mt-2 font-editorial text-3xl font-medium text-ivory">
                  Posting Bond Is Only Step One—Watch Out for These Immediate Traps
                </h2>
                <ul className="mt-5 space-y-4 text-sm leading-relaxed text-slate-300">
                  <li>
                    <strong className="text-ivory">
                      1. Mandatory 4-Hour Hold After Bond Is Posted (H.B. 2492):
                    </strong>{" "}
                    Even after you pay the bondsman, Harris County Jail is now
                    statutorily required to hold a family violence arrestee for
                    at least 4 additional hours before release.
                  </li>
                  <li>
                    <strong className="text-ivory">
                      2. Extended Emergency Protective Orders — 61 to 121 Days (S.B. 2196):
                    </strong>{" "}
                    Magistrates routinely enter a Magistrate&apos;s Order of
                    Emergency Protection (MOEP) at bail magistration barring you
                    from returning home or contacting your spouse for{" "}
                    <strong>61–91 days</strong> (or <strong>91–121 days</strong>{" "}
                    with a deadly weapon)—even if both partners want to
                    reconcile tonight. Violating it is a new arrestable crime
                    (and a State Jail Felony with a deadly weapon under H.B.
                    2073).
                  </li>
                  <li>
                    <strong className="text-ivory">
                      3. Felony Bond-Denied Holds (S.B. 9):
                    </strong>{" "}
                    If a defendant was already on felony bond, probation, or
                    parole when arrested for felony family violence, appointed
                    magistrates can no longer set bond—you need defense counsel
                    to petition the assigned Felony District Judge immediately.
                  </li>
                </ul>
              </div>

              {/* Practical Strategy Box */}
              <div className="border-l-4 border-brass bg-ivory p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-2 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-dark">
                  <Scale className="h-4 w-4" />
                  How Aaron Chapman Helps Families Right After a DV Arrest
                </div>
                <h2 className="mt-2 font-editorial text-3xl font-medium text-ink">
                  Save Money on Excessive Bonds &amp; Protect the Case From Hour One
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
                  {[
                    "File rapid Bond Reduction motions or Habeas petitions when a felony bond is set at $30,000–$75,000+ or 'Bond Denied'—potentially saving thousands in non-refundable bondsman fees.",
                    "Petition the court promptly to modify unworkable MOEP and no-contact bond conditions so breadwinners and parents can safely resume family life.",
                    "Move immediately into dismissal defense—remembering that 73% of Harris County misdemeanor AFV cases filed in 2024 ended in dismissal, and Grand Jury packets can stop felony indictments before trial.",
                  ].map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-dark" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-5 border-t border-slate-line pt-4">
                  <Link
                    href="/research/assault-family-violence-dropped"
                    className="inline-flex items-center gap-1.5 font-meta text-xs uppercase tracking-[0.14em] text-brass-dark hover:underline"
                  >
                    73% AFV Dismissal Data <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/guides/modify-moep-harris-county"
                    className="inline-flex items-center gap-1.5 font-meta text-xs uppercase tracking-[0.14em] text-brass-dark hover:underline"
                  >
                    How to Modify an MOEP <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/criminal-defense/domestic-violence"
                    className="inline-flex items-center gap-1.5 font-meta text-xs uppercase tracking-[0.14em] text-brass-dark hover:underline"
                  >
                    Houston DV Defense Page <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div>
                <h2 className="font-editorial text-3xl font-medium text-ink">
                  Domestic Violence Bail FAQs
                </h2>
                <div className="mt-4">
                  <FaqAccordion items={FAQS} />
                </div>
              </div>

              <p className="border-t border-slate-line pt-6 text-xs leading-relaxed text-ink-muted">
                Source: Harris County District Clerk public historical criminal
                datasets (snapshot December 12, 2026), grouped by exact original
                complaint offense (`ASSAULT-FAMILY MEMBER`, `ASLT FAM/HOUSE MEM
                IMPED`, `ASSLT FAM/HOUSEHOLD MEM W/PREV`, `CONTINUOUS VIOL
                AGAINST THE FA`, and `AGG ASSAULT` family offenses). General
                information only; individual bonds depend on case facts and
                judicial discretion.
              </p>
            </div>

            <aside className="lg:sticky lg:top-24 lg:col-span-4">
              <ConsultationForm
                variant="light"
                compact
                defaultCharge="Domestic Violence / Assault Family Member"
                heading="Loved One Arrested for Family Violence?"
                subheading="Call (936) 463-8641 24/7 before paying an excessive bond—speak directly with Attorney Aaron Chapman."
              />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
