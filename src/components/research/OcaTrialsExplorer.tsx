"use client";

import { useState } from "react";
import {
  OCA_MISDEMEANOR_TRIALS,
  OCA_FELONY_TRIALS,
  OCA_FELONY_SENTENCING,
} from "@/data/research/oca-trials";

export function OcaTrialsExplorer() {
  const [court, setCourt] = useState<"misdemeanor" | "felony">("misdemeanor");

  const rows =
    court === "misdemeanor" ? OCA_MISDEMEANOR_TRIALS : OCA_FELONY_TRIALS;

  const totals = rows.reduce(
    (acc, r) => ({
      juryGuilty: acc.juryGuilty + r.juryGuilty,
      juryNotGuilty: acc.juryNotGuilty + r.juryNotGuilty,
      benchGuilty: acc.benchGuilty + r.benchGuilty,
      benchNotGuilty: acc.benchNotGuilty + r.benchNotGuilty,
      dismissals: acc.dismissals + r.dismissals,
      disposed: acc.disposed + r.disposed,
    }),
    {
      juryGuilty: 0,
      juryNotGuilty: 0,
      benchGuilty: 0,
      benchNotGuilty: 0,
      dismissals: 0,
      disposed: 0,
    }
  );

  const totalJuryVerdicts = totals.juryGuilty + totals.juryNotGuilty;
  const juryAcquittalRate = Math.round(
    (1000 * totals.juryNotGuilty) / Math.max(1, totalJuryVerdicts)
  ) / 10;

  const totalBenchVerdicts = totals.benchGuilty + totals.benchNotGuilty;
  const benchAcquittalRate = Math.round(
    (1000 * totals.benchNotGuilty) / Math.max(1, totalBenchVerdicts)
  ) / 10;

  const dismissalShare = Math.round(
    (1000 * totals.dismissals) / Math.max(1, totals.disposed)
  ) / 10;

  return (
    <div className="space-y-10">
      {/* Interactive Court Toggle Card */}
      <div className="border border-slate-line bg-ivory p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
              Official Texas OCA Court Activity Reports (2022–2025)
            </span>
            <h2 className="mt-1 font-editorial text-2xl font-medium text-ink sm:text-3xl">
              {court === "misdemeanor"
                ? "Harris County Misdemeanor Jury Verdicts"
                : "Harris County Felony District Court Verdicts"}
            </h2>
          </div>

          <div className="inline-flex border border-slate-line bg-alabaster p-1">
            <button
              type="button"
              onClick={() => setCourt("misdemeanor")}
              className={`px-4 py-2 font-meta text-xs uppercase tracking-[0.12em] transition-colors ${
                court === "misdemeanor"
                  ? "bg-obsidian text-ivory"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              Misdemeanor Courts
            </button>
            <button
              type="button"
              onClick={() => setCourt("felony")}
              className={`px-4 py-2 font-meta text-xs uppercase tracking-[0.12em] transition-colors ${
                court === "felony"
                  ? "bg-obsidian text-ivory"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              Felony District Courts
            </button>
          </div>
        </div>

        {/* 3 Big Summary KPIs */}
        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          <div className="border-t-2 border-brass bg-alabaster p-5">
            <div className="font-editorial text-4xl font-semibold text-obsidian">
              {juryAcquittalRate}%
            </div>
            <div className="mt-1 font-meta text-[11px] uppercase tracking-[0.12em] text-brass-dark">
              Jury Acquittal Rate (2022–2025)
            </div>
            <p className="mt-1.5 text-xs text-ink-muted">
              {totals.juryNotGuilty.toLocaleString()} Not Guilty vs.{" "}
              {totals.juryGuilty.toLocaleString()} Guilty verdicts
            </p>
          </div>

          <div className="border-t-2 border-obsidian bg-alabaster p-5">
            <div className="font-editorial text-4xl font-semibold text-obsidian">
              {benchAcquittalRate}%
            </div>
            <div className="mt-1 font-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              Bench Trial Acquittal Rate
            </div>
            <p className="mt-1.5 text-xs text-ink-muted">
              {totals.benchNotGuilty} Not Guilty vs. {totals.benchGuilty} Guilty
              by judge
            </p>
          </div>

          <div className="border-t-2 border-obsidian bg-alabaster p-5">
            <div className="font-editorial text-4xl font-semibold text-obsidian">
              {dismissalShare}%
            </div>
            <div className="mt-1 font-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              Overall Dismissal Share
            </div>
            <p className="mt-1.5 text-xs text-ink-muted">
              {totals.dismissals.toLocaleString()} dismissals out of{" "}
              {totals.disposed.toLocaleString()} disposed
            </p>
          </div>
        </div>

        {/* Year-by-Year Visual Split Bars */}
        <div className="mt-8 space-y-4">
          {rows.map((r) => {
            const total = r.juryGuilty + r.juryNotGuilty;
            const ngPct = Math.round((100 * r.juryNotGuilty) / Math.max(1, total));
            const gPct = 100 - ngPct;
            return (
              <div key={r.year} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-meta font-semibold text-ink">
                    {r.year} Jury Verdicts ({total} trials)
                  </span>
                  <span className="font-meta text-ink-muted">
                    <strong className="text-brass-dark">
                      {r.juryNotGuilty} Not Guilty ({ngPct}%)
                    </strong>{" "}
                    · {r.juryGuilty} Guilty ({gPct}%)
                  </span>
                </div>
                <div className="flex h-7 w-full overflow-hidden bg-parchment">
                  <div
                    className="flex items-center bg-brass px-2.5 font-meta text-[11px] font-semibold text-obsidian transition-all duration-300"
                    style={{ width: `${ngPct}%` }}
                  >
                    {ngPct >= 18 ? `${ngPct}% NG` : ""}
                  </div>
                  <div
                    className="flex items-center justify-end bg-obsidian px-2.5 font-meta text-[11px] font-medium text-ivory transition-all duration-300"
                    style={{ width: `${gPct}%` }}
                  >
                    {gPct >= 22 ? `${gPct}% Guilty` : ""}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Felony Sentencing Shift Table (2022–2025 OCA) */}
      <div className="border border-slate-line bg-ivory p-6 sm:p-8">
        <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
          Harris County Felony District Courts · Sentencing Trends
        </span>
        <h3 className="mt-1 font-editorial text-2xl font-medium text-ink sm:text-3xl">
          How Felony Sentences Have Shifted (2022–2025)
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          Official OCA felony sentencing reports reveal two major trends in
          Harris County: TDCJ prison sentences declined <strong>29%</strong>{" "}
          from 2022 to 2025 while <strong>Local Jail sentences</strong> (often
          via Texas Penal Code § 12.44 reductions) climbed to{" "}
          <strong>10,800</strong>—and granted felony{" "}
          <strong>Motions to Revoke</strong> surged <strong>+56%</strong>.
        </p>

        <div className="mt-6 overflow-x-auto border border-slate-line">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-line bg-obsidian font-meta text-[11px] uppercase tracking-[0.12em] text-ivory">
                <th className="px-4 py-3">Year</th>
                <th className="px-4 py-3 text-right">Prison (TDCJ)</th>
                <th className="px-4 py-3 text-right">State Jail</th>
                <th className="px-4 py-3 text-right">Local Jail (§ 12.44)</th>
                <th className="px-4 py-3 text-right">Deferred Adj.</th>
                <th className="px-4 py-3 text-right">MTRs Revoked</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-line">
              {OCA_FELONY_SENTENCING.map((s) => (
                <tr key={s.year} className="hover:bg-alabaster">
                  <td className="px-4 py-3 font-meta font-semibold text-ink">
                    {s.year}
                  </td>
                  <td className="px-4 py-3 text-right font-meta text-ink-muted">
                    {s.prison.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right font-meta text-ink-muted">
                    {s.stateJail.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right font-meta font-semibold text-brass-dark">
                    {s.localJail.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right font-meta text-ink-muted">
                    {s.deferred.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right font-meta text-ink">
                    {s.mtrGranted.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
