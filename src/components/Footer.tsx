import Link from "next/link";
import Image from "next/image";
import { Phone, Clock, MapPin, Star, ExternalLink, Shield } from "lucide-react";
import { SITE } from "@/lib/site";
import { PRACTICE_AREAS } from "@/data/practice-areas";

export function Footer() {
  return (
    <footer className="border-t border-obsidian-border bg-obsidian pb-24 text-slate-300 lg:pb-12">
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand & Credentials Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <Image
                src="/images/ac-law-logo.png"
                alt="Aaron Chapman Law — Criminal Defense Attorney"
                width={300}
                height={104}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <div className="mt-2 font-meta text-[10px] uppercase tracking-[0.2em] text-brass-light">
              Former Harris County Chief Prosecutor
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-400">
              Dedicated criminal defense representation across Houston, Harris
              County, and Montgomery County. Backed by NYU School of Law, over a
              decade as a Harris County prosecutor, and commercial litigation
              experience at Susman Godfrey L.L.P.
            </p>

            {/* Verified Google Rating Pill */}
            <a
              href={SITE.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-3 border border-obsidian-border bg-obsidian-soft px-4 py-2.5 transition-colors hover:border-brass/60"
            >
              <div className="flex items-center gap-0.5 text-brass">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-brass" />
                ))}
              </div>
              <span className="text-xs font-medium text-ivory">
                5.0 Rating ({SITE.googleReviewCount} Google Reviews)
              </span>
              <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
            </a>
          </div>

          {/* Practice Areas */}
          <div className="lg:col-span-3">
            <h3 className="font-meta text-xs uppercase tracking-[0.18em] text-brass-light">
              Defense Practice Areas
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRACTICE_AREAS.slice(0, 8).map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/criminal-defense/${area.slug}`}
                    className="text-slate-300 transition-colors hover:text-brass-light"
                  >
                    {area.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/criminal-defense"
                  className="font-medium text-brass-light hover:underline"
                >
                  View All 12 Practice Areas →
                </Link>
              </li>
            </ul>
          </div>

          {/* Firm & Local Jurisdictions */}
          <div className="lg:col-span-2">
            <h3 className="font-meta text-xs uppercase tracking-[0.18em] text-brass-light">
              Firm &amp; Courts
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-slate-300 transition-colors hover:text-brass-light"
                >
                  About Aaron Chapman
                </Link>
              </li>
              <li>
                <Link
                  href="/locations/harris-county"
                  className="text-slate-300 transition-colors hover:text-brass-light"
                >
                  Harris County Courts
                </Link>
              </li>
              <li>
                <Link
                  href="/locations/montgomery-county"
                  className="text-slate-300 transition-colors hover:text-brass-light"
                >
                  Montgomery County Courts
                </Link>
              </li>
              <li>
                <Link
                  href="/research"
                  className="text-slate-300 transition-colors hover:text-brass-light"
                >
                  Harris County Court Data
                </Link>
              </li>
              <li>
                <Link
                  href="/research/harris-county-bail-bond-amounts"
                  className="text-slate-300 transition-colors hover:text-brass-light"
                >
                  Harris County Bail &amp; Bonds
                </Link>
              </li>
              <li>
                <Link
                  href="/research/will-my-charge-be-dismissed"
                  className="text-slate-300 transition-colors hover:text-brass-light"
                >
                  Dismissal Rate Data
                </Link>
              </li>
              <li>
                <Link
                  href="/guides"
                  className="text-slate-300 transition-colors hover:text-brass-light"
                >
                  Texas Legal Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-300 transition-colors hover:text-brass-light"
                >
                  Request Case Review
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Availability (Option 1 — Clean Houston Service Area) */}
          <div className="lg:col-span-3">
            <h3 className="font-meta text-xs uppercase tracking-[0.18em] text-brass-light">
              24/7 Confidential Defense
            </h3>
            <div className="mt-4 space-y-4 text-sm">
              <a
                href={SITE.phoneHref}
                className="flex items-start gap-3 text-ivory transition-colors hover:text-brass-light"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                <div>
                  <div className="font-semibold">{SITE.phoneDisplay}</div>
                  <div className="text-xs text-slate-400">
                    Direct 24/7 Call or Text Line
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                <div>
                  <div className="font-medium text-ivory">
                    {SITE.locationLabel}
                  </div>
                  <div className="text-xs leading-relaxed text-slate-400">
                    Serving Harris &amp; Montgomery Counties. In-person meetings
                    by appointment &amp; secure 24/7 virtual consultations.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                <div>
                  <div className="font-medium text-ivory">Open 24 Hours</div>
                  <div className="text-xs text-slate-400">
                    Predictable Flat-Fee Defense · No Surprise Hourly Bills
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Shield className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                <div className="font-meta text-[11px] text-slate-400">
                  State Bar of Texas #{SITE.barNumber} · Principal Office:
                  Houston, TX
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Texas Disciplinary Disclaimer */}
        <div className="mt-14 border-t border-obsidian-border pt-8">
          <p className="text-xs leading-relaxed text-slate-500">
            <strong className="text-slate-400">Attorney Advertising Notice:</strong>{" "}
            The information on this website is for general informational purposes
            only and does not constitute formal legal advice or establish an
            attorney-client relationship. Prior case outcomes and client
            testimonials do not guarantee a similar result in any future matter;
            every criminal case depends on its specific facts and applicable
            Texas law. Principal office located in Houston, Texas. Unless
            otherwise indicated, Attorney Aaron Chapman is not certified by the
            Texas Board of Legal Specialization.
          </p>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-obsidian-border/60 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {SITE.name}. All Rights Reserved.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link href="/privacy" className="hover:text-brass-light">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-brass-light">
                Terms &amp; Disclaimer
              </Link>
              <Link href="/sitemap.xml" className="hover:text-brass-light">
                Sitemap
              </Link>
              <Link href="/contact" className="hover:text-brass-light">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
