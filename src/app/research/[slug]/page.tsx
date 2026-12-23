import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getAllOcaReports, getOcaReportBySlug } from "@/lib/oca-reports";
import { getPracticeBySlug } from "@/data/practice-areas";
import { SITE } from "@/lib/site";
import { OcaReportCharts } from "@/components/research/OcaReportCharts";
import { AttorneyAuthorBox } from "@/components/AttorneyAuthorBox";
import { ConsultationForm } from "@/components/ConsultationForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from "@/components/JsonLd";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllOcaReports().map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const report = getOcaReportBySlug(slug);
  if (!report) return {};

  return {
    title: report.seoTitle,
    description: report.description,
    alternates: { canonical: `/research/${report.slug}` },
    openGraph: {
      type: "article",
      title: report.seoTitle,
      description: report.description,
      url: `${SITE.url}/research/${report.slug}`,
    },
  };
}

export default async function OcaReportPage({ params }: PageProps) {
  const { slug } = await params;
  const report = getOcaReportBySlug(slug);
  if (!report) notFound();

  const relatedPractice = getPracticeBySlug(report.relatedPracticeSlug);
  const faqSchema = buildFaqSchema(report.faqs);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: report.title,
    description: report.description,
    dateModified: report.updatedAt,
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
    mainEntityOfPage: `${SITE.url}/research/${report.slug}`,
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Court Data & Research", url: `${SITE.url}/research` },
          { name: report.shortTitle, url: `${SITE.url}/research/${report.slug}` },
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
            / <span className="text-brass-light">{report.shortTitle}</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <span className="inline-block border border-brass/40 bg-obsidian-soft px-3 py-1 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-light">
              {report.badge}
            </span>
            <h1 className="mt-4 font-editorial text-4xl font-medium leading-tight tracking-tight text-ivory sm:text-5xl">
              {report.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {report.description}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content + Interactive OCA Chart + Sticky Form */}
      <section className="bg-alabaster py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-10">
              <AttorneyAuthorBox updatedAt={report.updatedAt} />

              <OcaReportCharts chartType={report.chartType} />

              {/* Editable Markdown Attorney Analysis */}
              <div
                className="legal-prose border border-slate-line bg-ivory p-6 sm:p-8"
                dangerouslySetInnerHTML={{ __html: report.html }}
              />

              {report.faqs.length > 0 && (
                <div>
                  <h2 className="font-editorial text-3xl font-medium text-ink">
                    Frequently Asked Questions
                  </h2>
                  <div className="mt-4">
                    <FaqAccordion items={report.faqs} />
                  </div>
                </div>
              )}

              {relatedPractice && (
                <div className="border border-obsidian-border bg-obsidian p-6 text-ivory sm:p-8">
                  <div className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-light">
                    Related Houston Defense Practice Area
                  </div>
                  <h3 className="mt-2 font-editorial text-2xl font-medium">
                    {relatedPractice.h1}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {relatedPractice.summary}
                  </p>
                  <Link
                    href={`/criminal-defense/${relatedPractice.slug}`}
                    className="mt-5 inline-flex items-center gap-2 bg-brass px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian hover:bg-brass-light"
                  >
                    Explore {relatedPractice.shortTitle} Defense
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}

              <p className="border-t border-slate-line pt-6 text-xs leading-relaxed text-ink-muted">
                <strong>Data Source &amp; Disclaimer:</strong> Official Texas
                Office of Court Administration (OCA) annual District Court and
                Statutory County Court Activity Reports for Harris County
                (Calendar Years 2022–2025, 100% monthly reporting rate). This
                page is general legal information, not legal advice; past
                statistical trends do not guarantee or predict any individual
                outcome.
              </p>
            </div>

            <aside className="lg:sticky lg:top-24 lg:col-span-4">
              <ConsultationForm
                variant="light"
                compact
                defaultCharge={report.defaultCharge}
                heading={report.sidebarHeading}
                subheading="Speak directly with former Harris County Chief Prosecutor Aaron Chapman — available 24/7."
              />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
