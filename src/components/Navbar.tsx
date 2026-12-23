"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ChevronDown,
  Menu,
  Phone,
  ShieldCheck,
  X,
  ArrowUpRight,
  MessageSquare,
} from "lucide-react";
import { SITE } from "@/lib/site";
import { PRACTICE_AREAS } from "@/data/practice-areas";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [practiceOpen, setPracticeOpen] = useState(false);

  const featuredPractices = PRACTICE_AREAS.slice(0, 8);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-obsidian-border/80 bg-obsidian/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Official AC LAW Brand Logo */}
          <Link
            href="/"
            className="group flex items-center focus:outline-none"
            onClick={() => setMobileOpen(false)}
          >
            <Image
              src="/images/ac-law-logo.png"
              alt="Aaron Chapman Law — Criminal Defense Attorney"
              width={300}
              height={104}
              priority
              className="h-10 w-auto object-contain transition-opacity group-hover:opacity-90 sm:h-11"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 lg:flex">
            {/* Practice Areas Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setPracticeOpen(true)}
              onMouseLeave={() => setPracticeOpen(false)}
            >
              <Link
                href="/criminal-defense"
                className={`inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors ${
                  pathname.startsWith("/criminal-defense")
                    ? "text-brass-light"
                    : "text-slate-200 hover:text-brass-light"
                }`}
              >
                Practice Areas
                <ChevronDown className="h-3.5 w-3.5 opacity-75" />
              </Link>

              {practiceOpen && (
                <div className="absolute left-0 top-full w-[540px] pt-2">
                  <div className="border border-obsidian-border bg-obsidian-soft p-5 shadow-2xl">
                    <div className="mb-3 flex items-center justify-between border-b border-obsidian-border pb-2.5">
                      <span className="font-meta text-[11px] uppercase tracking-[0.18em] text-brass-light">
                        Texas Misdemeanor &amp; Felony Defense
                      </span>
                      <Link
                        href="/criminal-defense"
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-brass-light"
                      >
                        View All 12
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {featuredPractices.map((area) => (
                        <Link
                          key={area.slug}
                          href={`/criminal-defense/${area.slug}`}
                          onClick={() => setPracticeOpen(false)}
                          className="group rounded-sm px-3 py-2 transition-colors hover:bg-obsidian-card"
                        >
                          <div className="text-sm font-medium text-ivory group-hover:text-brass-light">
                            {area.shortTitle}
                          </div>
                          <div className="font-meta text-[10px] text-slate-400">
                            {area.statuteBadge}
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-obsidian-border pt-3 text-xs text-slate-300">
                      <span>Courts Served:</span>
                      <div className="flex items-center gap-4">
                        <Link
                          href="/locations/harris-county"
                          onClick={() => setPracticeOpen(false)}
                          className="font-medium text-brass-light hover:underline"
                        >
                          Harris County →
                        </Link>
                        <Link
                          href="/locations/montgomery-county"
                          onClick={() => setPracticeOpen(false)}
                          className="font-medium text-brass-light hover:underline"
                        >
                          Montgomery County →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/about"
              className={`text-sm font-medium transition-colors ${
                pathname === "/about"
                  ? "text-brass-light"
                  : "text-slate-200 hover:text-brass-light"
              }`}
            >
              About Aaron
            </Link>

            <Link
              href="/locations/harris-county"
              className={`text-sm font-medium transition-colors ${
                pathname.startsWith("/locations")
                  ? "text-brass-light"
                  : "text-slate-200 hover:text-brass-light"
              }`}
            >
              Courts Served
            </Link>

            <Link
              href="/research"
              className={`text-sm font-medium transition-colors ${
                pathname.startsWith("/research")
                  ? "text-brass-light"
                  : "text-slate-200 hover:text-brass-light"
              }`}
            >
              Court Data
            </Link>

            <Link
              href="/guides"
              className={`text-sm font-medium transition-colors ${
                pathname.startsWith("/guides")
                  ? "text-brass-light"
                  : "text-slate-200 hover:text-brass-light"
              }`}
            >
              Legal Guides
            </Link>

            <Link
              href="/contact"
              className={`text-sm font-medium transition-colors ${
                pathname === "/contact"
                  ? "text-brass-light"
                  : "text-slate-200 hover:text-brass-light"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Persistent Conversion Actions (Always Sticky on Desktop) */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={SITE.phoneHref}
              className="group flex flex-col items-end pr-2 text-right"
            >
              <span className="font-meta text-[10px] uppercase tracking-[0.16em] text-brass-light">
                24/7 Defense Line
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ivory transition-colors group-hover:text-brass-light">
                <Phone className="h-3.5 w-3.5 text-brass" />
                {SITE.phoneDisplay}
              </span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-brass px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-obsidian transition-colors hover:bg-brass-light"
            >
              <ShieldCheck className="h-4 w-4" />
              Free Case Review
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-1.5 border border-brass/50 bg-brass/15 px-3 py-2 text-xs font-semibold text-brass-light"
            >
              <Phone className="h-3.5 w-3.5" />
              Call 24/7
            </a>
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center border border-obsidian-border text-ivory hover:border-brass"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-obsidian-border bg-obsidian-soft px-4 pb-6 pt-4 lg:hidden">
            <div className="flex flex-col gap-1">
              <Link
                href="/criminal-defense"
                onClick={() => setMobileOpen(false)}
                className="border-b border-obsidian-border/60 py-3 text-base font-medium text-ivory"
              >
                All Practice Areas (12)
              </Link>
              <div className="grid grid-cols-2 gap-2 py-2 pl-2">
                {PRACTICE_AREAS.slice(0, 6).map((area) => (
                  <Link
                    key={area.slug}
                    href={`/criminal-defense/${area.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="py-1.5 text-sm text-slate-300 hover:text-brass-light"
                  >
                    {area.shortTitle}
                  </Link>
                ))}
              </div>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="border-b border-obsidian-border/60 py-3 text-base font-medium text-ivory"
              >
                About Aaron Chapman
              </Link>
              <Link
                href="/locations/harris-county"
                onClick={() => setMobileOpen(false)}
                className="border-b border-obsidian-border/60 py-3 text-base font-medium text-ivory"
              >
                Harris County Courts
              </Link>
              <Link
                href="/locations/montgomery-county"
                onClick={() => setMobileOpen(false)}
                className="border-b border-obsidian-border/60 py-3 text-base font-medium text-ivory"
              >
                Montgomery County Courts
              </Link>
              <Link
                href="/research"
                onClick={() => setMobileOpen(false)}
                className="border-b border-obsidian-border/60 py-3 text-base font-medium text-ivory"
              >
                Harris County Court Data &amp; Research
              </Link>
              <Link
                href="/guides"
                onClick={() => setMobileOpen(false)}
                className="border-b border-obsidian-border/60 py-3 text-base font-medium text-ivory"
              >
                Texas Legal Guides
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-ivory"
              >
                Confidential Consultation
              </Link>
            </div>
            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={SITE.phoneHref}
                className="flex w-full items-center justify-center gap-2 bg-brass py-3 text-sm font-semibold text-obsidian"
              >
                <Phone className="h-4 w-4" />
                Call 24/7: {SITE.phoneDisplay}
              </a>
              <a
                href={SITE.smsHref}
                className="flex w-full items-center justify-center gap-2 border border-obsidian-border bg-obsidian py-2.5 text-sm font-medium text-ivory"
              >
                <MessageSquare className="h-4 w-4 text-brass" />
                Send a Discreet Text
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Persistent Mobile Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-2 border-t border-obsidian-border bg-obsidian/95 backdrop-blur-md lg:hidden">
        <a
          href={SITE.phoneHref}
          className="flex items-center justify-center gap-2 border-r border-obsidian-border py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-ivory"
        >
          <Phone className="h-4 w-4 text-brass" />
          Call 24/7
        </a>
        <Link
          href="/contact"
          className="flex items-center justify-center gap-2 bg-brass py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-obsidian"
        >
          <ShieldCheck className="h-4 w-4" />
          Case Review
        </Link>
      </div>
    </>
  );
}
