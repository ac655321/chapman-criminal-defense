import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Landmark,
  MapPin,
  Phone,
  Scale,
  CheckCircle2,
  ArrowRight,
  BarChart3,
  Gavel,
  ShieldCheck,
} from "lucide-react";
import { COUNTY_LOCATIONS, getLocationBySlug } from "@/data/locations";
import { PRACTICE_AREAS } from "@/data/practice-areas";
import { SITE } from "@/lib/site";
import { ConsultationForm } from "@/components/ConsultationForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HarrisCountyMapShowcase } from "@/components/HarrisCountyMapShowcase";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from "@/components/JsonLd";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return COUNTY_LOCATIONS.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) return {};

  return {
    title: loc.seoTitle,
    description: loc.metaDescription,
    alternates: { canonical: `/locations/${loc.slug}` },
  };
}

const HARRIS_DATA_TOOLS = [
  {
    href: "/research/harris-county-district-courts",
    badge: "29 Felony Courts · 174th–497th",
    title: "Harris County District Courts Explorer",
    detail: "Dismissals, median bonds, jury verdicts & deferred rates by court.",
    icon: Gavel,
  },
  {
    href: "/research/harris-county-bail-bond-amounts",
    badge: "393,363 Cases Analyzed",
    title: "Harris County Bail & Bond Amounts",
    detail: "Real bond medians, $100 GOBs, and No-Bond rates across 30 charges.",
    icon: Scale,
  },
  {
    href: "/research/will-my-charge-be-dismissed",
    badge: "100,236 Cases · 31 Offenses",
    title: "Dismissal Rates by Charge",
    detail: "See real dismissal, diversion, and deferred rates before your first reset.",
    icon: BarChart3,
  },
  {
    href: "/research/deferred-adjudication-harris-county",
    badge: "20,000+ Placements Tracked",
    title: "Deferred Adjudication Outcomes",
    detail: "Actual Harris County completion vs. revocation odds by charge.",
    icon: ShieldCheck,
  },
];

