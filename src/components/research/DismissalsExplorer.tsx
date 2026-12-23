"use client";

import { useState } from "react";
import rawData from "@/data/research/dismissals.json";

interface OutcomeCounts {
  dismissed: number;
  pti: number;
  cleared: number;
  tied: number;
  deferred: number;
  lesser: number;
  convicted: number;
  other: number;
  ptiopen: number;
  pending: number;
}

interface ChargeYearStats {
  total: number;
  dis: number;
  o: OutcomeCounts;
  medDismissed: number | null;
  medPti: number | null;
}

interface DismissalsDataset {
  asOf: string;
  years: string[];
  main: string;
  charges: [string, string, string?][];
  byYear: Record<string, Record<string, ChargeYearStats>>;
}

const DATA = rawData as unknown as DismissalsDataset;

const OUTCOME_LABELS: [keyof OutcomeCounts, string, boolean][] = [
  ["dismissed", "Dismissed outright", false],
  ["pti", "Dismissed after pretrial intervention / diversion*", false],
  ["cleared", "Not indicted (No-Bill) or found Not Guilty", false],
  ["tied", "Dropped, but tied to another charge", false],
  ["deferred", "Deferred adjudication", false],
  ["lesser", "Pleaded to a lesser offense", false],
  ["convicted", "Guilty plea or conviction", false],
  ["other", "Other or unclear", false],
  ["ptiopen", "Open — appears to be in diversion program*", true],
  ["pending", "Still open", true],
];

function fmtNum(n: number) {
  return n.toLocaleString("en-US");
}

function fmtPct(n: number, d: number): string | null {
  if (n < 0 || !d) return null;
  const p = (100 * n) / d;
  if (p > 0 && p < 1) return "under 1%";
  return `${Math.round(p)}%`;
}

