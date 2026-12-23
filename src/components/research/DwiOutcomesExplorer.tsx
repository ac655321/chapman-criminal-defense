"use client";

import { useState } from "react";
import rawData from "@/data/research/dwi-outcomes.json";
import { OCA_DWI_JURY_VERDICTS } from "@/data/research/oca-trials";

interface DwiOutcomeBucket {
  total: number;
  resolved: number;
  outcomes: {
    convicted: number;
    dismissed: number;
    pti: number;
    lesser: number;
    deferred: number;
    othercase: number;
    other: number;
    ptiopen: number;
    pending: number;
  };
  medianMonths: number | null;
  timed: number;
  bins: number[];
}

interface DwiOutcomesDataset {
  asOf: string;
  years: string[];
  byYear: Record<string, Record<string, DwiOutcomeBucket>>;
}

const DATA = rawData as unknown as DwiOutcomesDataset;

const LEVELS: [string, string][] = [
  ["all", "All DWI Charges"],
  ["first", "First Offense"],
  ["firsthigh", "1st Offense (BAC ≥ 0.15)"],
  ["second", "Second DWI"],
  ["third", "Third or More (Felony)"],
  ["child", "DWI w/ Child Passenger"],
];

const OUTCOME_ROWS: [keyof DwiOutcomeBucket["outcomes"], string, boolean][] = [
  ["convicted", "Guilty plea or conviction", false],
  ["dismissed", "Other dismissals", false],
  ["pti", "Dismissed after pretrial intervention*", false],
  ["lesser", "Pleaded to a lesser offense", false],
  ["deferred", "Deferred adjudication", false],
  ["othercase", "Dismissed as part of another case", false],
  ["other", "Acquitted, no-bill, or other", false],
  ["ptiopen", "Open — appears to be in pretrial intervention*", true],
  ["pending", "Other cases still open", true],
];

