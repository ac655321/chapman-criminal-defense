"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Compass, Layers, MapPin } from "lucide-react";

interface MapLandmark {
  id: string;
  num: string;
  label: string;
  modernLocation: string;
  xPct: number;
  yPct: number;
  historicNote: string;
  defenseNote: string;
  ctaHref: string;
  ctaLabel: string;
}

const LANDMARKS: MapLandmark[] = [
  {
    id: "courthouse",
    num: "01",
    label: "Courthouse Square",
    modernLocation: "1201 Franklin St. · Criminal Justice Center",
    xPct: 45,
    yPct: 55,
    historicNote:
      "Drawn along Franklin & Congress in 1873 as Houston's original civic core.",
    defenseNote:
      "Today's 20-story Harris County Criminal Justice Center houses all 29 Felony District Courts (174th–497th) and 16 County Criminal Courts at Law (1–16)—the exact courtrooms where Aaron Chapman served over a decade as a Harris County prosecutor and Chief Prosecutor.",
    ctaHref: "/research/harris-county-district-courts",
    ctaLabel: "Explore All 29 Felony District Courts",
  },
  {
    id: "bayou",
    num: "02",
    label: "Buffalo Bayou & San Jacinto",
    modernLocation: "700 N. San Jacinto St. · Joint Processing Center",
    xPct: 47,
    yPct: 72,
    historicNote:
      "Houston's 1873 steamboat turning basin and San Jacinto rail crossing along Buffalo Bayou.",
    defenseNote:
      "Today steps from the Harris County Joint Processing Center (JPC), where bookings, 24/7 Probable Cause magistration, bail hearings, and Magistrate's Orders of Emergency Protection (MOEPs) happen within hours of arrest.",
    ctaHref: "/research/harris-county-bail-bond-amounts",
    ctaLabel: "Check Harris County Bail & Bond Data",
  },
  {
    id: "metro",
    num: "03",
    label: "Beyond the 1873 Street Grid",
    modernLocation: "Katy · Cypress · Spring · Heights · Pasadena · Humble",
    xPct: 64,
    yPct: 37,
    historicNote:
      "Where Houston's 1873 avenues met open prairie—now one of America's largest county jurisdictions.",
    defenseNote:
      "Whether an arrest happens in Katy, Cypress, Spring, The Heights, Galleria, Pasadena, Humble, or Baytown, Harris County felony and misdemeanor charges all funnel downtown to 1201 Franklin.",
    ctaHref: "/research/will-my-charge-be-dismissed",
    ctaLabel: "View Harris County Dismissal Data",
  },
];

export function HarrisCountyMapShowcase() {
  const [activeId, setActiveId] = useState<string>("courthouse");
  const [darkPlate, setDarkPlate] = useState<boolean>(false);

  const active =
    LANDMARKS.find((l) => l.id === activeId) ?? LANDMARKS[0];

  return (
    <section className="border-y border-slate-line bg-parchment py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-meta text-[11px] uppercase tracking-[0.18em] text-brass-dark">
              <Compass className="h-3.5 w-3.5" />
              Archival Plate · Houston, Texas (1873) → 1201 Franklin St.
            </div>
            <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              From Historic Courthouse Square to Modern Harris County Courts
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setDarkPlate((v) => !v)}
            className="inline-flex items-center gap-2 self-start border border-slate-line bg-ivory px-3.5 py-2 font-meta text-[11px] uppercase tracking-[0.14em] text-ink transition hover:border-brass-dark hover:text-brass-dark md:self-auto"
          >
            <Layers className="h-3.5 w-3.5 text-brass-dark" />
            {darkPlate ? "View 1873 Parchment Lithograph" : "View Obsidian & Brass Etching"}
          </button>
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* Museum-Framed Map Plate */}
          <div className="lg:col-span-8">
            <div className="border border-slate-line bg-ivory p-2.5 shadow-sm sm:p-4">
              <div className="relative aspect-[16/9.5] w-full overflow-hidden border border-brass/30 bg-obsidian">
                <Image
                  src={
                    darkPlate
                      ? "/images/houston-1873-obsidian-hero.jpg"
                      : "/images/houston-1873-archival-plate.jpg"
                  }
                  alt="1873 Bird's-Eye View of Houston, Texas by Augustus Koch showing Franklin Street, Courthouse Square, and Buffalo Bayou"
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover transition-opacity duration-500"
                />

                {/* Subtle editorial inner vignette */}
                <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_48px_rgba(11,19,32,0.28)]" />

                {/* Interactive Brass Pins */}
                {LANDMARKS.map((lm) => {
                  const isSelected = lm.id === active.id;
                  return (
                    <button
                      key={lm.id}
                      type="button"
                      onClick={() => setActiveId(lm.id)}
                      style={{ left: `${lm.xPct}%`, top: `${lm.yPct}%` }}
                      aria-label={`Inspect ${lm.label}: ${lm.modernLocation}`}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                    >
                      <span
                        className={`absolute inset-0 -m-2 rounded-full transition duration-300 ${
                          isSelected
                            ? "animate-ping bg-brass/50"
                            : "bg-brass/20 group-hover:bg-brass/40"
                        }`}
                      />
                      <span
                        className={`relative flex h-8 w-8 items-center justify-center rounded-full border-2 font-meta text-[11px] font-semibold shadow-md transition ${
                          isSelected
                            ? "scale-110 border-ivory bg-obsidian text-brass-light"
                            : "border-obsidian bg-brass text-obsidian hover:scale-105"
                        }`}
                      >
                        {lm.num}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 font-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                <span>
                  Plate I · Bird&rsquo;s-Eye View of Houston, Texas (Augustus Koch, 1873)
                </span>
                <span className="text-brass-dark">
                  Select markers 01–03 to inspect modern court landmarks
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Dossier Legend */}
          <div className="space-y-3 lg:col-span-4">
            {LANDMARKS.map((lm) => {
              const isSelected = lm.id === active.id;
              return (
                <button
                  key={lm.id}
                  type="button"
                  onClick={() => setActiveId(lm.id)}
                  className={`w-full border p-5 text-left transition ${
                    isSelected
                      ? "border-obsidian bg-obsidian text-ivory shadow-md"
                      : "border-slate-line bg-ivory text-ink hover:border-brass"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-meta text-[11px] uppercase tracking-[0.16em] ${
                        isSelected ? "text-brass-light" : "text-brass-dark"
                      }`}
                    >
                      Marker {lm.num} · {lm.label}
                    </span>
                    <MapPin
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isSelected ? "text-brass-light" : "text-ink-muted"
                      }`}
                    />
                  </div>
                  <p
                    className={`mt-1.5 font-editorial text-lg font-medium ${
                      isSelected ? "text-ivory" : "text-ink"
                    }`}
                  >
                    {lm.modernLocation}
                  </p>

                  {isSelected && (
                    <div className="mt-3 space-y-2.5 border-t border-white/15 pt-3 text-xs leading-relaxed text-slate-300">
                      <p className="italic text-brass-light/90">
                        {lm.historicNote}
                      </p>
                      <p>{lm.defenseNote}</p>
                      <Link
                        href={lm.ctaHref}
                        className="mt-2 inline-flex items-center gap-1.5 pt-1 font-meta text-[11px] uppercase tracking-[0.14em] text-brass-light hover:underline"
                      >
                        {lm.ctaLabel}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
