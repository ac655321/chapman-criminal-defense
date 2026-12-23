"use client";

import { useState } from "react";
import rawData from "@/data/research/harris-bonds.json";

interface BondRow {
  total: number;
  denied: number;
  unsecured: number;
  referMag: number;
  pricedCount: number;
  p25: number | null;
  median: number | null;
  p75: number | null;
  p90: number | null;
}

interface BondsDataset {
  asOf: string;
  years: string[];
  charges: [string, string, string][];
  byYear: Record<string, Record<string, BondRow>>;
}

const DATA = rawData as unknown as BondsDataset;

function fmtUsd(n: number | null): string {
  if (n === null) return "—";
  return `$${n.toLocaleString("en-US")}`;
}

function fmtPct(n: number, d: number): string {
  if (n < 0) return "<10 cases";
  if (!d) return "—";
  const p = (100 * n) / d;
  if (p > 0 && p < 1) return "<1%";
  return `${Math.round(p * 10) / 10}%`;
}

export function HarrisBondsExplorer() {
  const [year, setYear] = useState("2025");
  const [charge, setCharge] = useState("afv");

  const yearSet = DATA.byYear[`y${year}`];
  const g = yearSet[charge] ?? yearSet.all;
  const label =
    DATA.charges.find((c) => c[0] === charge)?.[1] ?? "All Criminal Charges";

  const summaryCharges = DATA.charges.filter((c) =>
    ["all", "allMisd", "allFel"].includes(c[0])
  );
  const misdCharges = DATA.charges.filter(
    (c) => c[2] === "misd" && c[0] !== "allMisd"
  );
  const felCharges = DATA.charges.filter(
    (c) => c[2] === "fel" && c[0] !== "allFel"
  );

  // Comparison list sorted by median bond descending
  const compared = DATA.charges
    .filter((c) => !["all", "allMisd", "allFel"].includes(c[0]))
    .map(([k, lbl, grp]) => ({
      key: k,
      label: lbl,
      grp,
      row: yearSet[k],
    }))
    .filter((x) => x.row && x.row.total >= 20 && x.row.median !== null)
    .sort((a, b) => (b.row.median ?? 0) - (a.row.median ?? 0));

  const maxMed = Math.max(1, ...compared.map((c) => c.row.median ?? 0));

  return (
    <div className="space-y-10">
      {/* Main Interactive Bail Lookup Card */}
      <div className="border border-slate-line bg-ivory p-6 sm:p-8">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <label
              htmlFor="bond-charge-select"
              className="mb-2 block font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark"
            >
              1. Choose a Harris County Offense
            </label>
            <select
              id="bond-charge-select"
              value={charge}
              onChange={(e) => setCharge(e.target.value)}
              className="w-full border border-slate-line bg-white px-4 py-3 text-sm font-medium text-ink focus:border-brass-dark focus:outline-none"
            >
              <optgroup label="Harris County Totals">
                {summaryCharges.map(([k, lbl]) => (
                  <option key={k} value={k}>
                    {lbl}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Misdemeanor Offenses">
                {misdCharges.map(([k, lbl]) => (
                  <option key={k} value={k}>
                    {lbl}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Felony Offenses">
                {felCharges.map(([k, lbl]) => (
                  <option key={k} value={k}>
                    {lbl}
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
              {DATA.years.map((y) => (
                <button
                  key={y}
                  type="button"
                  aria-pressed={y === year}
                  onClick={() => setYear(y)}
                  className={`px-3.5 py-2.5 font-meta text-xs uppercase tracking-[0.1em] transition-colors ${
                    y === year
                      ? "bg-obsidian text-ivory"
                      : "border border-slate-line bg-alabaster text-ink-muted hover:border-brass-dark hover:text-ink"
                  }`}
                >
                  {y}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Key Bond Metrics */}
        <div className="mt-7 grid gap-4 border-t border-slate-line pt-7 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-t-2 border-brass bg-alabaster p-4">
            <div className="font-editorial text-3xl font-semibold text-obsidian sm:text-4xl">
              {fmtUsd(g.median)}
            </div>
            <div className="mt-1 font-meta text-[10px] uppercase tracking-[0.14em] text-brass-dark">
              Typical (Median) Bond
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              {g.total.toLocaleString()} cases filed in {year}
            </p>
          </div>

          <div className="border-t-2 border-obsidian bg-alabaster p-4">
            <div className="font-editorial text-2xl font-semibold text-obsidian sm:text-3xl">
              {g.p25 !== null && g.p75 !== null
                ? `${fmtUsd(g.p25)} – ${fmtUsd(g.p75)}`
                : "—"}
            </div>
            <div className="mt-1 font-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Middle Half (25th–75th)
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              90th percentile: {fmtUsd(g.p90)}
            </p>
          </div>

          <div className="border-t-2 border-obsidian bg-alabaster p-4">
            <div className="font-editorial text-3xl font-semibold text-obsidian sm:text-4xl">
              {fmtPct(g.denied, g.total)}
            </div>
            <div className="mt-1 font-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Bond Denied (&ldquo;No Bond&rdquo;)
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              {g.denied < 0
                ? "Fewer than 10 cases"
                : `${g.denied.toLocaleString()} cases denied`}
            </p>
          </div>

          <div className="border-t-2 border-obsidian bg-alabaster p-4">
            <div className="font-editorial text-3xl font-semibold text-obsidian sm:text-4xl">
              {fmtPct(g.unsecured, g.total)}
            </div>
            <div className="mt-1 font-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Unsecured GOB Eligible
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              $100 General Order Personal Bond
            </p>
          </div>
        </div>

        {/* Plain-English Cost Context */}
        <div className="mt-6 border-l-2 border-brass bg-parchment px-5 py-4 text-sm leading-relaxed text-ink">
          <strong>{label} ({year}): </strong>
          {g.unsecured > 0 && g.unsecured / Math.max(1, g.total) > 0.45 ? (
            <>
              A large share (<strong>{fmtPct(g.unsecured, g.total)}</strong>) of
              these Harris County misdemeanor cases qualified for an{" "}
              <strong>Unsecured General Order Bond ($100 personal bond)</strong>{" "}
              without needing a private bail bondsman—unless prior holds,
              warrants, or bond violations applied.
            </>
          ) : g.median ? (
            <>
              Half of priced bonds were set at or below{" "}
              <strong>{fmtUsd(g.median)}</strong> (typical range{" "}
              <strong>
                {fmtUsd(g.p25)} to {fmtUsd(g.p75)}
              </strong>
              ). Through a commercial Houston bail bondsman charging a standard
              10% non-refundable premium, a {fmtUsd(g.median)} surety bond
              typically costs around{" "}
              <strong>{fmtUsd(Math.round(g.median * 0.1))}</strong> upfront
              (whereas posting cash directly with the county is refunded after
              the case concludes, minus small statutory fees).
            </>
          ) : (
            <>Bond amounts vary substantially based on criminal history and court settings.</>
          )}
        </div>
      </div>

      {/* Clickable Charge-by-Charge Bond Comparison */}
      <div className="border border-slate-line bg-ivory p-6 sm:p-8">
        <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
          Side-by-Side Bail Comparison ({year})
        </span>
        <h3 className="mt-1 font-editorial text-2xl font-medium text-ink sm:text-3xl">
          Median Harris County Bond Amounts Across 30 Offenses
        </h3>
        <p className="mt-1 text-sm text-ink-muted">
          Click any offense below to view its full 25th–90th percentile range,
          bond-denied share, and unsecured GOB eligibility above.
        </p>

        <div className="mt-6 space-y-1.5">
          {compared.map(({ key, label: lbl, row }) => {
            const isSelected = key === charge;
            const barW = Math.max(
              2,
              Math.round((100 * (row.median ?? 0)) / maxMed)
            );
            return (
              <button
                key={key}
                type="button"
                onClick={() => setCharge(key)}
                className={`grid w-full items-center gap-2 px-3 py-2 text-left transition-colors sm:grid-cols-12 sm:gap-4 ${
                  isSelected
                    ? "bg-obsidian text-ivory"
                    : "text-ink hover:bg-parchment/80"
                }`}
              >
                <span className="text-xs font-medium sm:col-span-5 sm:text-sm">
                  {lbl}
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
                      style={{ width: `${barW}%` }}
                    />
                  </div>
                  <span
                    className={`w-36 shrink-0 text-right font-meta text-xs ${
                      isSelected ? "text-brass-light" : "text-ink-muted"
                    }`}
                  >
                    <strong>{fmtUsd(row.median)}</strong>{" "}
                    <span className="opacity-75">
                      ({row.total.toLocaleString()})
                    </span>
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
