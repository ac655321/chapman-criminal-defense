"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Building2, Info, Scale, Search, ShieldAlert } from "lucide-react";
import rawData from "@/data/research/harris-district-courts.json";

interface DeferredLifecycle {
  placed: number;
  resolved: number;
  compPct: number;
  revPct: number;
  unsatPct: number;
  openPct: number;
}

interface CourtRecord {
  court: string;
  name: string;
  isNewer: boolean;
  recentFilings: number;
  recentDisposed: number;
  dismissalPct: number;
  pureDismissalPct: number;
  noBillCount: number;
  noBillPct: number;
  deferredSharePct: number;
  convictionPct: number;
  bondCount: number;
  medianBond: number;
  p25Bond: number;
  p75Bond: number;
  juryVerdicts: number;
  deferredLifecycle: DeferredLifecycle | null;
  topOffenses: { label: string; count: number }[];
}

interface DistrictCourtsDataset {
  asOf: string;
  totalCourts: number;
  establishedCourts: number;
  baseline: {
    recentFilings: number;
    recentDisposed: number;
    dismissalPct: number;
    pureDismissalPct: number;
    noBillPct: number;
    noBillCount: number;
    deferredSharePct: number;
    convictionPct: number;
    medianBond: number;
    p25Bond: number;
    p75Bond: number;
    juryVerdicts: number;
    deferredLifecycle: DeferredLifecycle;
  };
  courts: CourtRecord[];
}

const DATA = rawData as DistrictCourtsDataset;

function fmtMoney(n: number) {
  return `$${n.toLocaleString("en-US")}`;
}

