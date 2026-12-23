"use client";

import { useState } from "react";
import type { OcaChartType } from "@/lib/oca-reports";
import {
  OCA_MTR_DATA,
  OCA_SENTENCING_DATA,
  OCA_COUNSEL_DATA,
  OCA_MENTAL_HEALTH_DATA,
  OCA_SOLICITATION_DATA,
  OCA_BACKLOG_DATA,
  OCA_SUPPRESS_DATA,
} from "@/data/research/oca-extended";

export function OcaReportCharts({ chartType }: { chartType: OcaChartType }) {
  switch (chartType) {
    case "probation-revocations":
      return <ProbationRevocationsChart />;
    case "felony-sentencing":
      return <FelonySentencingChart />;
    case "appointed-vs-retained":
      return <AppointedVsRetainedChart />;
    case "mental-health":
      return <MentalHealthChart />;
    case "solicitation-trafficking":
      return <SolicitationTraffickingChart />;
    case "court-backlog":
      return <CourtBacklogChart />;
    case "motions-to-suppress":
      return <MotionsToSuppressChart />;
  }
}

function ProbationRevocationsChart() {
  const [court, setCourt] = useState<"felony" | "misdemeanor">("felony");

  const rows = OCA_MTR_DATA.map((r) => {
    const granted = court === "felony" ? r.felGranted : r.misdGranted;
    const denied = court === "felony" ? r.felDenied : r.misdDenied;
    const total = granted + denied;
    const survivedPct = Math.round((1000 * denied) / total) / 10;
    return { year: r.year, granted, denied, total, survivedPct };
  });

  const totGranted = rows.reduce((s, r) => s + r.granted, 0);
  const totDenied = rows.reduce((s, r) => s + r.denied, 0);
  const totSurvivedPct = Math.round((1000 * totDenied) / (totGranted + totDenied)) / 10;

  return (
    <div className="border border-slate-line bg-ivory p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
            Texas OCA Motions to Revoke · Harris County (2022–2025)
          </span>
          <h2 className="mt-1 font-editorial text-2xl font-medium text-ink sm:text-3xl">
            {court === "felony" ? "Felony" : "Misdemeanor"} Motions to Revoke:
            Denied/Continued vs. Revoked
          </h2>
        </div>
        <div className="inline-flex border border-slate-line bg-alabaster p-1">
          <button
            type="button"
            onClick={() => setCourt("felony")}
            className={`px-3.5 py-2 font-meta text-xs uppercase tracking-[0.1em] ${
              court === "felony"
                ? "bg-obsidian text-ivory"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            Felony Courts
          </button>
          <button
            type="button"
            onClick={() => setCourt("misdemeanor")}
            className={`px-3.5 py-2 font-meta text-xs uppercase tracking-[0.1em] ${
              court === "misdemeanor"
                ? "bg-obsidian text-ivory"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            Misdemeanor Courts
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="border-t-2 border-brass bg-alabaster p-4">
          <div className="font-editorial text-4xl font-semibold text-obsidian">
            {totSurvivedPct}%
          </div>
          <div className="mt-1 font-meta text-[11px] uppercase tracking-[0.12em] text-brass-dark">
            Denied or Continued (4-Yr Avg)
          </div>
        </div>
        <div className="border-t-2 border-obsidian bg-alabaster p-4">
          <div className="font-editorial text-4xl font-semibold text-obsidian">
            {totDenied.toLocaleString()}
          </div>
          <div className="mt-1 font-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Probation Saved / Continued
          </div>
        </div>
        <div className="border-t-2 border-obsidian bg-alabaster p-4">
          <div className="font-editorial text-4xl font-semibold text-obsidian">
            {totGranted.toLocaleString()}
          </div>
          <div className="mt-1 font-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Granted / Revoked (2022–2025)
          </div>
        </div>
      </div>

      <div className="mt-7 space-y-4">
        {rows.map((r) => {
          const revPct = Math.round(100 - r.survivedPct);
          const survPct = Math.round(r.survivedPct);
          return (
            <div key={r.year} className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-meta font-semibold text-ink">
                  {r.year} ({r.total.toLocaleString()} MTR rulings)
                </span>
                <span className="font-meta text-ink-muted">
                  <strong className="text-brass-dark">
                    {r.denied.toLocaleString()} Denied/Continued ({r.survivedPct}%)
                  </strong>{" "}
                  · {r.granted.toLocaleString()} Revoked ({revPct}%)
                </span>
              </div>
              <div className="flex h-7 w-full overflow-hidden bg-parchment">
                <div
                  className="flex items-center bg-brass px-2.5 font-meta text-[11px] font-semibold text-obsidian"
                  style={{ width: `${survPct}%` }}
                >
                  {survPct}% Saved
                </div>
                <div
                  className="flex items-center justify-end bg-obsidian px-2.5 font-meta text-[11px] text-ivory"
                  style={{ width: `${revPct}%` }}
                >
                  {revPct}% Revoked
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FelonySentencingChart() {
  const [year, setYear] = useState<number>(2025);
  const row =
    OCA_SENTENCING_DATA.find((r) => r.year === year) ?? OCA_SENTENCING_DATA[3];
  const convTotal = row.prison + row.stateJail + row.localJail + row.probation;

  const bars = [
    { label: "Local Jail (incl. § 12.44 reductions)", n: row.localJail, highlight: true },
    { label: "Texas Prison (TDCJ)", n: row.prison, highlight: false },
    { label: "State Jail Facility", n: row.stateJail, highlight: false },
    { label: "Straight Probation / Supervision", n: row.probation, highlight: false },
  ];

  return (
    <div className="border border-slate-line bg-ivory p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
            Texas OCA Felony District Court Sentencing ({year})
          </span>
          <h2 className="mt-1 font-editorial text-2xl font-medium text-ink sm:text-3xl">
            Prison vs. State Jail vs. Local Jail (§ 12.44)
          </h2>
        </div>
        <div className="flex gap-1.5">
          {OCA_SENTENCING_DATA.map((d) => (
            <button
              key={d.year}
              type="button"
              onClick={() => setYear(d.year)}
              className={`px-3 py-2 font-meta text-xs ${
                d.year === year
                  ? "bg-obsidian text-ivory"
                  : "border border-slate-line bg-alabaster text-ink-muted hover:border-brass-dark"
              }`}
            >
              {d.year}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="border-t-2 border-brass bg-alabaster p-4">
          <div className="font-editorial text-3xl font-semibold text-obsidian">
            {Math.round((100 * row.localJail) / convTotal)}%
          </div>
          <div className="mt-1 font-meta text-[11px] uppercase tracking-[0.12em] text-brass-dark">
            Convictions Sentenced to Local Jail
          </div>
          <p className="mt-1 text-xs text-ink-muted">
            {row.localJail.toLocaleString()} of {convTotal.toLocaleString()} sentences
          </p>
        </div>
        <div className="border-t-2 border-obsidian bg-alabaster p-4">
          <div className="font-editorial text-3xl font-semibold text-obsidian">
            {row.deferred.toLocaleString()}
          </div>
          <div className="mt-1 font-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Placed on Deferred Adjudication
          </div>
          <p className="mt-1 text-xs text-ink-muted">No final felony conviction</p>
        </div>
        <div className="border-t-2 border-obsidian bg-alabaster p-4">
          <div className="font-editorial text-3xl font-semibold text-obsidian">
            {row.dismissals.toLocaleString()}
          </div>
          <div className="mt-1 font-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Felony Cases Dismissed ({year})
          </div>
          <p className="mt-1 text-xs text-ink-muted">Outright felony dismissals</p>
        </div>
      </div>

      <div className="mt-7 space-y-4">
        {bars.map((b) => {
          const pct = Math.round((100 * b.n) / convTotal);
          return (
            <div key={b.label} className="grid items-center gap-2 sm:grid-cols-12">
              <div className="text-sm font-medium text-ink sm:col-span-5">
                {b.label}
              </div>
              <div className="flex items-center gap-3 sm:col-span-7">
                <div className="h-3.5 flex-1 bg-parchment">
                  <div
                    className={`h-full transition-all duration-300 ${
                      b.highlight ? "bg-brass" : "bg-obsidian"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-28 shrink-0 text-right font-meta text-xs text-ink-muted">
                  <strong className="text-ink">{pct}%</strong> ({b.n.toLocaleString()})
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AppointedVsRetainedChart() {
  const [court, setCourt] = useState<"felony" | "misdemeanor">("felony");

  const rows = OCA_COUNSEL_DATA.map((r) => {
    const appt = court === "felony" ? r.felAppointed : r.misdAppointed;
    const ret = court === "felony" ? r.felRetained : r.misdRetained;
    const tot = appt + ret;
    return {
      year: r.year,
      appt,
      ret,
      tot,
      retPct: Math.round((1000 * ret) / tot) / 10,
      apptPct: Math.round((1000 * appt) / tot) / 10,
    };
  });

  const totAppt = rows.reduce((s, r) => s + r.appt, 0);
  const totRet = rows.reduce((s, r) => s + r.ret, 0);
  const avgRet = Math.round((1000 * totRet) / (totAppt + totRet)) / 10;

  return (
    <div className="border border-slate-line bg-ivory p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
            Texas OCA Representation Data · Harris County (2022–2025)
          </span>
          <h2 className="mt-1 font-editorial text-2xl font-medium text-ink sm:text-3xl">
            Court-Appointed vs. Retained Counsel ({court === "felony" ? "Felonies" : "Misdemeanors"})
          </h2>
        </div>
        <div className="inline-flex border border-slate-line bg-alabaster p-1">
          <button
            type="button"
            onClick={() => setCourt("felony")}
            className={`px-3.5 py-2 font-meta text-xs uppercase tracking-[0.1em] ${
              court === "felony" ? "bg-obsidian text-ivory" : "text-ink-muted"
            }`}
          >
            Felony
          </button>
          <button
            type="button"
            onClick={() => setCourt("misdemeanor")}
            className={`px-3.5 py-2 font-meta text-xs uppercase tracking-[0.1em] ${
              court === "misdemeanor" ? "bg-obsidian text-ivory" : "text-ink-muted"
            }`}
          >
            Misdemeanor
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="border-t-2 border-obsidian bg-alabaster p-4">
          <div className="font-editorial text-3xl font-semibold text-obsidian">
            {totAppt.toLocaleString()}
          </div>
          <div className="mt-1 font-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Appointed Cases (2022–2025)
          </div>
        </div>
        <div className="border-t-2 border-brass bg-alabaster p-4">
          <div className="font-editorial text-3xl font-semibold text-obsidian">
            {totRet.toLocaleString()}
          </div>
          <div className="mt-1 font-meta text-[11px] uppercase tracking-[0.12em] text-brass-dark">
            Retained Counsel Cases
          </div>
        </div>
        <div className="border-t-2 border-obsidian bg-alabaster p-4">
          <div className="font-editorial text-3xl font-semibold text-obsidian">
            {avgRet}%
          </div>
          <div className="mt-1 font-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            Private Retained Share
          </div>
        </div>
      </div>

      <div className="mt-7 space-y-4">
        {rows.map((r) => (
          <div key={r.year} className="space-y-1.5">
            <div className="flex flex-wrap justify-between gap-2 text-xs">
              <span className="font-meta font-semibold text-ink">{r.year}</span>
              <span className="font-meta text-ink-muted">
                <strong className="text-brass-dark">
                  {r.ret.toLocaleString()} Retained ({r.retPct}%)
                </strong>{" "}
                · {r.appt.toLocaleString()} Appointed ({r.apptPct}%)
              </span>
            </div>
            <div className="flex h-7 w-full overflow-hidden bg-parchment">
              <div
                className="flex items-center bg-brass px-2 font-meta text-[11px] font-semibold text-obsidian"
                style={{ width: `${Math.round(r.retPct)}%` }}
              >
                {Math.round(r.retPct)}%
              </div>
              <div
                className="flex items-center justify-end bg-obsidian px-2.5 font-meta text-[11px] text-ivory"
                style={{ width: `${Math.round(r.apptPct)}%` }}
              >
                {Math.round(r.apptPct)}% Appointed
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MentalHealthChart() {
  const maxAssess = 9500;
  return (
    <div className="border border-slate-line bg-ivory p-6 sm:p-8">
      <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
        Texas OCA Mental Health &amp; Competency Reports · Harris County
      </span>
      <h2 className="mt-1 font-editorial text-2xl font-medium text-ink sm:text-3xl">
        43,334 Mental Health Assessments &amp; 7,920 Competency Exams (2022–2025)
      </h2>

      <div className="mt-6 overflow-x-auto border border-slate-line">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-line bg-obsidian font-meta text-[11px] uppercase tracking-[0.12em] text-ivory">
              <th className="px-4 py-3">Year</th>
              <th className="px-4 py-3 text-right">Felony MH Assessments</th>
              <th className="px-4 py-3 text-right">Felony Competency Exams</th>
              <th className="px-4 py-3 text-right">Misd. MH Assessments</th>
              <th className="px-4 py-3 text-right">Misd. Competency Exams</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-line">
            {OCA_MENTAL_HEALTH_DATA.map((r) => (
              <tr key={r.year} className="hover:bg-alabaster">
                <td className="px-4 py-3 font-meta font-semibold text-ink">
                  {r.year}
                </td>
                <td className="px-4 py-3 text-right font-meta text-ink">
                  {r.felAssessments.toLocaleString()}
                </td>
                <td className="px-4 py-3 text-right font-meta font-semibold text-brass-dark">
                  {r.felCompetency.toLocaleString()}
                </td>
                <td className="px-4 py-3 text-right font-meta text-ink-muted">
                  {r.misdAssessments.toLocaleString()}
                </td>
                <td className="px-4 py-3 text-right font-meta font-semibold text-brass-dark">
                  {r.misdCompetency.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-7 space-y-3">
        <div className="font-meta text-[11px] uppercase tracking-[0.14em] text-ink-muted">
          Combined Competency Examination Reports (Felony + Misdemeanor)
        </div>
        {OCA_MENTAL_HEALTH_DATA.map((r) => {
          const comp = r.felCompetency + r.misdCompetency;
          const pct = Math.round((100 * comp) / 2600);
          return (
            <div key={r.year} className="grid items-center gap-2 sm:grid-cols-12">
              <div className="font-meta text-xs font-semibold text-ink sm:col-span-2">
                {r.year}
              </div>
              <div className="flex items-center gap-3 sm:col-span-10">
                <div className="h-3.5 flex-1 bg-parchment">
                  <div
                    className="h-full bg-brass"
                    style={{ width: `${Math.min(100, pct)}%` }}
                  />
                </div>
                <span className="w-36 shrink-0 text-right font-meta text-xs text-ink">
                  {comp.toLocaleString()} exams
                </span>
              </div>
            </div>
          );
        })}
        <p className="pt-2 text-xs text-ink-muted">
          Notice how competency exams rose from 1,324 total in 2022 to 2,222 in
          2025 (+68%), reflecting expanded screening across Harris County jails
          (max scale {maxAssess.toLocaleString()} assessments).
        </p>
      </div>
    </div>
  );
}

function SolicitationTraffickingChart() {
  const maxSol = 669;
  const totalSol = OCA_SOLICITATION_DATA.reduce((s, r) => s + r.solicitation, 0);

  return (
    <div className="border border-slate-line bg-ivory p-6 sm:p-8">
      <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
        Texas OCA Felony District Court Filings · Harris County (2022–2025)
      </span>
      <h2 className="mt-1 font-editorial text-2xl font-medium text-ink sm:text-3xl">
        {totalSol.toLocaleString()} Felony Solicitation of Prostitution Filings
        (2022–2025)
      </h2>

      <div className="mt-6 space-y-4">
        {OCA_SOLICITATION_DATA.map((r) => (
          <div key={r.year} className="grid items-center gap-2 sm:grid-cols-12">
            <div className="font-meta text-xs font-semibold text-ink sm:col-span-2">
              {r.year}
            </div>
            <div className="flex items-center gap-3 sm:col-span-10">
              <div className="h-4 flex-1 bg-parchment">
                <div
                  className="h-full bg-brass"
                  style={{ width: `${Math.round((100 * r.solicitation) / maxSol)}%` }}
                />
              </div>
              <span className="w-40 shrink-0 text-right font-meta text-xs text-ink">
                <strong>{r.solicitation}</strong> felony solicitation
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-7 overflow-x-auto border border-slate-line">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-line bg-obsidian font-meta text-[11px] uppercase tracking-[0.12em] text-ivory">
              <th className="px-4 py-3">Year</th>
              <th className="px-4 py-3 text-right">Solicitation (§ 43.021)</th>
              <th className="px-4 py-3 text-right">Prostitution</th>
              <th className="px-4 py-3 text-right">Compelling Prostitution</th>
              <th className="px-4 py-3 text-right">Trafficking of Persons</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-line">
            {OCA_SOLICITATION_DATA.map((r) => (
              <tr key={r.year} className="hover:bg-alabaster">
                <td className="px-4 py-3 font-meta font-semibold text-ink">
                  {r.year}
                </td>
                <td className="px-4 py-3 text-right font-meta font-semibold text-brass-dark">
                  {r.solicitation}
                </td>
                <td className="px-4 py-3 text-right font-meta text-ink-muted">
                  {r.prostitution}
                </td>
                <td className="px-4 py-3 text-right font-meta text-ink-muted">
                  {r.compelling}
                </td>
                <td className="px-4 py-3 text-right font-meta text-ink-muted">
                  {r.trafficking}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CourtBacklogChart() {
  const [court, setCourt] = useState<"felony" | "misdemeanor">("felony");

  return (
    <div className="border border-slate-line bg-ivory p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
            Texas OCA Case Age &amp; Active Pending Backlog (2022–2025)
          </span>
          <h2 className="mt-1 font-editorial text-2xl font-medium text-ink sm:text-3xl">
            {court === "felony"
              ? "Active Felony Backlog Cut 53% Since 2022"
              : "Misdemeanor Case Age & Active Pending Dockets"}
          </h2>
        </div>
        <div className="inline-flex border border-slate-line bg-alabaster p-1">
          <button
            type="button"
            onClick={() => setCourt("felony")}
            className={`px-3.5 py-2 font-meta text-xs uppercase tracking-[0.1em] ${
              court === "felony" ? "bg-obsidian text-ivory" : "text-ink-muted"
            }`}
          >
            Felony Courts
          </button>
          <button
            type="button"
            onClick={() => setCourt("misdemeanor")}
            className={`px-3.5 py-2 font-meta text-xs uppercase tracking-[0.1em] ${
              court === "misdemeanor" ? "bg-obsidian text-ivory" : "text-ink-muted"
            }`}
          >
            Misdemeanor Courts
          </button>
        </div>
      </div>

      {/* Active Backlog Bars */}
      <div className="mt-6 space-y-3">
        <div className="font-meta text-[11px] uppercase tracking-[0.14em] text-ink-muted">
          Active Pending Cases at Year-End (Dec. 31)
        </div>
        {OCA_BACKLOG_DATA.map((r) => {
          const active = court === "felony" ? r.felActiveEnd : r.misdActiveEnd;
          const max = court === "felony" ? 33233 : 35467;
          const pct = Math.round((100 * active) / max);
          return (
            <div key={r.year} className="grid items-center gap-2 sm:grid-cols-12">
              <div className="font-meta text-xs font-semibold text-ink sm:col-span-2">
                End {r.year}
              </div>
              <div className="flex items-center gap-3 sm:col-span-10">
                <div className="h-3.5 flex-1 bg-parchment">
                  <div
                    className="h-full bg-obsidian transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-36 shrink-0 text-right font-meta text-xs text-ink">
                  {active.toLocaleString()} active
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Age Breakdown Table */}
      <div className="mt-8 overflow-x-auto border border-slate-line">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-line bg-obsidian font-meta text-[11px] uppercase tracking-[0.12em] text-ivory">
              <th className="px-4 py-3">Year</th>
              {court === "felony" ? (
                <>
                  <th className="px-4 py-3 text-right">≤ 90 Days</th>
                  <th className="px-4 py-3 text-right">91–180 Days</th>
                  <th className="px-4 py-3 text-right">181–365 Days</th>
                  <th className="px-4 py-3 text-right">Over 1 Year</th>
                </>
              ) : (
                <>
                  <th className="px-4 py-3 text-right">≤ 30 Days</th>
                  <th className="px-4 py-3 text-right">31–60 Days</th>
                  <th className="px-4 py-3 text-right">61–90 Days</th>
                  <th className="px-4 py-3 text-right">Over 90 Days</th>
                </>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-line">
            {OCA_BACKLOG_DATA.map((r) => (
              <tr key={r.year} className="hover:bg-alabaster">
                <td className="px-4 py-3 font-meta font-semibold text-ink">
                  {r.year}
                </td>
                {court === "felony" ? (
                  <>
                    <td className="px-4 py-3 text-right font-meta text-ink-muted">
                      {r.fel90.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right font-meta text-ink-muted">
                      {r.fel180.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right font-meta text-ink-muted">
                      {r.fel365.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right font-meta font-semibold text-brass-dark">
                      {r.felOver365.toLocaleString()}
                    </td>
                  </>
                ) : (
                  <>
                    <td className="px-4 py-3 text-right font-meta text-ink-muted">
                      {r.misd30.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right font-meta text-ink-muted">
                      {r.misd60.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right font-meta text-ink-muted">
                      {r.misd90.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right font-meta font-semibold text-brass-dark">
                      {r.misdOver90.toLocaleString()}
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MotionsToSuppressChart() {
  const maxFel = 3133;
  return (
    <div className="border border-slate-line bg-ivory p-6 sm:p-8">
      <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
        Texas OCA Motions to Suppress Rulings · Harris County (2022–2025)
      </span>
      <h2 className="mt-1 font-editorial text-2xl font-medium text-ink sm:text-3xl">
        Only 194 Contested Suppression Rulings Across 97,428 Disposed Cases in 2025
      </h2>

      <div className="mt-6 space-y-4">
        {OCA_SUPPRESS_DATA.map((r) => (
          <div key={r.year} className="grid items-center gap-2 sm:grid-cols-12">
            <div className="font-meta text-xs font-semibold text-ink sm:col-span-2">
              {r.year}
            </div>
            <div className="flex items-center gap-3 sm:col-span-10">
              <div className="h-4 flex-1 bg-parchment">
                <div
                  className="h-full bg-brass"
                  style={{
                    width: `${Math.max(4, Math.round((100 * r.felSuppress) / maxFel))}%`,
                  }}
                />
              </div>
              <span className="w-48 shrink-0 text-right font-meta text-xs text-ink">
                <strong>{r.felSuppress.toLocaleString()}</strong> felony ·{" "}
                <strong>{r.misdSuppress}</strong> misd.
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-7 overflow-x-auto border border-slate-line">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-line bg-obsidian font-meta text-[11px] uppercase tracking-[0.12em] text-ivory">
              <th className="px-4 py-3">Year</th>
              <th className="px-4 py-3 text-right">Felony Rulings</th>
              <th className="px-4 py-3 text-right">Felonies Disposed</th>
              <th className="px-4 py-3 text-right">Misdemeanor Rulings</th>
              <th className="px-4 py-3 text-right">Misdemeanors Disposed</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-line">
            {OCA_SUPPRESS_DATA.map((r) => (
              <tr key={r.year} className="hover:bg-alabaster">
                <td className="px-4 py-3 font-meta font-semibold text-ink">
                  {r.year}
                </td>
                <td className="px-4 py-3 text-right font-meta font-semibold text-brass-dark">
                  {r.felSuppress.toLocaleString()}
                </td>
                <td className="px-4 py-3 text-right font-meta text-ink-muted">
                  {r.felDisposed.toLocaleString()}
                </td>
                <td className="px-4 py-3 text-right font-meta font-semibold text-brass-dark">
                  {r.misdSuppress.toLocaleString()}
                </td>
                <td className="px-4 py-3 text-right font-meta text-ink-muted">
                  {r.misdDisposed.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
