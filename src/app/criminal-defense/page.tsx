import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, ShieldCheck } from "lucide-react";
import { PRACTICE_AREAS } from "@/data/practice-areas";
import { SITE } from "@/lib/site";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Houston Criminal Defense Practice Areas",
  description:
    "Explore all 12 criminal defense practice areas handled by former Harris County Chief Prosecutor Aaron Chapman—including Domestic Violence, DWI, White-Collar Crimes, Felony Assault, Robbery, Drugs, and Expunctions.",
  alternates: { canonical: "/criminal-defense" },
};

const CATEGORIES = [
  "Violent & Family",
  "DWI & Narcotics",
  "White-Collar & Complex",
  "Property & Record Clearing",
] as const;

export default function CriminalDefenseHubPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Criminal Defense", url: `${SITE.url}/criminal-defense` },
        ])}
      />

      {/* Dark Editorial Header */}
      <section className="bg-obsidian bg-architectural-grid py-16 text-ivory sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="font-meta text-[11px] uppercase tracking-[0.16em] text-slate-400">
            <Link href="/" className="hover:text-brass-light">
              Home
            </Link>{" "}
            / <span className="text-brass-light">Criminal Defense</span>
          </nav>

          <h1 className="mt-5 max-w-3xl font-editorial text-4xl font-medium tracking-tight text-ivory sm:text-5xl">
            Houston Criminal Defense Practice Areas
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Every misdemeanor and felony charge carries distinct Texas Penal
            Code thresholds, evidentiary pitfalls, and long-term collateral
            consequences. Select a charge below for statutory ranges, prosecutor
            strategy insights, and defense options.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 bg-brass px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian transition-colors hover:bg-brass-light"
            >
              <Phone className="h-4 w-4" />
              Call 24/7: {SITE.phoneDisplay}
            </a>
            <span className="inline-flex items-center gap-2 text-xs text-slate-300">
              <ShieldCheck className="h-4 w-4 text-brass" />
              Serving Harris &amp; Montgomery Counties · Flat-Fee Defense
            </span>
          </div>
        </div>
      </section>

      {/* Categorized Practice Areas */}
      <section className="bg-alabaster py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {CATEGORIES.map((category) => {
            const items = PRACTICE_AREAS.filter((p) => p.category === category);
            return (
              <div key={category}>
                <div className="flex items-center justify-between border-b border-slate-line pb-4">
                  <h2 className="font-editorial text-3xl font-medium text-ink">
                    {category}
                  </h2>
                  <span className="font-meta text-xs uppercase tracking-[0.16em] text-brass-dark">
                    {items.length} Defense Areas
                  </span>
                </div>

                <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((area) => (
                    <Link
                      key={area.slug}
                      href={`/criminal-defense/${area.slug}`}
                      className="group flex flex-col justify-between border border-slate-line bg-ivory p-6 transition-all hover:border-brass-dark hover:shadow-sm"
                    >
                      <div>
                        <span className="font-meta text-[10px] uppercase tracking-[0.16em] text-brass-dark">
                          {area.statuteBadge}
                        </span>
                        <h3 className="mt-3 font-editorial text-2xl font-medium text-ink group-hover:text-obsidian">
                          {area.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                          {area.summary}
                        </p>
                      </div>
                      <div className="mt-6 flex items-center justify-between border-t border-slate-line pt-4 font-meta text-[11px] uppercase tracking-[0.14em] text-obsidian group-hover:text-brass-dark">
                        <span>Explore Defense Strategy</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
