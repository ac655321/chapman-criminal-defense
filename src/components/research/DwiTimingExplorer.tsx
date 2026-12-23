"use client";

import { useState } from "react";
import rawData from "@/data/research/dwi-timing.json";

interface TimingGroup {
  base: number;
  steps: { months: number; n: number }[];
}

const DATA = rawData as Record<string, TimingGroup>;

const LEVELS: [string, string][] = [
  ["all", "All DWI Charges"],
  ["first", "First Offense"],
  ["firsthigh", "1st Offense (BAC ≥ 0.15)"],
  ["second", "Second DWI"],
  ["third", "Third or More"],
  ["child", "With a Child Passenger"],
];

export function DwiTimingExplorer() {
  const [level, setLevel] = useState("all");
  const current = DATA[level] ?? DATA.all;

  return (
    <div className="border border-slate-line bg-ivory p-6 sm:p-8">
      <span className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-dark">
        Interactive Resolution Curve (Filed 2024)
      </span>
      <h2 className="mt-1 font-editorial text-2xl font-medium text-ink sm:text-3xl">
        Share of DWI Cases Finished Within Each Milestone
      </h2>
      <p className="mt-1 text-sm text-ink-muted">
        Select a DWI charge level below to see how quickly Harris County dockets
        reached an outcome across {current.base.toLocaleString("en-US")} cases.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {LEVELS.map(([k, label]) => (
          <button
            key={k}
            type="button"
            aria-pressed={k === level}
            onClick={() => setLevel(k)}
            className={`px-3.5 py-2 text-xs font-medium transition-colors ${
              k === level
                ? "bg-obsidian text-ivory"
                : "border border-slate-line bg-alabaster text-ink-muted hover:border-brass-dark hover:text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-7 space-y-4">
        {current.steps.map((s) => {
          const pct = Math.round((100 * s.n) / current.base);
          return (
            <div
              key={s.months}
              className="grid items-center gap-2 sm:grid-cols-12 sm:gap-4"
            >
              <div className="text-sm font-medium text-ink sm:col-span-3">
                Within {s.months} months
              </div>
              <div className="flex items-center gap-3 sm:col-span-9">
                <div className="h-3.5 flex-1 bg-parchment">
                  <div
                    className="h-full bg-brass transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-32 shrink-0 text-right font-meta text-xs text-ink-muted">
                  <strong className="text-ink">{pct}%</strong> (
                  {s.n.toLocaleString("en-US")})
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
