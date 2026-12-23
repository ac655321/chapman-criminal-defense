import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  MessageSquare,
  Clock,
  MapPin,
  ShieldCheck,
  Video,
  CheckCircle2,
} from "lucide-react";
import { SITE } from "@/lib/site";
import { ConsultationForm } from "@/components/ConsultationForm";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Contact Aaron Chapman Law | 24/7 Houston Criminal Defense Consultation",
  description:
    "Request a confidential case review with former Harris County Chief Prosecutor Aaron Chapman. Call or text (936) 463-8641 24/7. Serving Houston, Harris County, and Montgomery County.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: SITE.url },
          { name: "Contact", url: `${SITE.url}/contact` },
        ])}
      />

      {/* Dark Hero */}
      <section className="bg-obsidian bg-architectural-grid py-16 text-ivory sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="font-meta text-[11px] uppercase tracking-[0.16em] text-slate-400">
            <Link href="/" className="hover:text-brass-light">
              Home
            </Link>{" "}
            / <span className="text-brass-light">Contact</span>
          </nav>

          <h1 className="mt-5 max-w-3xl font-editorial text-4xl font-medium tracking-tight text-ivory sm:text-5xl">
            Request a Confidential Criminal Defense Consultation
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Whether you were just arrested, received a call from an
            investigator, or have an upcoming Harris or Montgomery County court
            date, you can reach Attorney Aaron Chapman directly—24 hours a day.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="bg-alabaster py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            {/* Left: Direct Channels & What Happens Next */}
            <div className="space-y-8 lg:col-span-5">
              <div className="border border-slate-line bg-ivory p-6 sm:p-7">
                <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
                  Direct 24/7 Defense Line
                </span>
                <div className="mt-4 space-y-5">
                  <a
                    href={SITE.phoneHref}
                    className="flex items-start gap-3.5 group"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-obsidian text-brass">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-editorial text-2xl font-medium text-ink group-hover:text-brass-dark">
                        {SITE.phoneDisplay}
                      </div>
                      <div className="text-xs text-ink-muted">
                        Call 24/7 for urgent arrests, bonds, or warrants
                      </div>
                    </div>
                  </a>

                  <a
                    href={SITE.smsHref}
                    className="flex items-start gap-3.5 group"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-slate-line bg-alabaster text-brass-dark">
                      <MessageSquare className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-ink group-hover:text-brass-dark">
                        Send a Discreet Text Message
                      </div>
                      <div className="text-xs text-ink-muted">
                        Convenient if you are at work or cannot speak aloud
                      </div>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5 border-t border-slate-line pt-5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brass-dark" />
                    <div className="text-sm">
                      <div className="font-semibold text-ink">
                        Houston, TX — Serving Harris &amp; Montgomery Counties
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                        In-person meetings available by appointment across the
                        Houston metro, alongside secure phone and video
                        consultations 24/7.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Video className="mt-0.5 h-5 w-5 shrink-0 text-brass-dark" />
                    <div className="text-sm">
                      <div className="font-semibold text-ink">
                        Phone, Zoom &amp; In-Person Consultations
                      </div>
                      <p className="mt-1 text-xs text-ink-muted">
                        Speak directly with Aaron Chapman—never screened away to
                        a call center.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brass-dark" />
                    <div className="text-sm">
                      <div className="font-semibold text-ink">
                        Open 24 Hours · Predictable Flat Fees
                      </div>
                      <p className="mt-1 text-xs text-ink-muted">
                        Transparent flat-fee pricing discussed clearly during
                        your consultation.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* What Happens After You Reach Out */}
              <div className="border border-slate-line bg-parchment p-6 sm:p-7">
                <div className="flex items-center gap-2 font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
                  <ShieldCheck className="h-4 w-4" />
                  What Happens Next
                </div>
                <ol className="mt-4 space-y-4 text-sm text-ink-muted">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-dark" />
                    <span>
                      <strong className="text-ink">1. Direct Review:</strong>{" "}
                      Aaron Chapman reviews your charge, county, and immediate
                      deadlines (such as MOEP terms or the 15-day DWI ALR window).
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-dark" />
                    <span>
                      <strong className="text-ink">2. Honest Assessment:</strong>{" "}
                      You get straightforward answers about your statutory
                      exposure and concrete defense options—no scare tactics.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-dark" />
                    <span>
                      <strong className="text-ink">3. Clear Flat-Fee Quote:</strong>{" "}
                      You receive a clear, upfront flat fee so you can decide
                      with zero pressure or hidden hourly surprises.
                    </span>
                  </li>
                </ol>
              </div>
            </div>

            {/* Right: Main Consultation Form */}
            <div className="lg:col-span-7">
              <ConsultationForm
                variant="light"
                heading="Tell Us About Your Case"
                subheading="Fill out the brief form below for a prompt, confidential response from Attorney Aaron Chapman."
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
