import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Star,
  ShieldCheck,
  ArrowRight,
  Scale,
  Clock,
  Landmark,
  Briefcase,
  FileText,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { SITE } from "@/lib/site";
import { PRACTICE_AREAS } from "@/data/practice-areas";
import { COUNTY_LOCATIONS } from "@/data/locations";
import { getAllGuides } from "@/lib/guides";
import { ConsultationForm } from "@/components/ConsultationForm";
import { ProsecutorPlaybook } from "@/components/ProsecutorPlaybook";
import { TexasDefenseExplorer } from "@/components/TexasDefenseExplorer";
import { ReviewsShowcase } from "@/components/ReviewsShowcase";
import { AttorneyPortrait } from "@/components/AttorneyPortrait";

export default function HomePage() {
  const guides = getAllGuides().slice(0, 3);

  return (
    <>
      {/* 1. EDITORIAL DARK ARCHITECTURAL HERO */}
      <section className="relative overflow-hidden bg-obsidian text-ivory">
        {/* Background Fine-Art Courthouse Dusk Photography */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-houston-dusk.jpg"
            alt="Downtown Houston twilight architectural courthouse backdrop"
            fill
            priority
            className="object-cover object-center opacity-45"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/92 to-obsidian/68" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/40" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Hero Left: Authority Headline & Dual CTAs */}
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-3 border border-brass/35 bg-obsidian-soft/80 px-3.5 py-1.5 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-brass" />
                <span className="font-meta text-[11px] uppercase tracking-[0.2em] text-brass-light">
                  Houston Criminal Defense · Harris &amp; Montgomery Counties
                </span>
              </div>

              <h1 className="mt-6 font-editorial text-4xl font-medium leading-[1.08] tracking-tight text-ivory sm:text-6xl">
                Former Harris County Chief Prosecutor.{" "}
                <span className="italic text-brass-light">
                  Now Defending You.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                When your freedom, record, and future are on the line, experience
                inside the prosecution makes the difference. Attorney{" "}
                <strong className="font-semibold text-ivory">
                  Aaron Chapman
                </strong>{" "}
                brings NYU Law training, commercial litigation background at Susman Godfrey, and{" "}
                <strong className="font-semibold text-ivory">
                  10+ years as a Harris County prosecutor
                </strong>{" "}
                to defend misdemeanors, high-stakes felonies, DWI, domestic
                violence, and white-collar allegations.
              </p>

              {/* Urgent Conversion CTAs */}
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 bg-brass px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian transition-colors hover:bg-brass-light"
                >
                  <Phone className="h-4 w-4" />
                  Call 24/7: {SITE.phoneDisplay}
                </a>
                <Link
                  href="/criminal-defense"
                  className="inline-flex items-center justify-center gap-2 border border-obsidian-border bg-obsidian-soft/80 px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:border-brass/70 hover:text-brass-light"
                >
                  Explore Practice Areas
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Instant Social Proof & Flat Fee Signals */}
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-obsidian-border/80 pt-7">
                <a
                  href={SITE.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3"
                >
                  <div className="flex items-center gap-0.5 text-brass">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-brass" />
                    ))}
                  </div>
                  <div className="text-xs">
                    <span className="font-semibold text-ivory group-hover:text-brass-light">
                      5.0 Rating
                    </span>{" "}
                    <span className="text-slate-400">
                      ({SITE.googleReviewCount} Google Reviews)
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <ShieldCheck className="h-4 w-4 text-brass" />
                  <span>Predictable Flat-Fee Defense</span>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <Clock className="h-4 w-4 text-brass" />
                  <span>24/7 Direct Attorney Access</span>
                </div>
              </div>
            </div>

            {/* Hero Right: Above-the-Fold Low-Friction Confidential Review */}
            <div className="lg:col-span-5">
              <ConsultationForm
                variant="dark"
                compact
                heading="Confidential Case Review"
                subheading="Tell us what you are facing. Direct review by Attorney Aaron Chapman — no obligation."
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. HARD CREDENTIAL & PEDIGREE PROOF BAR */}
      <section className="border-b border-slate-line bg-ivory">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
            {[
              { label: "Law School", value: "NYU School of Law" },
              { label: "Prosecution", value: "10+ Yrs Harris County DA" },
              { label: "Leadership", value: "Former Chief Prosecutor" },
              { label: "Litigation", value: "Susman Godfrey L.L.P." },
              { label: "Client Rating", value: "5.0★ (29 Google Reviews)" },
              { label: "Pricing", value: "Transparent Flat Fees" },
            ].map((cred) => (
              <div key={cred.label} className="border-l border-brass/50 pl-3.5">
                <div className="font-meta text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  {cred.label}
                </div>
                <div className="mt-1 font-editorial text-base font-semibold text-ink">
                  {cred.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRACTICE AREAS BENTO GRID (ALL 12 LINKED PILLAR PAGES) */}
      <section className="bg-alabaster py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="font-meta text-xs uppercase tracking-[0.22em] text-brass-dark">
                Texas Misdemeanor &amp; Felony Defense
              </span>
              <h2 className="mt-3 font-editorial text-3xl font-medium tracking-tight text-ink sm:text-5xl">
                Focused Representation Across Every Criminal Charge
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                From first-offense DWI and domestic violence arrests to
                first-degree felony indictments and high-stakes financial
                investigations, every case receives courtroom-ready strategy.
              </p>
            </div>
            <Link
              href="/criminal-defense"
              className="inline-flex items-center gap-2 font-meta text-xs uppercase tracking-[0.16em] text-brass-dark hover:text-obsidian"
            >
              View All 12 Defense Areas
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Primary Featured Practice Cards */}
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PRACTICE_AREAS.slice(0, 6).map((area) => (
              <Link
                key={area.slug}
                href={`/criminal-defense/${area.slug}`}
                className="group flex flex-col justify-between border border-slate-line bg-ivory p-7 transition-all hover:-translate-y-0.5 hover:border-brass-dark hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-meta text-[10px] uppercase tracking-[0.16em] text-brass-dark">
                      {area.statuteBadge}
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-brass-dark" />
                  </div>
                  <h3 className="mt-4 font-editorial text-2xl font-medium text-ink group-hover:text-obsidian">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {area.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-line pt-4 font-meta text-[11px] uppercase tracking-[0.14em] text-obsidian group-hover:text-brass-dark">
                  Defense Strategy &amp; Penalties →
                </div>
              </Link>
            ))}
          </div>

          {/* Secondary Compact Strip for Remaining 6 Practice Areas */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PRACTICE_AREAS.slice(6).map((area) => (
              <Link
                key={area.slug}
                href={`/criminal-defense/${area.slug}`}
                className="group flex items-center justify-between border border-slate-line bg-parchment/60 px-5 py-4 transition-colors hover:border-brass-dark hover:bg-ivory"
              >
                <div>
                  <div className="font-editorial text-lg font-medium text-ink">
                    {area.title}
                  </div>
                  <div className="font-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    {area.statuteBadge}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-brass-dark" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE UNIQUE MODULE: INSIDE THE PROSECUTOR'S PLAYBOOK */}
      <ProsecutorPlaybook />

      {/* 5. MEET ATTORNEY AARON CHAPMAN + WHY CHOOSE US */}
      <section className="bg-alabaster py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            {/* Portrait Column */}
            <div className="lg:col-span-5">
              <AttorneyPortrait />
            </div>

            {/* Editorial Bio & Pillars Column */}
            <div className="lg:col-span-7">
              <span className="font-meta text-xs uppercase tracking-[0.22em] text-brass-dark">
                Meet Your Defense Counsel
              </span>
              <h2 className="mt-3 font-editorial text-3xl font-medium tracking-tight text-ink sm:text-5xl">
                Elite Trial Credentials. Direct Personal Advocacy.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-muted">
                When you hire Aaron Chapman Law, your case is not handed off to
                a junior associate or a high-volume plea mill. You work directly
                with a graduate of{" "}
                <strong className="text-ink">
                  New York University School of Law
                </strong>{" "}
                who honed high-stakes litigation skills at{" "}
                <strong className="text-ink">Susman Godfrey L.L.P.</strong>{" "}
                before spending over a decade as a prosecutor and{" "}
                <strong className="text-ink">
                  Chief Prosecutor in the Harris County District Attorney&apos;s
                  Office
                </strong>
                .
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Aaron has tried cases ranging from DWIs, assaults, and narcotics
                to murders, sexual assaults, organized crime rings, and complex
                financial fraud—and led the Harris County Financial Crimes,
                Public Corruption, and Child Abuse divisions. Today, he puts
                that entire insider playbook squarely on your side.
              </p>

              {/* 4 Value Pillars */}
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {[
                  {
                    icon: Scale,
                    title: "Former Felony Chief Prosecutor",
                    desc: "Over a decade inside the Harris County DA's Office—knowing how prosecutors value evidence, Grand Jury packets, and jury trials.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Predictable Flat-Fee Defense",
                    desc: "Transparent flat-fee representation agreed upfront—so you never hesitate to call or ask a question out of fear of hourly billing.",
                  },
                  {
                    icon: Clock,
                    title: "Available 24/7 — Direct Access",
                    desc: "Arrests don't wait for business hours. Reach Attorney Chapman by phone, text, or secure video consultation day or night.",
                  },
                  {
                    icon: Briefcase,
                    title: "Trial-Ready From Day One",
                    desc: "Prosecutors recognize which defense attorneys are prepared to pick a jury—and that leverage produces dismissals and better outcomes.",
                  },
                ].map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="border border-slate-line bg-ivory p-5"
                    >
                      <Icon className="h-5 w-5 text-brass-dark" />
                      <h3 className="mt-3 font-editorial text-xl font-medium text-ink">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {pillar.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 bg-obsidian px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-brass hover:text-obsidian"
                >
                  Read Full Attorney Biography
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center gap-2 border border-slate-line bg-ivory px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-brass-dark"
                >
                  <Phone className="h-4 w-4 text-brass-dark" />
                  Speak Directly With Aaron
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. DISCREET WHITE-COLLAR & PRE-INDICTMENT SPOTLIGHT */}
      <section className="border-y border-obsidian-border bg-obsidian-soft py-16 text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 border border-brass/30 bg-obsidian p-8 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="font-meta text-xs uppercase tracking-[0.2em] text-brass-light">
                Discreet Pre-Indictment &amp; Executive Defense
              </span>
              <h2 className="mt-3 font-editorial text-3xl font-medium text-ivory sm:text-4xl">
                Contacted by an Investigator or Facing Financial Crime Allegations?
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                As the former{" "}
                <strong className="text-ivory">
                  Chief Prosecutor of Financial Crimes &amp; Public Corruption
                </strong>{" "}
                in Harris County and a former{" "}
                <strong className="text-ivory">Susman Godfrey</strong> commercial
                litigator, Aaron Chapman represents executives, physicians,
                business owners, and public officials quietly before charges are
                ever filed.
              </p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-300">
                {[
                  "Fraud & Embezzlement",
                  "Public Corruption & Bribery",
                  "Grand Jury Subpoenas",
                  "Computer & Wire Fraud",
                ].map((tag) => (
                  <span key={tag} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-brass" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <Link
                href="/criminal-defense/white-collar-crimes"
                className="inline-flex w-full items-center justify-center gap-2 bg-brass px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian transition-colors hover:bg-brass-light lg:w-auto"
              >
                White-Collar Defense
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SITE.phoneHref}
                className="font-meta text-xs text-slate-300 hover:text-brass-light"
              >
                Confidential Line: {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE TEXAS CRIMINAL PROCESS & PENALTY EXPLORER */}
      <TexasDefenseExplorer />

      {/* 8. VERIFIED 5.0★ GOOGLE REVIEWS SHOWCASE */}
      <ReviewsShowcase />

      {/* 9. LOCAL COURTS SERVED (HARRIS & MONTGOMERY COUNTIES) */}
      <section className="border-t border-slate-line bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-meta text-xs uppercase tracking-[0.22em] text-brass-dark">
              Local Courtroom Representation
            </span>
            <h2 className="mt-3 font-editorial text-3xl font-medium tracking-tight text-ink sm:text-5xl">
              Defending Clients Across Harris &amp; Montgomery Counties
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Every Texas county operates differently. We appear regularly across
              Houston and Conroe criminal courts—and offer convenient 24/7
              virtual and in-person (by appointment) consultations across the
              greater Houston metro.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {COUNTY_LOCATIONS.map((loc) => (
              <div
                key={loc.slug}
                className="flex flex-col justify-between border border-slate-line bg-alabaster p-7 sm:p-8"
              >
                <div>
                  <div className="flex items-center gap-2 font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
                    <Landmark className="h-4 w-4" />
                    {loc.courthouseName}
                  </div>
                  <h3 className="mt-3 font-editorial text-3xl font-medium text-ink">
                    {loc.countyName} Criminal Courts
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {loc.heroLead}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {loc.citiesCovered.slice(0, 6).map((city) => (
                      <span
                        key={city}
                        className="inline-flex items-center gap-1 border border-slate-line bg-ivory px-2.5 py-1 font-meta text-[10px] uppercase tracking-[0.1em] text-ink-muted"
                      >
                        <MapPin className="h-3 w-3 text-brass-dark" />
                        {city}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-line pt-5">
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="inline-flex items-center gap-2 font-meta text-xs uppercase tracking-[0.14em] text-obsidian hover:text-brass-dark"
                  >
                    Explore {loc.countyName} Court Guide
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9B. ORIGINAL HARRIS COUNTY COURT DATA & LEGAL RESEARCH */}
      <section className="border-t border-obsidian-border bg-obsidian bg-architectural-grid py-20 text-ivory sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="font-meta text-xs uppercase tracking-[0.22em] text-brass-light">
                Original Harris County Court Data
              </span>
              <h2 className="mt-3 font-editorial text-3xl font-medium tracking-tight text-ivory sm:text-5xl">
                Real Houston Case Numbers—Not Guesswork
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                We analyze hundreds of thousands of public Harris County
                District Clerk records and Texas OCA reports so you can see real
                dismissal odds, DWI timelines, and jury acquittal rates.
              </p>
            </div>
            <Link
              href="/research"
              className="inline-flex shrink-0 items-center gap-2 font-meta text-xs uppercase tracking-[0.16em] text-brass-light hover:underline"
            >
              Explore All 18 Data Tools
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                stat: "47%",
                label: "Cases Dismissed (2024)",
                title: "Will My Charge Be Dismissed?",
                sub: "Interactive lookup across 31 charges & 100,236 cases",
                href: "/research/will-my-charge-be-dismissed",
              },
              {
                stat: "73%",
                label: "Misdemeanor AFV Dismissed",
                title: "Can Family Violence Charges Be Dropped?",
                sub: "Real 6,173-case survival data & 2025 MOEP rules",
                href: "/research/assault-family-violence-dropped",
              },
              {
                stat: "56.6%",
                label: "Misdemeanor Jury Not Guilty",
                title: "Harris County Jury Trial Data",
                sub: "Official 2022–2025 Texas OCA verdict & sentencing trends",
                href: "/research/harris-county-jury-trials",
              },
              {
                stat: "7.6 mo",
                label: "Median DWI Resolution",
                title: "Harris County DWI Outcomes & Timing",
                sub: "48,942 DWI filings + 42% DWI jury acquittal rate",
                href: "/research/harris-county-dwi-outcomes",
              },
            ].map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="group flex flex-col justify-between border border-obsidian-border bg-obsidian-soft/90 p-6 transition-all hover:border-brass"
              >
                <div>
                  <div className="font-editorial text-4xl font-semibold text-brass-light">
                    {card.stat}
                  </div>
                  <div className="mt-1 font-meta text-[10px] uppercase tracking-[0.14em] text-slate-400">
                    {card.label}
                  </div>
                  <h3 className="mt-4 font-editorial text-xl font-medium text-ivory group-hover:text-brass-light">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {card.sub}
                  </p>
                </div>
                <div className="mt-5 font-meta text-[11px] uppercase tracking-[0.14em] text-brass-light">
                  Explore Data →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. LATEST HOUSTON LEGAL GUIDES (MDX DAILY PUBLISHING ENGINE) */}
      <section className="border-t border-slate-line bg-alabaster py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-meta text-xs uppercase tracking-[0.22em] text-brass-dark">
                Texas Criminal Law Insights
              </span>
              <h2 className="mt-3 font-editorial text-3xl font-medium tracking-tight text-ink sm:text-5xl">
                Houston Legal Guides &amp; Defense Briefings
              </h2>
            </div>
            <Link
              href="/guides"
              className="inline-flex items-center gap-2 font-meta text-xs uppercase tracking-[0.16em] text-brass-dark hover:text-obsidian"
            >
              Browse All Guides
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="group flex flex-col justify-between border border-slate-line bg-ivory p-6 transition-all hover:border-brass-dark"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-meta text-[10px] uppercase tracking-[0.14em] text-brass-dark">
                    <span>{guide.category}</span>
                    <span className="text-ink-muted">{guide.readingTime}</span>
                  </div>
                  <h3 className="mt-3 font-editorial text-2xl font-medium leading-snug text-ink group-hover:text-obsidian">
                    {guide.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {guide.description}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-slate-line pt-4">
                  <span className="inline-flex items-center gap-1.5 font-meta text-[10px] text-ink-muted">
                    <FileText className="h-3.5 w-3.5 text-brass-dark" />
                    {guide.statute}
                  </span>
                  <span className="font-meta text-[11px] uppercase tracking-[0.12em] text-brass-dark">
                    Read →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FINAL HIGH-URGENCY CTA BAND */}
      <section className="bg-obsidian py-20 text-ivory">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="font-meta text-xs uppercase tracking-[0.22em] text-brass-light">
            Protect Your Rights Immediately
          </span>
          <h2 className="mt-4 font-editorial text-3xl font-medium tracking-tight text-ivory sm:text-5xl">
            Every Hour Matters After an Arrest or Investigation.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Speak directly with former Harris County Chief Prosecutor Aaron
            Chapman. Confidential consultations are available 24/7 by phone,
            video, or in-person by appointment across Harris and Montgomery
            Counties.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 bg-brass px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian transition-colors hover:bg-brass-light"
            >
              <Phone className="h-4 w-4" />
              Call 24/7: {SITE.phoneDisplay}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-obsidian-border bg-obsidian-soft px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:border-brass"
            >
              Request Confidential Case Review
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
