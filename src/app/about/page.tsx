import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  GraduationCap,
  Landmark,
  Briefcase,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { SITE } from "@/lib/site";
import { AttorneyPortrait } from "@/components/AttorneyPortrait";
import { ConsultationForm } from "@/components/ConsultationForm";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "About Attorney Aaron Chapman | Former Harris County Chief Prosecutor",
  description:
    "Meet Houston criminal defense lawyer Aaron Chapman—NYU School of Law graduate, former Susman Godfrey litigator, and 10+ year Harris County Chief Prosecutor defending Harris & Montgomery Counties.",
  alternates: { canonical: "/about" },
};

const CAREER_TIMELINE = [
  {
    icon: GraduationCap,
    era: "Legal Foundation",
    title: "New York University School of Law (J.D.)",
    detail:
      "Trained at one of the nation's premier law schools, building rigorous statutory analysis, constitutional advocacy, and courtroom writing fundamentals. Admitted to the State Bar of Texas in 2011 (Bar Card #24079788).",
  },
  {
    icon: Briefcase,
    era: "Complex Commercial Litigation",
    title: "Susman Godfrey L.L.P.",
    detail:
      "Practiced complex patent and commercial contract litigation at Susman Godfrey L.L.P.—honing document-heavy case analysis, rigorous legal research, and precision brief writing.",
  },
  {
    icon: Landmark,
    era: "10+ Years Inside the Prosecution",
    title: "Chief Prosecutor — Harris County District Attorney's Office",
    detail:
      "Served over a decade in the Harris County DA's Office, rising to Chief Prosecutor across multiple Felony District Courts as well as the Financial Crimes, Public Corruption, and Child Abuse divisions. Tried cases ranging from DWIs, narcotics, and assaults to organized crime, sexual assaults, and murders.",
  },
  {
    icon: ShieldCheck,
    era: "Dedicated Defense Counsel",
    title: "Founder — Aaron Chapman Law, PLLC",
    detail:
      "Founded Aaron Chapman Law to give individuals and families across Harris and Montgomery Counties direct, flat-fee access to a former chief prosecutor—combining elite courtroom preparation with calm, responsive client service.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "About Aaron Chapman", url: `${SITE.url}/about` },
        ])}
      />

      {/* Dark Hero */}
      <section className="bg-obsidian bg-architectural-grid py-16 text-ivory sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="font-meta text-[11px] uppercase tracking-[0.16em] text-slate-400">
            <Link href="/" className="hover:text-brass-light">
              Home
            </Link>{" "}
            / <span className="text-brass-light">About Aaron Chapman</span>
          </nav>

          <h1 className="mt-5 max-w-4xl font-editorial text-4xl font-medium leading-tight tracking-tight text-ivory sm:text-6xl">
            Attorney Aaron Chapman — Former Harris County Chief Prosecutor
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Over a decade prosecuting Houston&apos;s toughest felony dockets,
            trained at NYU School of Law and Susman Godfrey L.L.P.—now dedicated
            exclusively to defending your liberty, record, and future.
          </p>
        </div>
      </section>

      {/* Main Story + Portrait */}
      <section className="bg-alabaster py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <AttorneyPortrait />
              <div className="mt-6 border border-slate-line bg-ivory p-6">
                <div className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
                  Verified Credentials
                </div>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-slate-line pb-2">
                    <dt className="text-ink-muted">State Bar of Texas</dt>
                    <dd className="font-meta font-medium text-ink">
                      #{SITE.barNumber} (Admitted {SITE.barAdmissionYear})
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-slate-line pb-2">
                    <dt className="text-ink-muted">Education</dt>
                    <dd className="font-medium text-ink">
                      NYU School of Law (J.D.)
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-slate-line pb-2">
                    <dt className="text-ink-muted">Former Prosecutor</dt>
                    <dd className="font-medium text-ink">
                      Harris County DA&apos;s Office (10+ Yrs)
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-slate-line pb-2">
                    <dt className="text-ink-muted">Prior Firm</dt>
                    <dd className="font-medium text-ink">
                      Susman Godfrey L.L.P.
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink-muted">Primary Courts</dt>
                    <dd className="font-medium text-ink">
                      Harris &amp; Montgomery Counties
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="font-meta text-xs uppercase tracking-[0.2em] text-brass-dark">
                Why Insider Experience Changes Outcomes
              </span>
              <h2 className="mt-3 font-editorial text-3xl font-medium text-ink sm:text-4xl">
                Knowing How the State Thinks—Before They Make Their Move
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted">
                <p>
                  Criminal prosecutions are rarely won by chance. Every charging
                  decision, Grand Jury presentation, bond request, and plea
                  offer inside the Harris County or Montgomery County District
                  Attorney&apos;s Office follows internal criteria—how strong
                  the body-cam video looks, whether a witness will actually
                  appear at trial, whether a search survives a suppression
                  motion, and whether opposing counsel is truly willing to pick
                  a jury.
                </p>
                <p>
                  Because Aaron Chapman spent more than a decade on the other
                  side of the courtroom—serving as Chief Prosecutor in felony
                  district courts as well as the specialized Financial Crimes,
                  Public Corruption, and Child Abuse divisions—he evaluates your
                  case with a prosecutor&apos;s x-ray vision. He spots fatal
                  weaknesses in the State&apos;s file early and uses them to
                  press for Grand Jury no-bills, outright dismissals, or winning
                  trial verdicts.
                </p>
                <p>
                  Just as importantly, Aaron founded{" "}
                  <strong className="text-ink">Aaron Chapman Law, PLLC</strong>{" "}
                  around direct client respect: transparent{" "}
                  <strong className="text-ink">flat-fee representation</strong>,
                  straightforward honest advice, and 24/7 accessibility so you
                  are never left wondering what happens next.
                </p>
              </div>

              {/* Career Timeline */}
              <div className="mt-12 space-y-5">
                {CAREER_TIMELINE.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="border border-slate-line bg-ivory p-6"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-obsidian text-brass">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
                            {item.era}
                          </span>
                          <h3 className="mt-1 font-editorial text-2xl font-medium text-ink">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center gap-2 bg-obsidian px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-brass hover:text-obsidian"
                >
                  <Phone className="h-4 w-4" />
                  Call Aaron: {SITE.phoneDisplay}
                </a>
                <Link
                  href="/criminal-defense"
                  className="inline-flex items-center gap-2 border border-slate-line bg-ivory px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink hover:border-brass-dark"
                >
                  Explore Practice Areas
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Consultation Band */}
      <section className="border-t border-slate-line bg-parchment py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <ConsultationForm
            variant="light"
            heading="Schedule a Confidential Consultation With Aaron Chapman"
            subheading="Available 24/7 by phone, secure video, or in-person by appointment across Harris & Montgomery Counties."
          />
        </div>
      </section>
    </>
  );
}