export default async function CountyLocationPage({ params }: PageProps) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) notFound();

  const faqSchema = buildFaqSchema(loc.faqs);
  const isHarris = loc.slug === "harris-county";

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE.url },
          {
            name: `${loc.countyName} Courts`,
            url: `${SITE.url}/locations/${loc.slug}`,
          },
        ])}
      />
      {faqSchema && <JsonLd data={faqSchema} />}

      {/* Hero: Bespoke 1873 Obsidian-Brass Engraving Hero for Harris County; Standard Editorial Hero for Montgomery County */}
      {isHarris ? (
        <section className="relative overflow-hidden bg-obsidian py-16 text-ivory sm:py-24">
          {/* Custom Duotone Obsidian & Burnished Brass 1873 Houston Lithograph Backdrop */}
          <Image
            src="/images/houston-1873-obsidian-hero.jpg"
            alt="1873 Houston street grid and Buffalo Bayou rendered in obsidian and burnished brass"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/88 to-obsidian/45" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/60" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav className="font-meta text-[11px] uppercase tracking-[0.16em] text-slate-400">
              <Link href="/" className="hover:text-brass-light">
                Home
              </Link>{" "}
              / <span className="text-brass-light">{loc.countyName}</span>
            </nav>

            <div className="mt-6 grid items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 border border-brass/50 bg-obsidian/80 px-3 py-1.5 font-meta text-[11px] uppercase tracking-[0.16em] text-brass-light backdrop-blur-sm">
                  <Landmark className="h-3.5 w-3.5" />
                  {loc.courthouseName} · {loc.courthouseAddress}
                </div>
                <h1 className="mt-5 font-editorial text-4xl font-medium leading-[1.08] tracking-tight text-ivory sm:text-6xl">
                  {loc.h1}
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                  {loc.heroLead}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={SITE.phoneHref}
                    className="inline-flex items-center gap-2 bg-brass px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian transition hover:bg-brass-light"
                  >
                    <Phone className="h-4 w-4" />
                    Call 24/7: {SITE.phoneDisplay}
                  </a>
                  <Link
                    href="/research/harris-county-district-courts"
                    className="inline-flex items-center gap-2 border border-brass/50 bg-obsidian/70 px-5 py-3.5 font-meta text-xs uppercase tracking-[0.14em] text-ivory backdrop-blur-sm transition hover:border-brass-light hover:text-brass-light"
                  >
                    Look Up Your Court (174th–497th)
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Architectural Courthouse Dossier Card */}
              <div className="lg:col-span-5">
                <div className="border border-brass/35 bg-obsidian/85 p-6 shadow-2xl backdrop-blur-md">
                  <div className="flex items-center justify-between border-b border-white/15 pb-3">
                    <span className="font-meta text-[10px] uppercase tracking-[0.18em] text-brass-light">
                      1201 Franklin · Courthouse Dossier
                    </span>
                    <span className="font-meta text-[10px] uppercase tracking-[0.14em] text-slate-400">
                      Harris County, TX
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <div className="border border-white/10 bg-white/[0.03] p-3.5">
                      <p className="font-editorial text-3xl font-medium text-brass-light">
                        29
                      </p>
                      <p className="mt-1 font-meta text-[10px] uppercase tracking-[0.14em] text-slate-300">
                        Felony District Courts
                      </p>
                    </div>
                    <div className="border border-white/10 bg-white/[0.03] p-3.5">
                      <p className="font-editorial text-3xl font-medium text-brass-light">
                        16
                      </p>
                      <p className="mt-1 font-meta text-[10px] uppercase tracking-[0.14em] text-slate-300">
                        County Criminal Courts
                      </p>
                    </div>
                    <div className="border border-white/10 bg-white/[0.03] p-3.5">
                      <p className="font-editorial text-3xl font-medium text-ivory">
                        10+ Yrs
                      </p>
                      <p className="mt-1 font-meta text-[10px] uppercase tracking-[0.14em] text-slate-300">
                        Harris County DA Tenure
                      </p>
                    </div>
                    <div className="border border-white/10 bg-white/[0.03] p-3.5">
                      <p className="font-editorial text-3xl font-medium text-ivory">
                        5.0 ★
                      </p>
                      <p className="mt-1 font-meta text-[10px] uppercase tracking-[0.14em] text-slate-300">
                        {SITE.googleReviewCount} Google Reviews
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3.5 text-xs text-slate-300">
                    <span>Flat-fee criminal defense · Available 24/7</span>
                    <Link
                      href="/locations/montgomery-county"
                      className="font-meta text-[10px] uppercase tracking-[0.14em] text-brass-light hover:underline"
                    >
                      Montgomery Co. →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-obsidian bg-architectural-grid py-16 text-ivory sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav className="font-meta text-[11px] uppercase tracking-[0.16em] text-slate-400">
              <Link href="/" className="hover:text-brass-light">
                Home
              </Link>{" "}
              / <span className="text-brass-light">{loc.countyName}</span>
            </nav>

            <div className="mt-5 max-w-3xl">
              <div className="inline-flex items-center gap-2 border border-brass/40 bg-obsidian-soft px-3 py-1 font-meta text-[11px] uppercase tracking-[0.16em] text-brass-light">
                <Landmark className="h-3.5 w-3.5" />
                {loc.courthouseName} · {loc.courthouseAddress}
              </div>
              <h1 className="mt-4 font-editorial text-4xl font-medium tracking-tight text-ivory sm:text-5xl">
                {loc.h1}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                {loc.heroLead}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center gap-2 bg-brass px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian hover:bg-brass-light"
                >
                  <Phone className="h-4 w-4" />
                  Call 24/7: {SITE.phoneDisplay}
                </a>
                <Link
                  href="/locations/harris-county"
                  className="font-meta text-xs uppercase tracking-[0.14em] text-slate-300 hover:text-brass-light"
                >
                  Also Serving Harris County →
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Bespoke Interactive 1873 Houston Archival Map Band (Harris County Only) */}
      {isHarris && <HarrisCountyMapShowcase />}

      {/* Content + Sticky Form */}
      <section className="bg-alabaster py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {/* Local Courtroom Advantage — paired with 1873 Engraved Houston Emblem on Harris County */}
              {isHarris ? (
                <div className="border border-slate-line bg-ivory shadow-sm">
                  <div className="grid items-center gap-6 p-6 sm:grid-cols-12 sm:p-8">
                    <div className="sm:col-span-7">
                      <div className="flex items-center gap-2 font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
                        <Scale className="h-4 w-4" />
                        Local Courtroom Advantage
                      </div>
                      <h2 className="mt-2 font-editorial text-2xl font-medium text-ink sm:text-3xl">
                        Over a Decade Inside 1201 Franklin Street
                      </h2>
                      <p className="mt-3 text-base leading-relaxed text-ink-muted">
                        {loc.insiderAdvantage}
                      </p>
                    </div>
                    <div className="sm:col-span-5">
                      <div className="border border-slate-line bg-alabaster p-2.5">
                        <div className="relative aspect-[16/9] w-full overflow-hidden">
                          <Image
                            src="/images/houston-1873-courthouse-emblem.jpg"
                            alt="1873 Houston, Texas archival emblem engraving by Augustus Koch"
                            fill
                            sizes="(max-width: 640px) 100vw, 280px"
                            className="object-contain"
                          />
                        </div>
                        <p className="mt-2 text-center font-meta text-[9px] uppercase tracking-[0.16em] text-ink-muted">
                          Historic Houston Cartouche · 1873
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="border-l-4 border-brass bg-ivory p-6 shadow-sm">
                  <div className="flex items-center gap-2 font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
                    <Scale className="h-4 w-4" />
                    Local Courtroom Advantage
                  </div>
                  <p className="mt-3 text-base leading-relaxed text-ink">
                    {loc.insiderAdvantage}
                  </p>
                </div>
              )}

              {/* Original Harris County Court Data Tools Grid (Harris County Only) */}
              {isHarris && (
                <div className="mt-12">
                  <div className="flex flex-wrap items-end justify-between gap-2">
                    <div>
                      <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
                        Original District Clerk Research
                      </span>
                      <h2 className="mt-1 font-editorial text-3xl font-medium text-ink">
                        Real Harris County Court Data Tools
                      </h2>
                    </div>
                    <Link
                      href="/research"
                      className="font-meta text-xs uppercase tracking-[0.14em] text-brass-dark hover:underline"
                    >
                      View All 18 Tools →
                    </Link>
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {HARRIS_DATA_TOOLS.map((tool) => {
                      const Icon = tool.icon;
                      return (
                        <Link
                          key={tool.href}
                          href={tool.href}
                          className="group border border-slate-line bg-ivory p-5 transition hover:border-brass-dark"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-meta text-[10px] uppercase tracking-[0.14em] text-brass-dark">
                              {tool.badge}
                            </span>
                            <Icon className="h-4 w-4 text-brass-dark" />
                          </div>
                          <h3 className="mt-2 font-editorial text-xl font-medium text-ink group-hover:text-brass-dark">
                            {tool.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                            {tool.detail}
                          </p>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              <h2 className="mt-12 font-editorial text-3xl font-medium text-ink">
                Navigating {loc.countyName} Criminal Courts
              </h2>
              <div className="mt-6 space-y-4">
                {loc.localInsights.map((ins, i) => (
                  <div key={i} className="border border-slate-line bg-ivory p-6">
                    <h3 className="font-editorial text-2xl font-medium text-ink">
                      {ins.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {ins.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Courts & Communities */}
              <div className="mt-12 grid gap-6 sm:grid-cols-2">
                <div className="border border-slate-line bg-ivory p-6">
                  <h3 className="font-meta text-xs uppercase tracking-[0.16em] text-brass-dark">
                    Courts We Appear In
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                    {loc.courtList.map((court) => (
                      <li key={court} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-dark" />
                        <span>{court}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border border-slate-line bg-ivory p-6">
                  <h3 className="font-meta text-xs uppercase tracking-[0.16em] text-brass-dark">
                    Communities Served
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {loc.citiesCovered.map((city) => (
                      <span
                        key={city}
                        className="inline-flex items-center gap-1 border border-slate-line bg-alabaster px-2.5 py-1 font-meta text-[11px] text-ink"
                      >
                        <MapPin className="h-3 w-3 text-brass-dark" />
                        {city}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Core Practice Links */}
              <div className="mt-12">
                <h2 className="font-editorial text-3xl font-medium text-ink">
                  Charges We Defend in {loc.countyName}
                </h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {PRACTICE_AREAS.slice(0, 8).map((area) => (
                    <Link
                      key={area.slug}
                      href={`/criminal-defense/${area.slug}`}
                      className="group flex items-center justify-between border border-slate-line bg-ivory px-4 py-3.5 transition-colors hover:border-brass-dark"
                    >
                      <span className="font-medium text-ink group-hover:text-brass-dark">
                        {area.title}
                      </span>
                      <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-brass-dark" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* FAQs */}
              <div className="mt-12">
                <h2 className="font-editorial text-3xl font-medium text-ink">
                  {loc.countyName} Criminal Defense FAQs
                </h2>
                <div className="mt-5">
                  <FaqAccordion items={loc.faqs} />
                </div>
              </div>
            </div>

            <aside className="lg:sticky lg:top-24 lg:col-span-4">
              <ConsultationForm
                variant="light"
                compact
                heading={`${loc.countyName} Case Review`}
                subheading="Speak directly with Attorney Aaron Chapman — 24/7 phone, video, or in-person by appointment."
              />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
