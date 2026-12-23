import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { Appeals2026Explorer } from "@/components/research/Appeals2026Explorer";
import { AttorneyAuthorBox } from "@/components/AttorneyAuthorBox";
import { ConsultationForm } from "@/components/ConsultationForm";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Houston Criminal Appeals Won by Defendants in 2026 (24 Cases)",
  description:
    "Searchable directory of 2026 Texas criminal appeal victories from Houston's 1st & 14th Courts of Appeals and the Court of Criminal Appeals—including issues, outcomes, and direct court docket links.",
  alternates: { canonical: "/research/houston-criminal-appeals-2026" },
};

export default function HoustonAppeals2026Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Court Data & Research", url: `${SITE.url}/research` },
          {
            name: "2026 Houston Appeal Wins",
            url: `${SITE.url}/research/houston-criminal-appeals-2026`,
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
            / <span className="text-brass-light">2026 Criminal Appeals</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <span className="inline-block border border-brass/40 bg-obsidian-soft px-3 py-1 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-light">
              1st &amp; 14th Courts of Appeals · Texas Court of Criminal Appeals
            </span>
            <h1 className="mt-4 font-editorial text-4xl font-medium leading-tight tracking-tight text-ivory sm:text-5xl">
              Houston Criminal Appeals Won by Defendants in 2026
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              <strong className="text-ivory">
                A conviction is not always the last word.
              </strong>{" "}
              Below are 24 public 2026 decisions from Houston&apos;s appellate
              courts and the Texas Court of Criminal Appeals in which the
              defense came out ahead—including suppression reversals, Brady
              violations, jury-charge errors, and ineffective-assistance relief.
            </p>

            <div className="mt-7 grid max-w-md grid-cols-2 gap-4">
              <div className="border-t-2 border-brass bg-obsidian-soft p-4">
                <div className="font-editorial text-3xl font-semibold text-brass-light">
                  12
                </div>
                <div className="font-meta text-[11px] uppercase tracking-[0.12em] text-slate-300">
                  Wins Listed as Final
                </div>
              </div>
              <div className="border-t-2 border-slate-500 bg-obsidian-soft p-4">
                <div className="font-editorial text-3xl font-semibold text-ivory">
                  12
                </div>
                <div className="font-meta text-[11px] uppercase tracking-[0.12em] text-slate-300">
                  Under Further Review
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-alabaster py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <AttorneyAuthorBox updatedAt="December 13, 2026" />

              {/* Featured Deep Dive Callout linking to Aguirre MDX post */}
              <div className="mb-8 flex flex-col justify-between gap-4 border-l-4 border-brass bg-ivory p-5 shadow-sm sm:flex-row sm:items-center">
                <div>
                  <span className="font-meta text-[10px] uppercase tracking-[0.16em] text-brass-dark">
                    Featured Case Breakdown
                  </span>
                  <div className="mt-1 font-editorial text-xl font-medium text-ink">
                    Aguirre v. State: Why the 14th Court Reversed a Murder
                    Conviction Over a &ldquo;60 Percent&rdquo; Voir Dire Comment
                  </div>
                </div>
                <Link
                  href="/guides/aguirre-reasonable-doubt-appeal"
                  className="inline-flex shrink-0 items-center gap-1.5 font-meta text-xs uppercase tracking-[0.14em] text-brass-dark hover:underline"
                >
                  Read Analysis <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <Appeals2026Explorer />

              <p className="mt-10 border-t border-slate-line pt-6 text-xs leading-relaxed text-ink-muted">
                <strong>Public Records Notice:</strong> These are public court
                rulings as of December 13, 2026, not a list of our firm&apos;s
                own cases. A later appellate ruling can change any pending
                entry. General information only—not legal advice.
              </p>
            </div>

            <aside className="lg:sticky lg:top-24 lg:col-span-4">
              <ConsultationForm
                variant="light"
                compact
                heading="Preserving Your Record Starts at Trial"
                subheading="Deadlines for motions for new trial and notices of appeal are short. Speak with Aaron Chapman directly."
              />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