export function DistrictCourtsExplorer() {
  const [selectedCourt, setSelectedCourt] = useState<string>("183");
  const [query, setQuery] = useState<string>("");
  const profileRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qCourt = params.get("court");
    if (qCourt && DATA.courts.some((c) => c.court === qCourt)) {
      setSelectedCourt(qCourt);
    }
  }, []);

  const filteredCourts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DATA.courts;
    return DATA.courts.filter(
      (c) =>
        c.court.includes(q) ||
        c.name.toLowerCase().includes(q)
    );
  }, [query]);

  const active = useMemo(
    () => DATA.courts.find((c) => c.court === selectedCourt) ?? DATA.courts[0],
    [selectedCourt]
  );

  const b = DATA.baseline;

  function handleSelectCourt(courtNum: string, shouldScroll = false) {
    setSelectedCourt(courtNum);
    if (shouldScroll && profileRef.current) {
      profileRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="space-y-8">
      {/* Countywide Snapshot Bar */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="border border-slate-line bg-ivory p-5">
          <span className="font-meta text-[10px] uppercase tracking-[0.16em] text-brass-dark">
            Active Felony Courts
          </span>
          <p className="mt-1 font-editorial text-3xl font-medium text-ink">
            {DATA.totalCourts} Courts
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            174th–497th District Courts at 1201 Franklin
          </p>
        </div>

        <div className="border border-slate-line bg-ivory p-5">
          <span className="font-meta text-[10px] uppercase tracking-[0.16em] text-brass-dark">
            2025–26 Felony Filings
          </span>
          <p className="mt-1 font-editorial text-3xl font-medium text-ink">
            {b.recentFilings.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            {b.recentDisposed.toLocaleString()} disposed · {b.dismissalPct}% dismissed / no-billed
          </p>
        </div>

        <div className="border border-slate-line bg-ivory p-5">
          <span className="font-meta text-[10px] uppercase tracking-[0.16em] text-brass-dark">
            Countywide Median Bond
          </span>
          <p className="mt-1 font-editorial text-3xl font-medium text-ink">
            {fmtMoney(b.medianBond)}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Middle 50% range: {fmtMoney(b.p25Bond)}–{fmtMoney(b.p75Bond)}
          </p>
        </div>

        <div className="border border-slate-line bg-ivory p-5">
          <span className="font-meta text-[10px] uppercase tracking-[0.16em] text-brass-dark">
            Felony Deferred Baseline
          </span>
          <p className="mt-1 font-editorial text-3xl font-medium text-ink">
            {b.deferredLifecycle.compPct}%
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Completed · {b.deferredLifecycle.revPct}% revoked · {b.deferredLifecycle.unsatPct}% unsat.
          </p>
        </div>
      </div>

      {/* Court Selector */}
      <div className="border border-slate-line bg-ivory p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
              Step 1 · Select Your Assigned Court (Numerical Order)
            </span>
            <h2 className="mt-1 font-editorial text-2xl font-medium text-ink">
              Look Up Any Harris County Felony District Court
            </h2>
          </div>

          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter (e.g. 183, 232)..."
              aria-label="Filter district court number"
              className="w-full border border-slate-line bg-alabaster py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted/70 focus:border-brass focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {filteredCourts.map((c) => {
            const isSelected = c.court === active.court;
            return (
              <button
                key={c.court}
                type="button"
                onClick={() => handleSelectCourt(c.court)}
                className={`border px-3 py-1.5 font-meta text-xs transition ${
                  isSelected
                    ? "border-obsidian bg-obsidian text-brass-light"
                    : "border-slate-line bg-alabaster text-ink hover:border-brass hover:bg-parchment"
                }`}
              >
                {c.name.replace(" District Court", "")}
              </button>
            );
          })}
          {filteredCourts.length === 0 && (
            <p className="text-sm text-ink-muted">
              No felony district court matches &ldquo;{query}&rdquo;. Try a court number between 174 and 497.
            </p>
          )}
        </div>
      </div>

      {/* Spotlight Court Profile */}
      <div
        ref={profileRef}
        className="scroll-mt-24 border border-slate-line bg-ivory"
      >
        <div className="border-b border-slate-line bg-obsidian px-6 py-5 text-ivory">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-brass-light" />
                <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-light">
                  Harris County Criminal Justice Center · 1201 Franklin St
                </span>
              </div>
              <h3 className="mt-1 font-editorial text-3xl font-medium text-ivory">
                {active.name}
              </h3>
            </div>
            <span className="border border-brass/40 bg-obsidian-soft px-3 py-1 font-meta text-[11px] uppercase tracking-[0.14em] text-brass-light">
              {active.isNewer
                ? "Newer Felony Court (Post-2022)"
                : "Established Felony Court"}
            </span>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* 4-Card Court Metrics vs Baseline */}
          <div className="grid gap-4 sm:grid-cols-2">
            {/* Dismissals & No-Bills */}
            <div className="border border-slate-line bg-alabaster p-5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-meta text-[10px] uppercase tracking-[0.15em] text-brass-dark">
                  Dismissal &amp; No-Bill Share (2025–26)
                </span>
                <span className="font-meta text-[11px] text-ink-muted">
                  County: {b.dismissalPct}%
                </span>
              </div>
              <p className="mt-2 font-editorial text-3xl font-medium text-ink">
                {active.dismissalPct}%
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                Out of <strong>{active.recentDisposed.toLocaleString()}</strong> disposed felony cases ({active.pureDismissalPct}% dismissed +{" "}
                <strong>{active.noBillCount}</strong> Grand Jury no-bills / {active.noBillPct}%).
              </p>
            </div>

            {/* Median Bond */}
            <div className="border border-slate-line bg-alabaster p-5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-meta text-[10px] uppercase tracking-[0.15em] text-brass-dark">
                  Typical Felony Bond (2025–26)
                </span>
                <span className="font-meta text-[11px] text-ink-muted">
                  County: {fmtMoney(b.medianBond)}
                </span>
              </div>
              <p className="mt-2 font-editorial text-3xl font-medium text-ink">
                {fmtMoney(active.medianBond)}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                Middle 50% of monetary bonds fall between{" "}
                <strong>{fmtMoney(active.p25Bond)}</strong> and{" "}
                <strong>{fmtMoney(active.p75Bond)}</strong> ({active.bondCount.toLocaleString()} felony bonds).
              </p>
            </div>

            {/* Disposition Mix */}
            <div className="border border-slate-line bg-alabaster p-5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-meta text-[10px] uppercase tracking-[0.15em] text-brass-dark">
                  2025–26 Felony Disposition Mix
                </span>
                <span className="font-meta text-[11px] text-ink-muted">
                  {active.recentFilings.toLocaleString()} total filings
                </span>
              </div>
              <div className="mt-3 flex h-3 w-full overflow-hidden bg-parchment">
                <div
                  style={{ width: `${active.dismissalPct}%` }}
                  className="bg-emerald-700"
                  title={`Dismissed / No-Bill: ${active.dismissalPct}%`}
                />
                <div
                  style={{ width: `${active.deferredSharePct}%` }}
                  className="bg-brass"
                  title={`Deferred Placed: ${active.deferredSharePct}%`}
                />
                <div
                  style={{ width: `${active.convictionPct}%` }}
                  className="bg-obsidian"
                  title={`Guilty / Nolo / Conviction: ${active.convictionPct}%`}
                />
              </div>
              <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-muted">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 bg-emerald-700" />
                  Dismissed/No-Bill {active.dismissalPct}%
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 bg-brass" />
                  Deferred {active.deferredSharePct}%
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 bg-obsidian" />
                  Conviction {active.convictionPct}%
                </span>
              </div>
            </div>

            {/* Jury Verdicts */}
            <div className="border border-slate-line bg-alabaster p-5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-meta text-[10px] uppercase tracking-[0.15em] text-brass-dark">
                  Recorded Felony Jury Verdicts (2020–26)
                </span>
                <span className="font-meta text-[11px] text-ink-muted">
                  County: {b.juryVerdicts}
                </span>
              </div>
              <p className="mt-2 font-editorial text-3xl font-medium text-ink">
                {active.juryVerdicts} Verdicts
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                Felony cases reaching a jury verdict in District Clerk records from 2020 through December 2026.
              </p>
            </div>
          </div>

          {/* Deferred Adjudication Lifecycle Block */}
          <div className="border border-slate-line bg-parchment/60 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Scale className="h-4 w-4 text-brass-dark" />
                <span className="font-meta text-[11px] uppercase tracking-[0.15em] text-brass-dark">
                  Felony Deferred Adjudication Lifecycle (2020–2022 Mature Cohort)
                </span>
              </div>
              <span className="font-meta text-[11px] text-ink-muted">
                Countywide Baseline: {b.deferredLifecycle.compPct}% Comp. · {b.deferredLifecycle.unsatPct}% Unsat. · {b.deferredLifecycle.revPct}% Rev.
              </span>
            </div>

            {active.deferredLifecycle ? (
              <div className="mt-4 space-y-3">
                <div className="flex h-6 w-full overflow-hidden border border-slate-line bg-ivory text-[11px] font-medium text-ivory">
                  <div
                    style={{ width: `${active.deferredLifecycle.compPct}%` }}
                    className="flex items-center justify-center bg-emerald-800 px-1"
                  >
                    {active.deferredLifecycle.compPct >= 14 &&
                      `${active.deferredLifecycle.compPct}%`}
                  </div>
                  <div
                    style={{ width: `${active.deferredLifecycle.unsatPct}%` }}
                    className="flex items-center justify-center bg-amber-600 px-1"
                  >
                    {active.deferredLifecycle.unsatPct >= 10 &&
                      `${active.deferredLifecycle.unsatPct}%`}
                  </div>
                  <div
                    style={{ width: `${active.deferredLifecycle.revPct}%` }}
                    className="flex items-center justify-center bg-rose-800 px-1"
                  >
                    {active.deferredLifecycle.revPct >= 14 &&
                      `${active.deferredLifecycle.revPct}%`}
                  </div>
                </div>

                <div className="grid gap-3 pt-1 sm:grid-cols-3">
                  <div className="border border-slate-line bg-ivory p-3">
                    <div className="flex items-center gap-1.5 text-xs text-ink-muted">
                      <span className="h-2.5 w-2.5 bg-emerald-800" />
                      Completed / Discharged
                    </div>
                    <p className="mt-1 font-editorial text-2xl font-medium text-ink">
                      {active.deferredLifecycle.compPct}%
                    </p>
                  </div>
                  <div className="border border-slate-line bg-ivory p-3">
                    <div className="flex items-center gap-1.5 text-xs text-ink-muted">
                      <span className="h-2.5 w-2.5 bg-amber-600" />
                      Unsatisfactory Termination
                    </div>
                    <p className="mt-1 font-editorial text-2xl font-medium text-ink">
                      {active.deferredLifecycle.unsatPct}%
                    </p>
                  </div>
                  <div className="border border-slate-line bg-ivory p-3">
                    <div className="flex items-center gap-1.5 text-xs text-ink-muted">
                      <span className="h-2.5 w-2.5 bg-rose-800" />
                      Revoked / Adjudicated
                    </div>
                    <p className="mt-1 font-editorial text-2xl font-medium text-ink">
                      {active.deferredLifecycle.revPct}%
                    </p>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-ink-muted">
                  Based on{" "}
                  <strong>
                    {active.deferredLifecycle.placed.toLocaleString()}
                  </strong>{" "}
                  felony deferred placements in the {active.name} from 2020–2022 (
                  {active.deferredLifecycle.resolved.toLocaleString()} resolved as of{" "}
                  {DATA.asOf};{" "}
                  <strong>{active.deferredLifecycle.openPct}% still open</strong> on
                  longer supervision terms). Percentages reflect share of resolved
                  cases and span judicial transitions between 2020 and 2026.
                </p>
              </div>
            ) : (
              <div className="mt-3 border border-slate-line bg-ivory p-4 text-sm leading-relaxed text-ink-muted">
                The <strong>{active.name}</strong> is one of Harris County&rsquo;s
                newer felony district courts (established post-2022 to ease countywide
                docket backlogs). Because felony deferred terms typically run 2 to 10
                years, a mature 2020–2022 cohort is not reported here to avoid skewing
                results with small transferred caseloads. Current 2025–2026 filings,
                dismissals, bonds, and jury verdict counts are shown above.
              </div>
            )}
          </div>

          {/* Top 4 Offenses in That Court */}
          <div>
            <span className="font-meta text-[11px] uppercase tracking-[0.15em] text-brass-dark">
              Most Frequent Felony Filings in {active.name} (2025–2026)
            </span>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {active.topOffenses.map((o) => (
                <div
                  key={o.label}
                  className="flex items-center justify-between border border-slate-line bg-alabaster px-4 py-2.5 text-sm"
                >
                  <span className="text-ink">{o.label}</span>
                  <span className="font-meta text-xs text-ink-muted">
                    {o.count.toLocaleString()} cases
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Master Numerical Comparison Table (All 29 Courts) */}
      <div className="border border-slate-line bg-ivory p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
              Complete Neutral Reference · 174th through 497th
            </span>
            <h2 className="mt-1 font-editorial text-2xl font-medium text-ink">
              All 29 Harris County Felony District Courts Side by Side
            </h2>
            <p className="mt-1 text-xs text-ink-muted">
              Listed strictly in numerical order—click any court row to inspect its
              full profile above.
            </p>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-obsidian font-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                <th className="py-2.5 pr-3">Court</th>
                <th className="px-3 py-2.5 text-right">2025–26 Disposed</th>
                <th className="px-3 py-2.5 text-right">Dismissed / No-Bill</th>
                <th className="px-3 py-2.5 text-right">Median Bond</th>
                <th className="px-3 py-2.5 text-right">Deferred Comp.</th>
                <th className="px-3 py-2.5 text-right">Deferred Unsat.</th>
                <th className="px-3 py-2.5 text-right">Deferred Rev.</th>
                <th className="pl-3 py-2.5 text-right">Jury Verdicts</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-line">
              {/* Countywide Baseline Row */}
              <tr className="bg-parchment font-medium text-ink">
                <td className="py-2.5 pr-3 font-meta text-xs uppercase tracking-[0.08em]">
                  Countywide Baseline
                </td>
                <td className="px-3 py-2.5 text-right font-meta text-xs">
                  {b.recentDisposed.toLocaleString()}
                </td>
                <td className="px-3 py-2.5 text-right font-meta text-xs">
                  {b.dismissalPct}%
                </td>
                <td className="px-3 py-2.5 text-right font-meta text-xs">
                  {fmtMoney(b.medianBond)}
                </td>
                <td className="px-3 py-2.5 text-right font-meta text-xs text-emerald-800">
                  {b.deferredLifecycle.compPct}%
                </td>
                <td className="px-3 py-2.5 text-right font-meta text-xs text-amber-700">
                  {b.deferredLifecycle.unsatPct}%
                </td>
                <td className="px-3 py-2.5 text-right font-meta text-xs text-rose-800">
                  {b.deferredLifecycle.revPct}%
                </td>
                <td className="pl-3 py-2.5 text-right font-meta text-xs">
                  {b.juryVerdicts}
                </td>
              </tr>

              {DATA.courts.map((c) => {
                const isSelected = c.court === active.court;
                return (
                  <tr
                    key={c.court}
                    onClick={() => handleSelectCourt(c.court, true)}
                    className={`cursor-pointer transition ${
                      isSelected
                        ? "bg-obsidian text-ivory"
                        : "hover:bg-alabaster text-ink"
                    }`}
                  >
                    <td className="py-2.5 pr-3 font-medium">
                      {c.name}
                    </td>
                    <td className="px-3 py-2.5 text-right font-meta text-xs">
                      {c.recentDisposed.toLocaleString()}
                    </td>
                    <td className="px-3 py-2.5 text-right font-meta text-xs">
                      {c.dismissalPct}%
                    </td>
                    <td className="px-3 py-2.5 text-right font-meta text-xs">
                      {fmtMoney(c.medianBond)}
                    </td>
                    <td
                      className={`px-3 py-2.5 text-right font-meta text-xs ${
                        isSelected ? "text-emerald-300" : "text-emerald-800"
                      }`}
                    >
                      {c.deferredLifecycle ? `${c.deferredLifecycle.compPct}%` : "Newer"}
                    </td>
                    <td
                      className={`px-3 py-2.5 text-right font-meta text-xs ${
                        isSelected ? "text-amber-300" : "text-amber-700"
                      }`}
                    >
                      {c.deferredLifecycle ? `${c.deferredLifecycle.unsatPct}%` : "—"}
                    </td>
                    <td
                      className={`px-3 py-2.5 text-right font-meta text-xs ${
                        isSelected ? "text-rose-300" : "text-rose-800"
                      }`}
                    >
                      {c.deferredLifecycle ? `${c.deferredLifecycle.revPct}%` : "—"}
                    </td>
                    <td className="pl-3 py-2.5 text-right font-meta text-xs">
                      {c.juryVerdicts}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Essential Context & Methodology */}
      <div className="border border-slate-line bg-parchment/70 p-6">
        <div className="flex items-center gap-2">
          <Info className="h-4 w-4 text-brass-dark" />
          <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
            How to Read Court-by-Court Statistics Accurately
          </span>
        </div>
        <h3 className="mt-2 font-editorial text-xl font-medium text-ink">
          Why Two Courts in the Same Courthouse Show Different Numbers
        </h3>
        <div className="mt-4 grid gap-4 text-sm leading-relaxed text-ink-muted md:grid-cols-2">
          <div className="border border-slate-line bg-ivory p-4">
            <p className="font-semibold text-ink">
              1. Bench Turnover &amp; Election Cycles
            </p>
            <p className="mt-1">
              These figures reflect court-level Harris County District Clerk records—not
              a scorecard on any sitting judge. A 2020–2022 deferred case may have been
              placed under one judge, supervised through two election cycles, and
              resolved under a different bench or transferred to a newer court.
            </p>
          </div>
          <div className="border border-slate-line bg-ivory p-4">
            <p className="font-semibold text-ink">
              2. The &ldquo;Second-Chance&rdquo; Selection Effect
            </p>
            <p className="mt-1">
              A higher deferred revocation percentage does not automatically mean a
              court is harsher. A court willing to offer deferred adjudication to
              higher-risk defendants—instead of imposing prison sentences up front—will
              naturally see more revocations than a court that restricts deferred to
              low-risk first-time offenses.
            </p>
          </div>
          <div className="border border-slate-line bg-ivory p-4">
            <p className="font-semibold text-ink">
              3. Unsatisfactory Termination vs. Revocation
            </p>
            <p className="mt-1">
              Notice how sharply courts vary in{" "}
              <strong>Unsatisfactory Terminations</strong> (from 2.9% to 20.9%). Some
              courts frequently allow non-compliant probations to expire
              unsatisfactorily without entering a felony conviction, while others more
              commonly adjudicate guilt on a Motion to Adjudicate (MAJ).
            </p>
          </div>
          <div className="border border-slate-line bg-ivory p-4">
            <p className="font-semibold text-ink">
              4. Companion Dismissals &amp; Sealed Records
            </p>
            <p className="mt-1">
              Felony dismissal percentages include both evidentiary/witness dismissals
              and charges dismissed as consideration for a plea in a companion case.
              Likewise, successfully completed deferred cases later sealed by an Order
              of Nondisclosure may drop out of public clerk snapshots.
            </p>
          </div>
        </div>
        <div className="mt-4 flex items-start gap-2.5 border-t border-slate-line pt-4 text-xs text-ink-muted">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-brass-dark" />
          <p>
            Source: Harris County District Clerk public historical criminal datasets
            (2020–2024 and 2025–Current, snapshot as of {DATA.asOf}). Anonymized
            aggregate counts only. Past court-wide statistics do not guarantee or
            predict the outcome of any individual case.
          </p>
        </div>
      </div>
    </div>
  );
}
