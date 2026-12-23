import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, FileText } from "lucide-react";
import { getAllGuides, getGuideBySlug } from "@/lib/guides";
import { getPracticeBySlug } from "@/data/practice-areas";
import { SITE } from "@/lib/site";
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
  return getAllGuides().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.description,
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
      url: `${SITE.url}/guides/${guide.slug}`,
    },
  };
}

export default async function GuideDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const relatedPractice = getPracticeBySlug(guide.relatedPracticeSlug);
  const faqSchema = buildFaqSchema(guide.faqs);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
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
    mainEntityOfPage: `${SITE.url}/guides/${guide.slug}`,
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Legal Guides", url: `${SITE.url}/guides` },
          { name: guide.title, url: `${SITE.url}/guides/${guide.slug}` },
        ])}
      />
      {faqSchema && <JsonLd data={faqSchema} />}

      {/* Dark Article Header */}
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
            / <span className="text-brass-light">{guide.category}</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 font-meta text-[11px] uppercase tracking-[0.16em] text-brass-light">
              <span className="inline-flex items-center gap-1.5 border border-brass/40 bg-obsidian-soft px-2.5 py-1">
                <FileText className="h-3.5 w-3.5" />
                {guide.statute}
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <Clock className="h-3.5 w-3.5 text-brass" />
                {guide.readingTime}
              </span>
            </div>

            <h1 className="mt-4 font-editorial text-3xl font-medium leading-tight tracking-tight text-ivory sm:text-5xl">
              {guide.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {guide.description}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <section className="bg-alabaster py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <article className="lg:col-span-8">
              <AttorneyAuthorBox updatedAt={guide.updatedAt} />

              {/* Auto Table of Contents */}
              {guide.headings.length > 0 && (
                <div className="mb-8 border border-slate-line bg-ivory p-5">
                  <div className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
                    In This Guide
                  </div>
                  <ul className="mt-3 space-y-2 text-sm">
                    {guide.headings.map((h) => (
                      <li
                        key={h.id}
                        className={h.level === 3 ? "pl-4 text-ink-muted" : "font-medium text-ink"}
                      >
                        <a
                          href={`#${h.id}`}
                          className="hover:text-brass-dark hover:underline"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Rendered Markdown / MDX Prose */}
              <div
                className="legal-prose"
                dangerouslySetInnerHTML={{ __html: guide.html }}
              />

              {/* Guide FAQs */}
              {guide.faqs.length > 0 && (
                <div className="mt-12 border-t border-slate-line pt-10">
                  <h2 className="font-editorial text-3xl font-medium text-ink">
                    Frequently Asked Questions
                  </h2>
                  <div className="mt-5">
                    <FaqAccordion items={guide.faqs} />
                  </div>
                </div>
              )}

              {/* Related Practice Page Card */}
              {relatedPractice && (
                <div className="mt-12 border border-obsidian-border bg-obsidian p-6 text-ivory sm:p-8">
                  <div className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-light">
                    Related Defense Practice Area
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
            </article>

            <aside className="lg:sticky lg:top-24 lg:col-span-4">
              <ConsultationForm
                variant="light"
                compact
                defaultCharge={relatedPractice?.title ?? ""}
                heading="Need Specific Legal Advice?"
                subheading="Speak directly with Attorney Aaron Chapman for a confidential review of your case."
              />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