const TIME_BINS = [
  "Under 3 months",
  "3 to 6 months",
  "6 to 9 months",
  "9 to 12 months",
  "12 to 18 months",
  "18 months or more",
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

export function DwiOutcomesExplorer() {
  const [year, setYear] = useState("2024");
  const [level, setLevel] = useState("all");
  const [basis, setBasis] = useState<"all" | "resolved">("all");

  const g = DATA.byYear[`y${year}`][level];
  const openCount = g.total - g.resolved;
  const denom = basis === "all" ? g.total : g.resolved;

  const visibleOutcomes = OUTCOME_ROWS.filter(
    ([, , isOpen]) => basis === "all" || !isOpen
  );
  const maxOutcome = Math.max(
    1,
    ...visibleOutcomes.map(([k]) => Math.max(g.outcomes[k], 0))
  );
  const maxBin = Math.max(1, ...g.bins.map((b) => Math.max(b, 0)));

  return (
    <div className="space-y-10">
      {/* Interactive Filter & Outcomes Card */}
      <div className="border border-slate-line bg-ivory p-6 sm:p-8">
        <div className="space-y-4">
          <div>
            <div className="mb-2 font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
              Year Filed
            </div>
            <div className="flex flex-wrap gap-2">
              {DATA.years.map((y) => (
                <button
                  key={y}
                  type="button"
                  aria-pressed={y === year}
                  onClick={() => setYear(y)}
                  className={`px-4 py-2 font-meta text-xs uppercase tracking-[0.12em] transition-colors ${
                    y === year
                      ? "bg-obsidian text-ivory"
                      : "border border-slate-line bg-alabaster text-ink-muted hover:border-brass-dark hover:text-ink"
                  }`}
                >
                  Filed in {y}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2 font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
              DWI Offense Level
            </div>
            <div className="flex flex-wrap gap-2">
              {LEVELS.map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={k === level}
                  onClick={() => setLevel(k)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors ${
                    k === level
                      ? "bg-brass text-obsidian font-semibold"
                      : "border border-slate-line bg-alabaster text-ink-muted hover:border-brass-dark hover:text-ink"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {g.total > 0 && openCount / g.total > 0.3 && (
          <div className="mt-5 border-l-2 border-brass bg-parchment px-4 py-3 text-xs text-ink">
            <strong>Note on {year} dockets: </strong>
            {fmtPct(openCount, g.total)} of these cases are still open as of{" "}
            {DATA.asOf}. Cases that resolve quickly appear first, so these
            percentages will continue shifting.
          </div>
        )}

        {/* 3 Summary Stat Tiles */}
        <div className="mt-7 grid gap-4 border-t border-slate-line pt-7 sm:grid-cols-3">
          <div className="border-t-2 border-obsidian bg-alabaster p-4">
            <div className="font-editorial text-3xl font-semibold text-ink">
              {fmtNum(g.total)}
            </div>
            <div className="mt-1 font-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              DWI Cases Filed ({year})
            </div>
          </div>
          <div className="border-t-2 border-brass bg-alabaster p-4">
            <div className="font-editorial text-3xl font-semibold text-ink">
              {fmtPct(g.resolved, g.total) ?? "—"}
            </div>
            <div className="mt-1 font-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              Reached an Outcome
            </div>
          </div>
          <div className="border-t-2 border-obsidian bg-alabaster p-4">
            <div className="font-editorial text-3xl font-semibold text-ink">
              {g.medianMonths !== null ? `${g.medianMonths} mos` : "—"}
            </div>
            <div className="mt-1 font-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              Median Time to Outcome
            </div>
          </div>
        </div>

        {/* Outcomes Bar Chart */}
        <div className="mt-8 border-t border-slate-line pt-7">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-editorial text-2xl font-medium text-ink">
                Case Outcomes
              </h3>
              <p className="text-xs text-ink-muted">
                {basis === "all"
                  ? `Share of all ${fmtNum(g.total)} cases filed in ${year}, including open cases.`
                  : `Share of the ${fmtNum(g.resolved)} resolved cases (excluding open dockets).`}
              </p>
            </div>
            <div className="inline-flex border border-slate-line bg-alabaster p-0.5">
              <button
                type="button"
                onClick={() => setBasis("all")}
                className={`px-3 py-1.5 font-meta text-[11px] uppercase tracking-[0.1em] ${
                  basis === "all"
                    ? "bg-obsidian text-ivory"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                All Filed
              </button>
              <button
                type="button"
                onClick={() => setBasis("resolved")}
                className={`px-3 py-1.5 font-meta text-[11px] uppercase tracking-[0.1em] ${
                  basis === "resolved"
                    ? "bg-obsidian text-ivory"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                Resolved Only
              </button>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {visibleOutcomes.map(([key, label, isOpen]) => {
              const n = g.outcomes[key];
              const p = fmtPct(n, denom);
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
                          key === "dismissed" || key === "pti"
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
        </div>

        {/* Duration Distribution */}
        <div className="mt-8 border-t border-slate-line pt-7">
          <h3 className="font-editorial text-2xl font-medium text-ink">
            Time From Filing to Outcome
          </h3>
          <p className="mt-1 text-xs text-ink-muted">
            Based on {fmtNum(g.timed)} resolved cases with usable outcome dates.
          </p>
          <div className="mt-5 space-y-3">
            {TIME_BINS.map((label, idx) => {
              const n = g.bins[idx];
              const p = fmtPct(n, g.timed);
              const barPct = n > 0 ? Math.max((100 * n) / maxBin, 1) : 0;
              return (
                <div
                  key={label}
                  className="grid items-center gap-2 sm:grid-cols-12 sm:gap-4"
                >
                  <div className="text-sm text-ink sm:col-span-4">{label}</div>
                  <div className="flex items-center gap-3 sm:col-span-8">
                    <div className="h-3 flex-1 bg-parchment">
                      <div
                        className="h-full bg-obsidian transition-all duration-300"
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
        </div>
      </div>

      {/* Texas OCA DWI Jury Verdict Table */}
      <div className="border border-obsidian-border bg-obsidian p-6 text-ivory sm:p-8">
        <span className="font-meta text-[11px] uppercase tracking-[0.18em] text-brass-light">
          Texas Office of Court Administration (OCA) Data · 2022–2025
        </span>
        <h3 className="mt-2 font-editorial text-3xl font-medium text-ivory">
          When a Harris County DWI Goes to a Jury: 42% Not Guilty
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          From 2022 through 2025, Harris County juries reached verdicts in{" "}
          <strong className="text-ivory">190 misdemeanor DWI trials</strong>{" "}
          (first and second offense). They returned{" "}
          <strong className="text-brass-light">
            Not Guilty in 80 of them (42%)
          </strong>
          .
        </p>

        <div className="mt-6 overflow-x-auto border border-obsidian-border">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-obsidian-border bg-obsidian-soft font-meta text-[11px] uppercase tracking-[0.14em] text-brass-light">
                <th className="px-4 py-3">Verdict Year</th>
                <th className="px-4 py-3 text-right">1st DWI (NG / Guilty)</th>
                <th className="px-4 py-3 text-right">2nd DWI (NG / Guilty)</th>
                <th className="px-4 py-3 text-right">Felony DWI (NG / Guilty)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-obsidian-border/70">
              {OCA_DWI_JURY_VERDICTS.map((r) => (
                <tr key={r.year} className="hover:bg-obsidian-soft/60">
                  <td className="px-4 py-3 font-meta font-semibold text-ivory">
                    {r.year}
                  </td>
                  <td className="px-4 py-3 text-right font-meta text-slate-200">
                    <span className="text-brass-light">{r.firstNotGuilty}</span>{" "}
                    / {r.firstGuilty}
                  </td>
                  <td className="px-4 py-3 text-right font-meta text-slate-200">
                    <span className="text-brass-light">{r.secondNotGuilty}</span>{" "}
                    / {r.secondGuilty}
                  </td>
                  <td className="px-4 py-3 text-right font-meta text-slate-200">
                    <span className="text-brass-light">{r.felonyNotGuilty}</span>{" "}
                    / {r.felonyGuilty}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-slate-400">
          Only a small fraction of DWI cases proceed to jury trial, and trials
          reflect cases neither side chose to settle. These official OCA figures
          do not predict how any individual trial will turn out.
        </p>
      </div>
    </div>
  );
}
