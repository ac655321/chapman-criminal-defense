import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3, Scale, Clock, Gavel, BookOpen, ShieldCheck, FileBarChart2 } from "lucide-react";
import { SITE } from "@/lib/site";
import { getAllOcaReports } from "@/lib/oca-reports";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Harris County Court Data & Texas Criminal Law Research",
  description:
    "Original data analysis of Harris County District Clerk records and Texas Office of Court Administration (OCA) filings—dismissal rates by charge, DWI timelines & outcomes, jury trial acquittal rates, 2026 Houston appellate wins, and all 137 bills from the 89th Texas Legislature.",
  alternates: { canonical: "/research" },
};

const RESEARCH_TOOLS = [
  {
    href: "/research/harris-county-district-courts",
    badge: "29 Felony Courts · 88,145 Filings",
    title: "Harris County Criminal District Courts (174th–497th): Case Data & Outcomes",
    summary:
      "Neutral court-by-court reference for all 29 Harris County felony courts at 1201 Franklin: dismissals, grand jury no-bills, median felony bonds, jury verdicts, and mature deferred adjudication rates.",
    metric: "54.5% Dismissed · $15k Median Bond",
    icon: Gavel,
  },
  {
    href: "/research/harris-county-bail-bond-amounts",
    badge: "393,363 Cases · 30 Offenses",
    title: "How Much Is Bail in Harris County? (Real Bond & No-Bond Data)",
    summary:
      "Interactive lookup of real Harris County median bond amounts, 25th–90th ranges, Bond Denied rates, $100 General Order Bonds, and 2025 S.B. 9 bail rules.",
    metric: "$15,000 Felony · $100 Misd. Median",
    icon: Scale,
  },
  {
    href: "/research/domestic-violence-bond-harris-county",
    badge: "11,600+ DV Cases · Visual Skyline",
    title: "Domestic Violence Bail in Harris County (5-Charge Skyline Chart)",
    summary:
      "Interactive skyline peak chart showing exact Harris County bond clusters across Misdemeanor AFV, Strangulation, Prior Conviction, Continuous FV, and Aggravated Assault Family.",
    metric: "$2.5k Misd. · $20k–$50k Felony Peaks",
    icon: ShieldCheck,
  },
  {
    href: "/research/will-my-charge-be-dismissed",
    badge: "100,236 Cases · 31 Offenses",
    title: "Will My Charge Be Dismissed in Harris County?",
    summary:
      "Interactive breakdown of real dismissal, diversion, deferred adjudication, and conviction rates across 31 Harris County criminal charges (2022–2025).",
    metric: "47% Overall Dismissal Rate (2024)",
    icon: BarChart3,
  },
  {
    href: "/research/assault-family-violence-dropped",
    badge: "6,173 Cases · Month-by-Month",
    title: "Can Assault Family Violence Charges Be Dropped in Texas?",
    summary:
      "Who controls dismissal under Art. 32.02, why 73% of Harris County misdemeanor AFV cases were dismissed, and how open-case odds shift at 3, 6, 9, and 12 months.",
    metric: "73% Misdemeanor AFV Dismissed",
    icon: ShieldCheck,
  },
  {
    href: "/research/harris-county-dwi-outcomes",
    badge: "48,942 DWI Cases · 2022–2025",
    title: "How DWI Cases End in Harris County (Outcomes & Jury Verdicts)",
    summary:
      "Filter by filing year and DWI level (1st, BAC ≥ 0.15, 2nd, 3rd+ Felony, Child Passenger)—plus Texas OCA jury trial acquittal figures.",
    metric: "42% Misdemeanor DWI Jury Not-Guilty Rate",
    icon: Scale,
  },
  {
    href: "/research/how-long-does-a-dwi-take",
    badge: "11,105 Timed Cases",
    title: "How Long Does a DWI Take in Harris County?",
    summary:
      "Interactive resolution milestones by DWI charge type, how outcomes (guilty plea vs. PTI vs. dismissal) drive duration, and why dockets accelerated since 2022.",
    metric: "7.6 Months Median Resolution",
    icon: Clock,
  },
  {
    href: "/research/harris-county-jury-trials",
    badge: "Texas OCA Official Reports · 2022–2025",
    title: "Harris County Jury Trial Acquittal Rates & Felony Sentencing Trends",
    summary:
      "Four years of official Texas OCA court activity reports comparing misdemeanor vs. felony jury verdicts, bench acquittals, § 12.44 local jail shifts, and probation revocations.",
    metric: "56.6% Misdemeanor Jury Acquittal Rate",
    icon: Gavel,
  },
  {
    href: "/research/houston-criminal-appeals-2026",
    badge: "24 Decisions · Searchable Dockets",
    title: "Houston Criminal Appeals Won by Defendants in 2026",
    summary:
      "Searchable tracker of 2026 defense victories from the Texas Court of Criminal Appeals and Houston's 1st & 14th Courts of Appeals, linked to official court dockets.",
    metric: "12 Final Wins · 12 Under Review",
    icon: BookOpen,
  },
  {
    href: "/research/harris-county-grand-jury-no-bills",
    badge: "140,000+ Felony Actions · 2022–2025",
    title: "Harris County Grand Jury No-Bill Rates by Felony Charge",
    summary:
      "Why 98.2% of felonies get indicted overall—yet Aggravated Assault (4.2%), Sexual Assault (5.7%), and Family Strangulation (3.5%) see far higher No-Bill rates.",
    metric: "1.8% Overall · 4.2% Agg. Assault",
    icon: Gavel,
  },
  {
    href: "/research/deferred-adjudication-harris-county",
    badge: "20,000+ Placements · 2020–2024",
    title: "Deferred Adjudication in Harris County: Completion vs. Revocation",
    summary:
      "Lifecycle tracking of Harris County deferred adjudication cases showing ~81% misdemeanor completion versus ~35% felony revocation across 14 specific offenses.",
    metric: "81% Misd. vs. 54% Felony Completed",
    icon: BarChart3,
  },
];

