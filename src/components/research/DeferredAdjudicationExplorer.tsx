"use client";

import { useState } from "react";
import rawData from "@/data/research/harris-deferred.json";

interface CohortRow {
  year: string;
  placed: number;
  resolved: number;
  completed: number;
  revoked: number;
  unsat: number;
  stillOpen: number;
  compPct: number;
  revPct: number;
  unsatPct: number;
  openPct: number;
}

interface ChargeRow extends CohortRow {
  key: string;
  label: string;
  group: "misd" | "fel";
}

interface DeferredDataset {
  asOf: string;
  cohorts: {
    misdemeanor: CohortRow[];
    felony: CohortRow[];
  };
  byCharge: ChargeRow[];
}

const DATA = rawData as unknown as DeferredDataset;

export function DeferredAdjudicationExplorer() {
  const [filter, setFilter] = useState<"all" | "misd" | "fel">("all");
  const [cohortTab, setCohortTab] = useState<"felony" | "misdemeanor">("felony");

  const visibleCharges = DATA.byCharge.filter(
    (c) => filter === "all" || c.group === filter
  );

  const m2020 = DATA.cohorts.misdemeanor[0];
  const f2020 = DATA.cohorts.felony[0];
  const cohortRows = DATA.cohorts[cohortTab];

  return (
    <div className="space-y-10">
      {/* Side-by-Side Misdemeanor vs. Felony Mature Cohort Snapshot */}
      <div className="border border-slate-line bg-ivory p-6 sm:p-8">
        <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
          2020 Mature Cohort (6 Years Tracked Through {DATA.asOf})
        </span>
        <h2 className="mt-1 font-editorial text-2xl font-medium text-ink sm:text-3xl">
          The Sharp Divide: Misdemeanor vs. Felony Deferred Adjudication
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          Because supervision lasts anywhere from 1 to 10 years, the{" "}
          <strong>2020 filing cohort</strong> provides the clearest look at
          final outcomes. Notice how often misdemeanor clients finish cleanly
          versus felony clients:
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {/* Misdemeanor Card */}
          <div className="border border-slate-line bg-alabaster p-5">
            <div className="flex items-center justify-between">
              <span className="font-meta text-[11px] uppercase tracking-[0.14em] text-brass-dark">
                Misdemeanor Deferred (2020)
              </span>
              <span className="font-meta text-[10px] text-ink-muted">
                {m2020.placed.toLocaleString()} placed · {m2020.openPct}% open
              </span>
            </div>
            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-editorial text-5xl font-semibold text-obsidian">
                {m2020.compPct}%
              </span>
              <span className="text-sm font-medium text-ink">
                completed successfully
              </span>
            </div>
            <div className="mt-4 flex h-6 w-full overflow-hidden">
              <div
                className="flex items-center bg-brass px-2 font-meta text-[10px] font-semibold text-obsidian"
                style={{ width: `${Math.round(m2020.compPct)}%` }}
              >
                {Math.round(m2020.compPct)}% Completed
              </div>
              <div
                className="bg-slate-400"
                style={{ width: `${Math.round(m2020.unsatPct)}%` }}
                title={`Unsatisfactory: ${m2020.unsatPct}%`}
              />
              <div
                className="flex items-center justify-center bg-red-800 px-1 font-meta text-[10px] text-white"
                style={{ width: `${Math.round(m2020.revPct)}%` }}
              >
                {Math.round(m2020.revPct)}%
              </div>
            </div>
            <p className="mt-3 text-xs text-ink-muted">
              Of resolved cases: <strong>{m2020.revPct}%</strong> revoked /
              adjudicated · <strong>{m2020.unsatPct}%</strong> unsatisfactory
              termination.
            </p>
          </div>

          {/* Felony Card */}
          <div className="border border-slate-line bg-alabaster p-5">
            <div className="flex items-center justify-between">
              <span className="font-meta text-[11px] uppercase tracking-[0.14em] text-brass-dark">
                Felony Deferred (2020)
              </span>
              <span className="font-meta text-[10px] text-ink-muted">
                {f2020.placed.toLocaleString()} placed · {f2020.openPct}% open
              </span>
            </div>
            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-editorial text-5xl font-semibold text-obsidian">
                {f2020.compPct}%
              </span>
              <span className="text-sm font-medium text-ink">
                completed ({f2020.revPct}% revoked)
              </span>
            </div>
            <div className="mt-4 flex h-6 w-full overflow-hidden">
              <div
                className="flex items-center bg-brass px-2 font-meta text-[10px] font-semibold text-obsidian"
                style={{ width: `${Math.round(f2020.compPct)}%` }}
              >
                {Math.round(f2020.compPct)}% Completed
              </div>
              <div
                className="bg-slate-400"
                style={{ width: `${Math.round(f2020.unsatPct)}%` }}
                title={`Unsatisfactory: ${f2020.unsatPct}%`}
              />
              <div
                className="flex items-center justify-end bg-red-800 px-2 font-meta text-[10px] font-semibold text-white"
                style={{ width: `${Math.round(f2020.revPct)}%` }}
              >
                {Math.round(f2020.revPct)}% Revoked
              </div>
            </div>
            <p className="mt-3 text-xs text-ink-muted">
              Of resolved cases: <strong>{f2020.revPct}%</strong> adjudicated
              into a final felony conviction · <strong>{f2020.unsatPct}%</strong>{" "}
              unsatisfactory termination.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Charge-by-Charge Stacked Bar Chart */}
      <div className="border border-slate-line bg-ivory p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
              2020–2022 Filing Cohorts Combined · Share of Resolved Cases
            </span>
            <h2 className="mt-1 font-editorial text-2xl font-medium text-ink sm:text-3xl">
              Completion vs. Revocation by Specific Charge
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              ["all", "All Charges"],
              ["misd", "Misdemeanors"],
              ["fel", "Felonies"],
            ].map(([id, lbl]) => (
              <button
                key={id}
                type="button"
                onClick={() => setFilter(id as "all" | "misd" | "fel")}
                className={`px-3 py-1.5 font-meta text-[11px] uppercase tracking-[0.1em] transition-colors ${
                  filter === id
                    ? "bg-obsidian text-ivory"
                    : "border border-slate-line bg-alabaster text-ink-muted hover:border-brass-dark"
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-meta text-[11px] text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-brass" /> Completed Successfully
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-slate-400" /> Unsatisfactory Term.
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-red-800" /> Revoked / Adjudicated
          </span>
        </div>

        <div className="mt-6 space-y-4">
          {visibleCharges.map((c) => (
            <div
              key={c.key}
              className="grid items-center gap-2 sm:grid-cols-12 sm:gap-4"
            >
              <div className="sm:col-span-5">
                <div className="text-sm font-medium text-ink">{c.label}</div>
                <div className="font-meta text-[10px] text-ink-muted">
                  {c.placed.toLocaleString()} placed · {c.resolved.toLocaleString()}{" "}
                  resolved ·{" "}
                  <span
                    className={
                      c.openPct >= 35 ? "font-semibold text-brass-dark" : ""
                    }
                  >
                    {c.openPct}% still open
                  </span>
                </div>
              </div>

              <div className="sm:col-span-7">
                <div className="flex h-7 w-full overflow-hidden bg-parchment">
                  <div
                    className="flex items-center bg-brass px-2 font-meta text-[11px] font-semibold text-obsidian"
                    style={{ width: `${c.compPct}%` }}
                    title={`Completed: ${c.compPct}% (${c.completed})`}
                  >
                    {c.compPct >= 20 ? `${Math.round(c.compPct)}%` : ""}
                  </div>
                  <div
                    className="bg-slate-400"
                    style={{ width: `${c.unsatPct}%` }}
                    title={`Unsatisfactory termination: ${c.unsatPct}% (${c.unsat})`}
                  />
                  <div
                    className="flex items-center justify-end bg-red-800 px-2 font-meta text-[11px] font-semibold text-white"
                    style={{ width: `${c.revPct}%` }}
                    title={`Revoked / Adjudicated: ${c.revPct}% (${c.revoked})`}
                  >
                    {c.revPct >= 14 ? `${Math.round(c.revPct)}%` : ""}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 border-t border-slate-line pt-4 text-xs leading-relaxed text-ink-muted">
          <strong>Important note on long-term probations:</strong> Charges with
          5-to-10-year deferred terms—such as Aggravated Robbery (49.6% still
          open)—show higher early revocation shares because revocations happen
          in years 1–2 while successful completions take years to close. Also,
          records sealed later via an Order of Nondisclosure may be absent from
          public files (though Family Violence deferred adjudication{" "}
          <em>cannot</em> be sealed under Tex. Gov&apos;t Code § 411.074).
        </p>
      </div>

      {/* Year-by-Year Cohort Table (2020–2024) */}
      <div className="border border-slate-line bg-ivory p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
              Cohort Maturity Curve (2020–2024)
            </span>
            <h3 className="mt-1 font-editorial text-2xl font-medium text-ink">
              Outcomes by Year Filed ({cohortTab === "felony" ? "Felonies" : "Misdemeanors"})
            </h3>
          </div>
          <div className="inline-flex border border-slate-line bg-alabaster p-1">
            <button
              type="button"
              onClick={() => setCohortTab("felony")}
              className={`px-3 py-1.5 font-meta text-xs uppercase ${
                cohortTab === "felony"
                  ? "bg-obsidian text-ivory"
                  : "text-ink-muted"
              }`}
            >
              Felony
            </button>
            <button
              type="button"
              onClick={() => setCohortTab("misdemeanor")}
              className={`px-3 py-1.5 font-meta text-xs uppercase ${
                cohortTab === "misdemeanor"
                  ? "bg-obsidian text-ivory"
                  : "text-ink-muted"
              }`}
            >
              Misdemeanor
            </button>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto border border-slate-line">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-line bg-obsidian font-meta text-[11px] uppercase tracking-[0.12em] text-ivory">
                <th className="px-4 py-3">Filed</th>
                <th className="px-4 py-3 text-right">Placed</th>
                <th className="px-4 py-3 text-right">Completed*</th>
                <th className="px-4 py-3 text-right">Revoked*</th>
                <th className="px-4 py-3 text-right">Unsat.*</th>
                <th className="px-4 py-3 text-right">Still Open</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-line">
              {cohortRows.map((r) => (
                <tr key={r.year} className="hover:bg-alabaster">
                  <td className="px-4 py-3 font-meta font-semibold text-ink">
                    {r.year}
                  </td>
                  <td className="px-4 py-3 text-right font-meta text-ink-muted">
                    {r.placed.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right font-meta font-semibold text-brass-dark">
                    {r.compPct}%
                  </td>
                  <td className="px-4 py-3 text-right font-meta font-semibold text-red-900">
                    {r.revPct}%
                  </td>
                  <td className="px-4 py-3 text-right font-meta text-ink-muted">
                    {r.unsatPct}%
                  </td>
                  <td className="px-4 py-3 text-right font-meta text-ink-muted">
                    {r.openPct}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-ink-muted">
          * Percentages for Completed, Revoked, and Unsatisfactory are shares of
          resolved cases; newer years (2023–2024) still have many multi-year
          supervisions in progress.
        </p>
      </div>
    </div>
  );
}
