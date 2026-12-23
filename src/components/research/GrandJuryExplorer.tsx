"use client";

import { useState } from "react";
import rawData from "@/data/research/harris-grand-jury.json";

interface GjRow {
  total: number;
  indicted: number;
  noBill: number;
  noBillPct: number | null;
}

interface GjDataset {
  asOf: string;
  years: string[];
  charges: [string, string][];
  byYear: Record<string, Record<string, GjRow>>;
}

const DATA = rawData as unknown as GjDataset;

export function GrandJuryExplorer() {
  const [year, setYear] = useState("2024");
  const yearSet = DATA.byYear[`y${year}`];
  const overall = yearSet.allFel;

  const ranked = DATA.charges
    .filter(([k]) => k !== "allFel")
    .map(([k, label]) => ({
      key: k,
      label,
      row: yearSet[k],
    }))
    .filter((x) => x.row && x.row.total >= 50 && x.row.noBillPct !== null)
    .sort((a, b) => (b.row.noBillPct ?? 0) - (a.row.noBillPct ?? 0));

  const maxPct = Math.max(1, ...ranked.map((r) => r.row.noBillPct ?? 0));

  return (
    <div className="border border-slate-line bg-ivory p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
            Harris County District Clerk Grand Jury Actions ({year})
          </span>
          <h2 className="mt-1 font-editorial text-2xl font-medium text-ink sm:text-3xl">
            Felony Indictments vs. Grand Jury No-Bills
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {DATA.years.map((y) => (
            <button
              key={y}
              type="button"
              onClick={() => setYear(y)}
              className={`px-3.5 py-2 font-meta text-xs ${
                y === year
                  ? "bg-obsidian text-ivory"
                  : "border border-slate-line bg-alabaster text-ink-muted hover:border-brass-dark"
              }`}
            >
              {y}
            </button>
          ))}
        </div>
      </div>

      {/* 3 Big KPIs */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="border-t-2 border-brass bg-alabaster p-4">
          <div className="font-editorial text-4xl font-semibold text-obsidian">
            {overall.noBillPct !== null ? `${overall.noBillPct}%` : "—"}
          </div>
          <div className="mt-1 font-meta text-[11px] uppercase tracking-[0.12em] text-brass-dark">
            Overall Felony No-Bill Rate
          </div>
          <p className="mt-1 text-xs text-ink-muted">
            {overall.noBill > 0
              ? `${overall.noBill.toLocaleString()} No-Bills`
              : "—"}{" "}
            in {year}
          </p>
        </div>

        <div className="border-t-2 border-obsidian bg-alabaster p-4">
          <div className="font-editorial text-4xl font-semibold text-obsidian">
            {overall.indicted.toLocaleString()}
          </div>
          <div className="mt-1 font-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Felony Indictments (True Bills)
          </div>
          <p className="mt-1 text-xs text-ink-muted">
            {Math.round(1000 - (overall.noBillPct ?? 0) * 10) / 10}% indicted
          </p>
        </div>

        <div className="border-t-2 border-obsidian bg-alabaster p-4">
          <div className="font-editorial text-4xl font-semibold text-obsidian">
            {overall.total.toLocaleString()}
          </div>
          <div className="mt-1 font-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Total Grand Jury Actions
          </div>
          <p className="mt-1 text-xs text-ink-muted">Filed in {year}</p>
        </div>
      </div>

      {/* Charge-by-Charge Bar Chart */}
      <div className="mt-8 border-t border-slate-line pt-7">
        <h3 className="font-editorial text-2xl font-medium text-ink">
          Which Felony Charges Get No-Billed Most Often? ({year})
        </h3>
        <p className="mt-1 text-xs text-ink-muted">
          Showing felony offenses with at least 10 recorded No-Bills and 50
          Grand Jury actions.
        </p>

        <div className="mt-5 space-y-3.5">
          {ranked.map(({ key, label, row }) => {
            const pct = row.noBillPct ?? 0;
            const w = Math.max(4, Math.round((100 * pct) / maxPct));
            return (
              <div
                key={key}
                className="grid items-center gap-2 sm:grid-cols-12 sm:gap-4"
              >
                <div className="text-sm font-medium text-ink sm:col-span-5">
                  {label}
                </div>
                <div className="flex items-center gap-3 sm:col-span-7">
                  <div className="h-3.5 flex-1 bg-parchment">
                    <div
                      className="h-full bg-brass transition-all duration-300"
                      style={{ width: `${w}%` }}
                    />
                  </div>
                  <span className="w-36 shrink-0 text-right font-meta text-xs text-ink-muted">
                    <strong className="text-ink">{pct}%</strong> ({row.noBill}{" "}
                    of {row.total.toLocaleString()})
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
