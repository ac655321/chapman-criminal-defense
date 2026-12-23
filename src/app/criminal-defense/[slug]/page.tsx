import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Phone,
  Shield,
  CheckCircle2,
  AlertTriangle,
  Star,
  ArrowRight,
  Scale,
} from "lucide-react";
import { PRACTICE_AREAS, getPracticeBySlug } from "@/data/practice-areas";
import { getReviewsForPractice } from "@/data/reviews";
import { SITE } from "@/lib/site";
import { ConsultationForm } from "@/components/ConsultationForm";
import { AttorneyAuthorBox } from "@/components/AttorneyAuthorBox";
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
  return PRACTICE_AREAS.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const area = getPracticeBySlug(slug);
  if (!area) return {};

  return {
    title: area.seoTitle,
    description: area.metaDescription,
    alternates: { canonical: `/criminal-defense/${area.slug}` },
    openGraph: {
      title: area.seoTitle,
      description: area.metaDescription,
      url: `${SITE.url}/criminal-defense/${area.slug}`,
    },
  };
}

export default async function PracticeAreaPage({ params }: PageProps) {
  const { slug } = await params;
  const area = getPracticeBySlug(slug);
  if (!area) notFound();

  const matchedReviews = getReviewsForPractice(area.slug, 2);
  const relatedAreas = area.relatedSlugs
    .map((s) => getPracticeBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const faqSchema = buildFaqSchema(area.faqs);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Criminal Defense", url: `${SITE.url}/criminal-defense` },
          {
            name: area.shortTitle,
            url: `${SITE.url}/criminal-defense/${area.slug}`,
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
            <Link href="/criminal-defense" className="hover:text-brass-light">
              Criminal Defense
            </Link>{" "}
            / <span className="text-brass-light">{area.shortTitle}</span>
          </nav>

          <div className="mt-6 max-w-3xl">
            <span className="inline-block border border-brass/40 bg-obsidian-soft px-3 py-1 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-light">
              {area.statuteBadge}
            </span>
            <h1 className="mt-4 font-editorial text-4xl font-medium leading-tight tracking-tight text-ivory sm:text-5xl">
              {area.h1}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {area.heroLead}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2 bg-brass px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian transition-colors hover:bg-brass-light"
              >
                <Phone className="h-4 w-4" />
                Call 24/7: {SITE.phoneDisplay}
              </a>
              <span className="font-meta text-xs uppercase tracking-[0.14em] text-slate-300">
                Harris &amp; Montgomery Counties · Flat-Fee Options
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Consultation Sidebar */}
      <section className="bg-alabaster py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            {/* Main Editorial Column */}
            <div className="lg:col-span-8">
              <AttorneyAuthorBox />

              {/* Former Prosecutor Insider Insight */}
              <div className="border-l-4 border-brass bg-ivory p-6 shadow-sm sm:p-7">
                <div className="flex items-center gap-2 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-dark">
                  <Scale className="h-4 w-4" />
                  Former Harris County Chief Prosecutor Perspective
                </div>
                <p className="mt-3 text-base leading-relaxed text-ink">
                  {area.prosecutorInsight}
                </p>
              </div>

              {/* Texas Penal Code Charges & Penalty Table */}
              <div className="mt-12">
                <span className="font-meta text-xs uppercase tracking-[0.18em] text-brass-dark">
                  Statutory Classification &amp; Exposure
                </span>
                <h2 className="mt-2 font-editorial text-3xl font-medium text-ink">
                  Texas {area.shortTitle} Charges &amp; Penalties
                </h2>

                <div className="mt-6 overflow-x-auto border border-slate-line bg-ivory">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-line bg-obsidian text-ivory">
                        <th className="px-4 py-3.5 font-meta text-[11px] uppercase tracking-[0.14em]">
                          Offense
                        </th>
                        <th className="px-4 py-3.5 font-meta text-[11px] uppercase tracking-[0.14em]">
                          Statute
                        </th>
                        <th className="px-4 py-3.5 font-meta text-[11px] uppercase tracking-[0.14em]">
                          Level
                        </th>
                        <th className="px-4 py-3.5 font-meta text-[11px] uppercase tracking-[0.14em]">
                          Texas Statutory Range
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-line">
                      {area.charges.map((row, idx) => (
                        <tr key={idx} className="hover:bg-alabaster/60">
                          <td className="px-4 py-4 font-semibold text-ink">
                            {row.charge}
                          </td>
                          <td className="whitespace-nowrap px-4 py-4 font-meta text-xs text-brass-dark">
                            {row.statute}
                          </td>
                          <td className="px-4 py-4 font-medium text-ink">
                            {row.classification}
                          </td>
                          <td className="px-4 py-4 text-ink-muted">
                            {row.penaltyRange}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Defense Strategies */}
              <div className="mt-14">
                <span className="font-meta text-xs uppercase tracking-[0.18em] text-brass-dark">
                  Courtroom-Tested Strategy
                </span>
                <h2 className="mt-2 font-editorial text-3xl font-medium text-ink">
                  How We Defend {area.title} Cases
                </h2>

                <div className="mt-6 space-y-4">
                  {area.defenses.map((def, idx) => (
                    <div
                      key={idx}
                      className="border border-slate-line bg-ivory p-6"
                    >
                      <div className="flex items-start gap-3">
                        <Shield className="mt-1 h-5 w-5 shrink-0 text-brass-dark" />
                        <div>
                          <h3 className="font-editorial text-2xl font-medium text-ink">
                            {def.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                            {def.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Immediate Steps Checklist */}
              <div className="mt-14 border border-obsidian-border bg-obsidian p-6 text-ivory sm:p-8">
                <div className="flex items-center gap-2 font-meta text-xs uppercase tracking-[0.18em] text-brass-light">
                  <AlertTriangle className="h-4 w-4" />
                  What to Do Immediately
                </div>
                <h2 className="mt-2 font-editorial text-3xl font-medium text-ivory">
                  Protect Your Case Starting Today
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {area.immediateSteps.map((step, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Matched Verified Google Client Reviews */}
              <div className="mt-14">
                <span className="font-meta text-xs uppercase tracking-[0.18em] text-brass-dark">
                  Verified 5.0★ Client Feedback
                </span>
                <h2 className="mt-2 font-editorial text-3xl font-medium text-ink">
                  What Clients Say About Aaron Chapman Law
                </h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {matchedReviews.map((rev) => (
                    <article
                      key={rev.id}
                      className="flex flex-col justify-between border border-slate-line bg-ivory p-6"
                    >
                      <div>
                        <div className="flex items-center gap-0.5 text-brass">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 fill-brass" />
                          ))}
                        </div>
                        <div className="mt-3 font-meta text-[11px] uppercase tracking-[0.12em] text-brass-dark">
                          {rev.highlight}
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                          &ldquo;{rev.quote}&rdquo;
                        </p>
                      </div>
                      <div className="mt-4 border-t border-slate-line pt-3 text-xs font-semibold text-ink">
                        {rev.author}{" "}
                        <span className="font-normal text-ink-muted">
                          · Verified Google Review
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
                <p className="mt-3 text-xs text-ink-muted">
                  *Past results do not guarantee a similar outcome in any future
                  case.
                </p>
              </div>

              {/* FAQs */}
              {area.faqs.length > 0 && (
                <div className="mt-14">
                  <span className="font-meta text-xs uppercase tracking-[0.18em] text-brass-dark">
                    Frequently Asked Questions
                  </span>
                  <h2 className="mt-2 font-editorial text-3xl font-medium text-ink">
                    Common Questions About {area.shortTitle} in Houston
                  </h2>
                  <div className="mt-6">
                    <FaqAccordion items={area.faqs} />
                  </div>
                </div>
              )}

              {/* Related Practice Areas */}
              {relatedAreas.length > 0 && (
                <div className="mt-14 border-t border-slate-line pt-10">
                  <h3 className="font-meta text-xs uppercase tracking-[0.18em] text-ink-muted">
                    Related Criminal Defense Areas
                  </h3>
                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    {relatedAreas.map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/criminal-defense/${rel.slug}`}
                        className="group border border-slate-line bg-ivory p-4 transition-colors hover:border-brass-dark"
                      >
                        <div className="font-editorial text-lg font-medium text-ink group-hover:text-brass-dark">
                          {rel.shortTitle}
                        </div>
                        <div className="mt-2 inline-flex items-center gap-1 font-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                          Read Guide <ArrowRight className="h-3 w-3" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Sidebar */}
            <aside className="lg:sticky lg:top-24 lg:col-span-4">
              <ConsultationForm
                variant="light"
                compact
                defaultCharge={area.title}
                heading={`Defend Your ${area.shortTitle} Case`}
                subheading="Speak directly with former Harris County Chief Prosecutor Aaron Chapman. Confidential & no obligation."
              />

              <div className="mt-6 border border-slate-line bg-ivory p-5">
                <div className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
                  Courts Covered
                </div>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>
                    <Link
                      href="/locations/harris-county"
                      className="font-medium text-ink hover:text-brass-dark hover:underline"
                    >
                      Harris County Criminal Courts (Houston) →
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/locations/montgomery-county"
                      className="font-medium text-ink hover:text-brass-dark hover:underline"
                    >
                      Montgomery County Courts (Conroe / Woodlands) →
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
