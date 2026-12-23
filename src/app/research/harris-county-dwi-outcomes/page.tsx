import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { DwiOutcomesExplorer } from "@/components/research/DwiOutcomesExplorer";
import { AttorneyAuthorBox } from "@/components/AttorneyAuthorBox";
import { ConsultationForm } from "@/components/ConsultationForm";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "How DWI Cases End in Harris County, TX (2022–2025 Court Data)",
  description:
    "Explore real outcomes across 48,942 Harris County DWI cases (2022–2025): dismissals, pretrial intervention, reductions, convictions, and official Texas OCA jury trial acquittal rates (42% Not Guilty).",
  alternates: { canonical: "/research/harris-county-dwi-outcomes" },
};

export default function HarrisCountyDwiOutcomesPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Court Data & Research", url: `${SITE.url}/research` },
          {
            name: "Harris County DWI Outcomes",
            url: `${SITE.url}/research/harris-county-dwi-outcomes`,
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
            / <span className="text-brass-light">DWI Outcomes</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <span className="inline-block border border-brass/40 bg-obsidian-soft px-3 py-1 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-light">
              Harris County District Clerk + Texas OCA Datasets · 2022–2025
            </span>
            <h1 className="mt-4 font-editorial text-4xl font-medium leading-tight tracking-tight text-ivory sm:text-5xl">
              How DWI Cases End in Harris County
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Interactive outcome data across nearly{" "}
              <strong className="text-ivory">49,000 Harris County DWI filings</strong>{" "}
              from 2022 through 2025—broken down by offense level, resolution
              type, timing, and official Texas OCA jury verdicts.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-alabaster py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <AttorneyAuthorBox updatedAt="December 16, 2026" />

              <DwiOutcomesExplorer />

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <Link
                  href="/research/how-long-does-a-dwi-take"
                  className="group border border-slate-line bg-ivory p-5 transition-colors hover:border-brass-dark"
                >
                  <div className="font-meta text-[10px] uppercase tracking-[0.14em] text-brass-dark">
                    Related Data Report
                  </div>
                  <div className="mt-1 font-editorial text-xl font-medium text-ink group-hover:text-obsidian">
                    How Long Does a Harris County DWI Take?
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1 font-meta text-[11px] text-brass-dark">
                    View 7.6-Month Timeline Data{" "}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>

                <Link
                  href="/criminal-defense/dwi"
                  className="group border border-slate-line bg-ivory p-5 transition-colors hover:border-brass-dark"
                >
                  <div className="font-meta text-[10px] uppercase tracking-[0.14em] text-brass-dark">
                    15-Day ALR Deadline
                  </div>
                  <div className="mt-1 font-editorial text-xl font-medium text-ink group-hover:text-obsidian">
                    Houston DWI Defense Strategy &amp; Penalties
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1 font-meta text-[11px] text-brass-dark">
                    Explore DWI Defense <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              </div>

              <p className="mt-10 border-t border-slate-line pt-6 text-xs leading-relaxed text-ink-muted">
                <strong>Source &amp; Notes:</strong> Except for the Texas OCA
                jury trial table, figures derive from Harris County District
                Clerk public datasets as of December 12, 2026. Excludes
                intoxication assault, intoxication manslaughter, and boating
                while intoxicated. Counts from 1 to 9 are suppressed. General
                information only; past outcomes do not predict individual case
                results.
              </p>
            </div>

            <aside className="lg:sticky lg:top-24 lg:col-span-4">
              <ConsultationForm
                variant="light"
                compact
                defaultCharge="DWI / Alcohol Offense"
                heading="Fight Your Houston DWI Charge"
                subheading="Remember the strict 15-day ALR license deadline. Speak directly with Attorney Aaron Chapman."
              />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