export default function ResearchHubPage() {
  const ocaReports = getAllOcaReports();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Court Data & Research", url: `${SITE.url}/research` },
        ])}
      />

      <section className="bg-obsidian bg-architectural-grid py-16 text-ivory sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="font-meta text-[11px] uppercase tracking-[0.16em] text-slate-400">
            <Link href="/" className="hover:text-brass-light">
              Home
            </Link>{" "}
            / <span className="text-brass-light">Court Data &amp; Research</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <span className="inline-block border border-brass/40 bg-obsidian-soft px-3 py-1 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-light">
              Original Harris County Public-Record Analysis
            </span>
            <h1 className="mt-4 font-editorial text-4xl font-medium tracking-tight text-ivory sm:text-5xl">
              Harris County Court Data &amp; Texas Legal Research
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Instead of vague legal slogans, we publish real numbers directly
              from{" "}
              <strong className="text-ivory">
                Harris County District Clerk datasets
              </strong>
              ,{" "}
              <strong className="text-ivory">
                Texas Office of Court Administration (OCA)
              </strong>{" "}
              filings, Texas appellate dockets, and the 89th Texas
              Legislature—interpreted by former Harris County Chief Prosecutor
              Aaron Chapman.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-alabaster py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {RESEARCH_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="group flex flex-col justify-between border border-slate-line bg-ivory p-7 transition-all hover:-translate-y-0.5 hover:border-brass-dark hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-meta text-[10px] uppercase tracking-[0.16em] text-brass-dark">
                        <Icon className="h-3.5 w-3.5" />
                        {tool.badge}
                      </span>
                      <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-brass-dark" />
                    </div>
                    <h2 className="mt-3 font-editorial text-2xl font-medium text-ink group-hover:text-obsidian sm:text-3xl">
                      {tool.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {tool.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-line pt-4">
                    <span className="font-meta text-xs font-semibold text-obsidian">
                      {tool.metric}
                    </span>
                    <span className="font-meta text-[11px] uppercase tracking-[0.14em] text-brass-dark">
                      Open Data Tool →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
          {/* Extended Texas OCA Deep-Dive Reports (7 Editable Data Pages) */}
          <div className="mt-16 border-t border-slate-line pt-14">
            <div className="max-w-2xl">
              <span className="font-meta text-xs uppercase tracking-[0.2em] text-brass-dark">
                Texas Office of Court Administration (OCA) · 2022–2025
              </span>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-ink sm:text-4xl">
                Harris County Court Activity Deep-Dives
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Seven additional data reports parsed directly from official
                Harris County District Court and County Criminal Court OCA
                filings—covering probation revocations, § 12.44 felony
                sentencing, appointed vs. retained counsel, mental health
                diversion, solicitation filings, court backlogs, and motions to
                suppress.
              </p>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {ocaReports.map((rep) => (
                <Link
                  key={rep.slug}
                  href={`/research/${rep.slug}`}
                  className="group flex flex-col justify-between border border-slate-line bg-ivory p-6 transition-all hover:-translate-y-0.5 hover:border-brass-dark hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-meta text-[10px] uppercase tracking-[0.14em] text-brass-dark">
                        <FileBarChart2 className="h-3.5 w-3.5" />
                        OCA Data · 2022–2025
                      </span>
                      <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-brass-dark" />
                    </div>
                    <h3 className="mt-3 font-editorial text-xl font-medium leading-snug text-ink group-hover:text-obsidian">
                      {rep.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                      {rep.description}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-slate-line pt-3.5">
                    <div className="font-meta text-[11px] font-semibold text-obsidian">
                      {rep.metric}
                    </div>
                    <div className="mt-1 font-meta text-[10px] uppercase tracking-[0.14em] text-brass-dark">
                      View Charts &amp; Analysis →
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