export function DismissalsExplorer() {
  const [charge, setCharge] = useState("all");
  const [year, setYear] = useState(DATA.main);

  const yearSet = DATA.byYear[`y${year}`];
  const g = yearSet[charge];
  const chargeLabel =
    DATA.charges.find((c) => c[0] === charge)?.[1] ?? "All criminal charges";

  const openCount = Math.max(g.o.pending, 0) + Math.max(g.o.ptiopen, 0);
  const warnings: string[] = [];
  if (g.total > 0 && openCount / g.total > 0.2) {
    warnings.push(
      `${fmtPct(openCount, g.total)} of these cases are still open, so these numbers will shift as pending dockets resolve.`
    );
  }
  if (g.total < 100) {
    warnings.push(
      `Only ${fmtNum(g.total)} cases were filed, so a handful of outcomes can shift percentages significantly.`
    );
  }

  const maxOutcome = Math.max(
    1,
    ...OUTCOME_LABELS.map(([k]) => Math.max(g.o[k], 0))
  );

  // Compare all specific charges sorted by dismissal rate
  const compared = DATA.charges
    .filter(([k]) => k !== "all")
    .map(([k, label]) => {
      const row = yearSet[k];
      const rate = row && row.dis >= 0 && row.total > 0 ? row.dis / row.total : -1;
      return { key: k, label, row, rate };
    })
    .sort((a, b) => b.rate - a.rate);

  const generalCharges = DATA.charges.filter((c) => !c[2]);
  const sexCharges = DATA.charges.filter((c) => c[2] === "sex");
  const childCharges = DATA.charges.filter((c) => c[2] === "child");

  return (
    <div className="space-y-10">
      {/* Controls Card */}
      <div className="border border-slate-line bg-ivory p-6 sm:p-8">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <label
              htmlFor="charge-select"
              className="mb-2 block font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark"
            >
              1. Choose a Harris County Criminal Charge (31 Offenses)
            </label>
            <select
              id="charge-select"
              value={charge}
              onChange={(e) => setCharge(e.target.value)}
              className="w-full border border-slate-line bg-white px-4 py-3 text-sm font-medium text-ink focus:border-brass-dark focus:outline-none"
            >
              {generalCharges.map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
              <optgroup label="Sex Offenses">
                {sexCharges.map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Other Offenses Against Children">
                {childCharges.map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          <div className="md:col-span-5">
            <div className="mb-2 font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
              2. Year Filed
            </div>
            <div className="flex flex-wrap gap-1.5">
              {DATA.years.map((y) => {
                const active = y === year;
                return (
                  <button
                    key={y}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setYear(y)}
                    className={`px-3.5 py-2.5 font-meta text-xs uppercase tracking-[0.12em] transition-colors ${
                      active
                        ? "bg-obsidian text-ivory"
                        : "border border-slate-line bg-alabaster text-ink-muted hover:border-brass-dark hover:text-ink"
                    }`}
                  >
                    {y}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {warnings.length > 0 && (
          <div className="mt-5 border-l-2 border-brass bg-parchment px-4 py-3 text-xs leading-relaxed text-ink">
            <strong>Data note: </strong>
            {warnings.join(" ")}
          </div>
        )}

        {/* Headline Metric Hero */}
        <div className="mt-7 grid items-center gap-6 border-t border-slate-line pt-7 sm:grid-cols-12">
          <div className="sm:col-span-4">
            <div className="font-editorial text-6xl font-semibold tracking-tight text-obsidian sm:text-7xl">
              {fmtPct(g.dis, g.total) ?? "<10"}
            </div>
            <div className="mt-1 font-meta text-[11px] uppercase tracking-[0.14em] text-brass-dark">
              Dismissed (Filed {year})
            </div>
          </div>
          <div className="sm:col-span-8">
            <p className="text-base leading-relaxed text-ink">
              of <strong>{fmtNum(g.total)}</strong> cases filed in {year} for{" "}
              <strong>{chargeLabel}</strong> had been dismissed as of{" "}
              {DATA.asOf}, including dismissals after a diversion/PTI program
              and excluding dismissals tied to another pending or convicted
              charge.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 font-meta text-xs text-ink-muted">
              {g.medDismissed !== null && (
                <span>
                  Median time to outright dismissal:{" "}
                  <strong className="text-ink">{g.medDismissed} mos</strong>
                </span>
              )}
              {g.medPti !== null && (
                <span>
                  Median time to program dismissal:{" "}
                  <strong className="text-ink">{g.medPti} mos</strong>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Detailed Outcome Breakdown Bars */}
        <div className="mt-8 border-t border-slate-line pt-7">
          <h3 className="font-editorial text-2xl font-medium text-ink">
            Outcome Breakdown — {chargeLabel} ({year})
          </h3>
          <p className="mt-1 text-xs text-ink-muted">
            Share of all {fmtNum(g.total)} cases filed in {year}, including
            cases still open.
          </p>

          <div className="mt-5 space-y-3">
            {OUTCOME_LABELS.map(([key, label, isOpen]) => {
              const n = g.o[key];
              const p = fmtPct(n, g.total);
              const barPct = n > 0 ? Math.max((100 * n) / maxOutcome, 1) : 0;
              return (
                <div
                  key={key}
                  className="grid items-center gap-2 sm:grid-cols-12 sm:gap-4"
                >
                  <div className="text-sm text-ink sm:col-span-5">{label}</div>
                  <div className="flex items-center gap-3 sm:col-span-7">
                    <div className="h-3 flex-1 bg-parchment">
                      <div
                        className={`h-full transition-all duration-300 ${
                          key === "dismissed" || key === "pti" || key === "cleared"
                            ? "bg-brass"
                            : isOpen
                            ? "bg-slate-400"
                            : "bg-obsidian"
                        }`}
                        style={{ width: `${barPct}%` }}
                      />
                    </div>
                    <span className="w-28 shrink-0 text-right font-meta text-xs text-ink-muted">
                      {p === null ? "fewer than 10" : `${p} (${fmtNum(n)})`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-5 text-xs leading-relaxed text-ink-muted">
            * Estimate based on the reason recorded for the last court setting,
            as District Clerk datasets do not include a dedicated pretrial
            intervention flag.
          </p>
        </div>
      </div>

      {/* Interactive Charge Comparison Chart */}
      <div className="border border-slate-line bg-ivory p-6 sm:p-8">
        <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
          Side-by-Side Comparison ({year})
        </span>
        <h3 className="mt-1 font-editorial text-2xl font-medium text-ink sm:text-3xl">
          Dismissal Rates Across 30 Common Harris County Charges
        </h3>
        <p className="mt-1 text-sm text-ink-muted">
          Click any offense row below to inspect its full outcome breakdown
          above.
        </p>

        <div className="mt-6 space-y-1.5">
          {compared.map(({ key, label, row, rate }) => {
            const isSelected = key === charge;
            const pctStr = fmtPct(row.dis, row.total);
            return (
              <button
                key={key}
                type="button"
                onClick={() => setCharge(key)}
                className={`grid w-full items-center gap-2 px-3 py-2 text-left transition-colors sm:grid-cols-12 sm:gap-4 ${
                  isSelected
                    ? "bg-obsidian text-ivory"
                    : "hover:bg-parchment/80 text-ink"
                }`}
              >
                <span className="text-xs font-medium sm:col-span-5 sm:text-sm">
                  {label}
                </span>
                <div className="flex items-center gap-3 sm:col-span-7">
                  <div
                    className={`h-2.5 flex-1 ${
                      isSelected ? "bg-obsidian-border" : "bg-parchment"
                    }`}
                  >
                    <div
                      className={`h-full transition-all duration-300 ${
                        isSelected ? "bg-brass-light" : "bg-brass"
                      }`}
                      style={{
                        width: `${rate > 0 ? Math.round(rate * 100) : 0}%`,
                      }}
                    />
                  </div>
                  <span
                    className={`w-32 shrink-0 text-right font-meta text-xs ${
                      isSelected ? "text-brass-light" : "text-ink-muted"
                    }`}
                  >
                    {pctStr === null
                      ? `<10 of ${fmtNum(row.total)}`
                      : `${pctStr} (${fmtNum(row.total)})`}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
