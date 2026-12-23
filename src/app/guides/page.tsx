import type { Metadata } from "next";
import Link from "next/link";
import { FileText, ArrowRight, Phone } from "lucide-react";
import { getAllGuides } from "@/lib/guides";
import { SITE } from "@/lib/site";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Houston Criminal Law Guides & Texas Defense Articles",
  description:
    "In-depth, Texas-statute-backed guides on Harris County & Montgomery County criminal courts, MOEPs, Grand Jury defense packets, DWI ALR hearings, and firearm rights—reviewed by former Chief Prosecutor Aaron Chapman.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndexPage() {
  const guides = getAllGuides();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Legal Guides", url: `${SITE.url}/guides` },
        ])}
      />

      <section className="bg-obsidian bg-architectural-grid py-16 text-ivory sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="font-meta text-[11px] uppercase tracking-[0.16em] text-slate-400">
            <Link href="/" className="hover:text-brass-light">
              Home
            </Link>{" "}
            / <span className="text-brass-light">Legal Guides</span>
          </nav>

          <h1 className="mt-5 max-w-3xl font-editorial text-4xl font-medium tracking-tight text-ivory sm:text-5xl">
            Houston Criminal Law Guides &amp; Defense Briefings
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Plain-English explanations of Texas Penal Code statutes, Harris and
            Montgomery County courtroom procedures, and practical steps to
            protect your rights—written from a former Chief Prosecutor&apos;s
            perspective.
          </p>
        </div>
      </section>

      <section className="bg-alabaster py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="group flex flex-col justify-between border border-slate-line bg-ivory p-7 transition-all hover:border-brass-dark hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between font-meta text-[10px] uppercase tracking-[0.14em] text-brass-dark">
                    <span>{guide.category}</span>
                    <span className="text-ink-muted">{guide.readingTime}</span>
                  </div>
                  <h2 className="mt-3 font-editorial text-2xl font-medium leading-snug text-ink group-hover:text-obsidian">
                    {guide.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {guide.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-line pt-4">
                  <span className="inline-flex items-center gap-1.5 font-meta text-[10px] text-ink-muted">
                    <FileText className="h-3.5 w-3.5 text-brass-dark" />
                    {guide.statute}
                  </span>
                  <span className="inline-flex items-center gap-1 font-meta text-[11px] uppercase tracking-[0.12em] text-brass-dark">
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}

            {/* 89th Legislature Statutory Reference Archive Entry */}
            <Link
              href="/guides/texas-criminal-law-changes-2025"
              className="group flex flex-col justify-between border border-slate-line bg-parchment/60 p-7 transition-all hover:border-brass-dark hover:bg-ivory hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between font-meta text-[10px] uppercase tracking-[0.14em] text-brass-dark">
                  <span>Statutory Reference Archive</span>
                  <span className="text-ink-muted">89th Session (2025)</span>
                </div>
                <h2 className="mt-3 font-editorial text-2xl font-medium leading-snug text-ink group-hover:text-obsidian">
                  What Changed in Texas Criminal Law From the 89th Legislature (2025)
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  The 18 biggest criminal defense changes (S.B. 9 bail reform,
                  S.B. 2196 extended MOEPs, felony DWI school zones, upgraded
                  forgery penalties) plus a searchable 137-bill appendix.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-slate-line pt-4">
                <span className="inline-flex items-center gap-1.5 font-meta text-[10px] text-ink-muted">
                  <FileText className="h-3.5 w-3.5 text-brass-dark" />
                  89th Texas Legislature
                </span>
                <span className="inline-flex items-center gap-1 font-meta text-[11px] uppercase tracking-[0.12em] text-brass-dark">
                  Read <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-obsidian-border bg-obsidian p-8 text-ivory sm:flex-row sm:items-center">
            <div>
              <h2 className="font-editorial text-2xl font-medium">
                Have a Specific Question About a Pending Charge?
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                General legal guides cannot replace tailored defense counsel.
                Speak directly with Attorney Aaron Chapman 24/7.
              </p>
            </div>
            <a
              href={SITE.phoneHref}
              className="inline-flex shrink-0 items-center gap-2 bg-brass px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian hover:bg-brass-light"
            >
              <Phone className="h-4 w-4" />
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
