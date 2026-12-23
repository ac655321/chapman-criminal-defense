"use client";

import { useState } from "react";
import rawData from "@/data/research/harris-dv-bonds.json";

interface SkylineBar {
  id: string;
  label: string;
  count: number;
  pct: number;
  isDenied: boolean;
}

interface TierBand {
  label: string;
  pct: number;
}

interface ChargeMeta {
  key: string;
  label: string;
  shortLabel: string;
  level: string;
  statute: string;
  isFelony: boolean;
}

interface YearChargeStats {
  total: number;
  priced: number;
  denied: number;
  deniedPct: number;
  unsecuredPct: number;
  median: number | null;
  mean: number | null;
  p25: number | null;
  p75: number | null;
  mostCommonLabel: string;
  mostCommonPct: number;
  skyline: SkylineBar[];
  tiers: TierBand[];
}

interface DvBondDataset {
  asOf: string;
  years: string[];
  charges: ChargeMeta[];
  byYear: Record<string, Record<string, YearChargeStats>>;
}

const DATA = rawData as unknown as DvBondDataset;

function fmtUsd(n: number | null): string {
  if (n === null) return "—";
  return `$${n.toLocaleString("en-US")}`;
}

export function DvBondSkyline() {
  const [chargeKey, setChargeKey] = useState("strangle");
  const [year, setYear] = useState("2025");
  const [focusedBar, setFocusedBar] = useState<string | null>(null);

  const meta =
    DATA.charges.find((c) => c.key === chargeKey) ?? DATA.charges[0];
  const stats = DATA.byYear[`y${year}`][meta.key];

  const maxPct = Math.max(1, ...stats.skyline.map((s) => s.pct));
  // Identify top 2 non-denied peaks so they visually glow in burnished brass!
  const topPeakIds = new Set(
    stats.skyline
      .filter((s) => !s.isDenied && s.pct > 0)
      .sort((a, b) => b.pct - a.pct)
      .slice(0, 2)
      .map((s) => s.id)
  );

  const activeBar =
    stats.skyline.find((s) => s.id === focusedBar) ??
    stats.skyline.find((s) => !s.isDenied && topPeakIds.has(s.id)) ??
    stats.skyline[0];

  const tierStories = meta.isFelony
    ? [
        {
          band: stats.tiers[0],
          title: "Lower Felony Band ($5,000 – $15,000)",
          bondsman: "Est. 10% bondsman fee: ~$500 – $1,500",
          who: "Most commonly seen when a defendant has little or no prior criminal history, strong Houston ties, and no prior felony prison sentences or pending bond holds.",
          accent: "border-t-2 border-slate-400 bg-alabaster",
        },
        {
          band: stats.tiers[1],
          title: "Middle Felony Band ($20,000 – $30,000)",
          bondsman: "Est. 10% bondsman fee: ~$2,000 – $3,000",
          who: "Frequently clustered around defendants with a prior criminal record, documented physical injury, a prior prison trip, or repeat family-violence history.",
          accent: "border-t-2 border-brass bg-alabaster",
        },
        {
          band: {
            label: "Upper Tier + Bond Denied",
            pct: stats.tiers[2].pct + stats.tiers[3].pct,
          },
          title: "High Bond ($40k – $100k+) or Bond Denied",
          bondsman: "Est. 10% fee: $4,000 – $10,000+ (or No Bond)",
          who: "Sharp spikes at $50,000+ and 'Bond Denied' typically reflect prior felony prison enhancements (habitual exposure), alleged deadly weapons, or an arrest while already on felony bond, probation, or parole (triggering strict 2025 S.B. 9 holds).",
          accent: "border-t-2 border-obsidian bg-alabaster",
        },
      ]
    : [
        {
          band: stats.tiers[0],
          title: "Lower Misdemeanor Band ($100 – $1,000)",
          bondsman: "Est. 10% bondsman fee: ~$100 (or direct cash)",
          who: "Commonly set for first-time arrests with minimal alleged injury and no prior criminal history. Note: unlike 1st-offense DWI, only 1.4% of family violence cases receive an automatic $100 personal bond.",
          accent: "border-t-2 border-slate-400 bg-alabaster",
        },
        {
          band: stats.tiers[1],
          title: "Middle Misdemeanor Band ($1,500 – $3,000)",
          bondsman: "Est. 10% bondsman fee: ~$150 – $300",
          who: "The heart of Harris County misdemeanor family violence bail ($2,500 typical midpoint)—often set when police report visible injury, 911 distress, or prior misdemeanor history.",
          accent: "border-t-2 border-brass bg-alabaster",
        },
        {
          band: stats.tiers[2],
          title: "Upper Misdemeanor Spike ($5,000+)",
          bondsman: "Est. 10% bondsman fee: ~$500+",
          who: "Notice the tall $5,000 spike (tied with $1,000 as the #1 single bond amount in 2025)—often triggered by prior family-violence arrests, active bond/probation status, or aggravating allegations.",
          accent: "border-t-2 border-obsidian bg-alabaster",
        },
      ];

  return (
    <div className="space-y-8">
      {/* Main Interactive Skyline Card */}
      <div className="border border-slate-line bg-ivory p-6 sm:p-8">
        {/* 5-Charge Switcher */}
        <div>
          <div className="mb-2 font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
            1. Select the Harris County Family Violence Charge
          </div>
          <div className="flex flex-wrap gap-2">
            {DATA.charges.map((c) => {
              const active = c.key === meta.key;
              return (
                <button
                  key={c.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setChargeKey(c.key);
                    setFocusedBar(null);
                  }}
                  className={`px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-obsidian text-ivory"
                      : "border border-slate-line bg-alabaster text-ink-muted hover:border-brass-dark hover:text-ink"
                  }`}
                >
                  {c.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Charge Header + Year Tabs */}
        <div className="mt-6 flex flex-col justify-between gap-4 border-y border-slate-line py-5 sm:flex-row sm:items-center">
          <div>
            <span className="font-meta text-[10px] uppercase tracking-[0.16em] text-brass-dark">
              {meta.level} · {meta.statute}
            </span>
            <h2 className="mt-1 font-editorial text-2xl font-medium text-ink sm:text-3xl">
              {meta.label}
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {DATA.years.map((y) => (
              <button
                key={y}
                type="button"
                aria-pressed={y === year}
                onClick={() => setYear(y)}
                className={`px-3 py-2 font-meta text-xs ${
                  y === year
                    ? "bg-brass font-semibold text-obsidian"
                    : "border border-slate-line bg-alabaster text-ink-muted hover:border-brass-dark"
                }`}
              >
                {y}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Plain-English Headline Numbers (Zero Stats Jargon!) */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-t-2 border-brass bg-alabaster p-4">
            <div className="font-editorial text-3xl font-semibold text-obsidian">
              {fmtUsd(stats.median)}
            </div>
            <div className="mt-1 font-meta text-[10px] uppercase tracking-[0.14em] text-brass-dark">
              Typical Bond (Half Are Lower)
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              Middle half: {fmtUsd(stats.p25)} – {fmtUsd(stats.p75)}
            </p>
          </div>

          <div className="border-t-2 border-obsidian bg-alabaster p-4">
            <div className="font-editorial text-3xl font-semibold text-obsidian">
              {stats.mostCommonLabel}
            </div>
            <div className="mt-1 font-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Single Most Common Level
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              {stats.mostCommonPct}% of priced/denied cases
            </p>
          </div>

          <div className="border-t-2 border-obsidian bg-alabaster p-4">
            <div className="font-editorial text-3xl font-semibold text-obsidian">
              {stats.median ? fmtUsd(Math.round(stats.median * 0.1)) : "—"}
            </div>
            <div className="mt-1 font-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Typical 10% Bondsman Fee
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              Non-refundable surety estimate
            </p>
          </div>

          <div className="border-t-2 border-red-800/80 bg-alabaster p-4">
            <div className="font-editorial text-3xl font-semibold text-red-900">
              {stats.deniedPct}%
            </div>
            <div className="mt-1 font-meta text-[10px] uppercase tracking-[0.14em] text-red-900/80">
              Bond Denied (&ldquo;No Bond&rdquo;)
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              {stats.denied < 0
                ? "Fewer than 10 cases"
                : `${stats.denied.toLocaleString()} of ${stats.total.toLocaleString()} cases`}
            </p>
          </div>
        </div>

        {/* SKYLINE VERTICAL PEAK HISTOGRAM */}
        <div className="mt-9">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
                Bond Grouping Skyline ({year} · {stats.total.toLocaleString()} Cases)
              </span>
              <h3 className="mt-0.5 font-editorial text-2xl font-medium text-ink">
                Where Harris County Bonds Actually Pile Up
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-4 font-meta text-[10px] uppercase tracking-[0.12em] text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 bg-brass" /> Top Clusters
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 bg-obsidian" /> Other Levels
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 bg-red-800" /> Bond Denied
              </span>
            </div>
          </div>

          {/* Interactive Vertical Bars */}
          <div className="mt-6 border border-slate-line bg-alabaster px-3 pb-4 pt-8 sm:px-6">
            <div className="flex h-56 items-end justify-between gap-1.5 sm:gap-2.5">
              {stats.skyline.map((bar) => {
                const heightPct =
                  bar.pct > 0 ? Math.max(8, Math.round((100 * bar.pct) / maxPct)) : 2;
                const isTopPeak = topPeakIds.has(bar.id);
                const isSelected = activeBar?.id === bar.id;
                const barColor = bar.isDenied
                  ? "bg-red-800 hover:bg-red-700"
                  : isTopPeak
                  ? "bg-brass hover:bg-brass-dark"
                  : "bg-obsidian hover:bg-obsidian-soft";

                return (
                  <button
                    key={bar.id}
                    type="button"
                    onClick={() => setFocusedBar(bar.id)}
                    onMouseEnter={() => setFocusedBar(bar.id)}
                    className="group flex h-full flex-1 flex-col items-center justify-end focus:outline-none"
                    aria-label={`${bar.label}: ${bar.pct}% (${
                      bar.count < 0 ? "fewer than 10" : bar.count
                    } cases)`}
                  >
                    <span
                      className={`mb-1.5 font-meta text-[10px] font-semibold transition-colors sm:text-[11px] ${
                        bar.isDenied
                          ? "text-red-900"
                          : isTopPeak || isSelected
                          ? "text-obsidian"
                          : "text-ink-muted"
                      }`}
                    >
                      {bar.pct > 0 ? `${Math.round(bar.pct)}%` : ""}
                    </span>
                    <div
                      className={`w-full transition-all duration-300 ${barColor} ${
                        isSelected ? "ring-2 ring-brass-dark ring-offset-2 ring-offset-alabaster" : ""
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                    <span
                      className={`mt-2.5 text-center font-meta text-[9px] leading-tight sm:text-[11px] ${
                        bar.isDenied
                          ? "font-semibold text-red-900"
                          : isSelected
                          ? "font-semibold text-obsidian"
                          : "text-ink-muted"
                      }`}
                    >
                      {bar.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Bar Inspector Strip */}
            {activeBar && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-line pt-3.5 text-xs text-ink">
                <div>
                  <span className="font-meta uppercase tracking-[0.12em] text-brass-dark">
                    Selected Level:{" "}
                  </span>
                  <strong>{activeBar.label}</strong> —{" "}
                  {activeBar.count < 0
                    ? "Fewer than 10 cases"
                    : `${activeBar.count.toLocaleString()} cases (${activeBar.pct}% of ${year} ${meta.shortLabel} bonds)`}
                </div>
                {stats.mean !== null && (
                  <span className="font-meta text-[11px] text-ink-muted">
                    Statistical average (pulled up by high outliers):{" "}
                    {fmtUsd(stats.mean)}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* PROPORTIONAL 3-TIER BOND LADDER */}
        <div className="mt-9 border-t border-slate-line pt-8">
          <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
            Why Bonds Jump Into Distinct Tiers
          </span>
          <h3 className="mt-1 font-editorial text-2xl font-medium text-ink">
            Reading the Three Groupings on This Chart
          </h3>

          {/* Proportional Horizontal Tier Strip */}
          <div className="mt-4 flex h-8 w-full overflow-hidden border border-slate-line">
            {stats.tiers.map((t, i) => {
              if (t.pct <= 0) return null;
              const bg =
                i === 0
                  ? "bg-slate-300 text-ink"
                  : i === 1
                  ? "bg-brass text-obsidian"
                  : i === 2
                  ? "bg-obsidian text-ivory"
                  : "bg-red-800 text-white";
              return (
                <div
                  key={t.label}
                  className={`flex items-center justify-center px-2 font-meta text-[11px] font-semibold transition-all duration-300 ${bg}`}
                  style={{ width: `${t.pct}%` }}
                  title={`${t.label}: ${t.pct}%`}
                >
                  {t.pct >= 12 ? `${t.pct}%` : ""}
                </div>
              );
            })}
          </div>

          {/* 3 Plain-English Explanation Cards */}
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {tierStories.map((story) => (
              <div key={story.title} className={`p-5 ${story.accent}`}>
                <div className="font-meta text-xs font-semibold text-brass-dark">
                  {story.band.pct}% of {year} cases
                </div>
                <h4 className="mt-1 font-editorial text-xl font-medium text-ink">
                  {story.title}
                </h4>
                <div className="mt-1 font-meta text-[11px] text-ink-muted">
                  {story.bondsman}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                  {story.who}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs leading-relaxed text-ink-muted">
            <strong>Data transparency note:</strong> The dollar heights and
            percentages above come directly from Harris County District Clerk
            court records (2022–2025). The public clerk file does not include a
            defendant&apos;s criminal history column—the explanations of{" "}
            <em>why</em> Harris County judges cluster bonds at these exact
            tiers reflect Attorney Aaron Chapman&apos;s courtroom experience
            over more than a decade in Harris County criminal courts.
          </p>
        </div>
      </div>
    </div>
  );
}
