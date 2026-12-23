import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { TexasLaws2025Explorer } from "@/components/research/TexasLaws2025Explorer";
import { AttorneyAuthorBox } from "@/components/AttorneyAuthorBox";
import { ConsultationForm } from "@/components/ConsultationForm";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "What Changed in Texas Criminal Law (89th Legislature — 2025 Archive)",
  description:
    "Plain-English reference guide to the 18 biggest criminal defense changes from the 89th Texas Legislature (S.B. 9 bail reform, S.B. 2196 extended MOEPs, S.B. 826 school-zone DWI, S.B. 1379 forgery), plus a searchable 137-bill appendix.",
  alternates: { canonical: "/guides/texas-criminal-law-changes-2025" },
};

export default function TexasCriminalLawChanges2025GuidePage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "What Changed in Texas Criminal Law From the 89th Legislature (2025)",
    description:
      "Plain-English summary of major criminal defense statutory changes from the 89th Texas Legislature, with a searchable 137-bill reference appendix.",
    datePublished: "2025-09-01",
    dateModified: "2026-12-16",
    author: {
      "@type": "Person",
      name: SITE.attorneyName,
      url: `${SITE.url}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
    mainEntityOfPage: `${SITE.url}/guides/texas-criminal-law-changes-2025`,
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Legal Guides", url: `${SITE.url}/guides` },
          {
            name: "89th Legislature Criminal Law Changes",
            url: `${SITE.url}/guides/texas-criminal-law-changes-2025`,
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
            <Link href="/guides" className="hover:text-brass-light">
              Legal Guides
            </Link>{" "}
            / <span className="text-brass-light">89th Legislature Archive</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <span className="inline-block border border-brass/40 bg-obsidian-soft px-3 py-1 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-light">
              89th Texas Legislature (2025) · Statutory Reference Archive
            </span>
            <h1 className="mt-4 font-editorial text-4xl font-medium leading-tight tracking-tight text-ivory sm:text-5xl">
              What Changed in Texas Criminal Law From the 89th Legislature (2025)
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              A plain-English briefing on the{" "}
              <strong className="text-ivory">
                18 highest-impact criminal defense changes
              </strong>{" "}
              enacted by the 89th Texas Legislature—including S.B. 9 bail
              reform, S.B. 2196 extended emergency protective orders, school-zone
              felony DWI, and upgraded forgery penalties—plus an expandable
              137-bill statutory appendix.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-alabaster py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <AttorneyAuthorBox updatedAt="December 16, 2026" />

              <TexasLaws2025Explorer />

              <p className="mt-10 border-t border-slate-line pt-6 text-xs leading-relaxed text-ink-muted">
                <strong>Legislative Archive Note:</strong> Covers bills enrolled
                during the 89th Texas Legislature (Regular &amp; Called Sessions,
                2025). Most offense changes apply only to conduct committed on or
                after their effective date (typically September 1, 2025). Source:
                Texas Legislature Online. General legal information only—not
                formal legal advice.
              </p>
            </div>

            <aside className="lg:sticky lg:top-24 lg:col-span-4">
              <ConsultationForm
                variant="light"
                compact
                heading="Affected by a 2025 Texas Law Change?"
                subheading="Whether it's S.B. 9 bail rules, an extended MOEP, or a new felony enhancement, speak directly with Aaron Chapman."
              />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
