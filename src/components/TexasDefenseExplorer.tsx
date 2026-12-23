"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, Gavel, AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import { TEXAS_TIMELINE, TEXAS_PENALTIES } from "@/data/playbook";

export function TexasDefenseExplorer() {
  const [mode, setMode] = useState<"timeline" | "penalties">("timeline");
  const [selectedPenaltyId, setSelectedPenaltyId] = useState(
    TEXAS_PENALTIES[3].id
  );

  const selectedPenalty =
    TEXAS_PENALTIES.find((p) => p.id === selectedPenaltyId) ??
    TEXAS_PENALTIES[0];

  return (
    <section className="border-y border-slate-line bg-parchment py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-meta text-xs uppercase tracking-[0.22em] text-brass-dark">
              Texas Criminal Law Resource
            </span>
            <h2 className="mt-3 font-editorial text-3xl font-medium tracking-tight text-ink sm:text-5xl">
              Know What Happens Next—and What Is at Stake
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Facing a criminal charge in Harris or Montgomery County is
              overwhelming when you don&apos;t know the roadmap. Explore the
              Texas criminal court timeline or compare statutory penalty ranges
              under the Texas Penal Code.
            </p>
          </div>

          {/* Mode Toggle */}
          <div className="inline-flex border border-slate-line bg-ivory p-1">
            <button
              type="button"
              onClick={() => setMode("timeline")}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                mode === "timeline"
                  ? "bg-obsidian text-ivory"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              Arrest-to-Trial Timeline
            </button>
            <button
              type="button"
              onClick={() => setMode("penalties")}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                mode === "penalties"
                  ? "bg-obsidian text-ivory"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              <Gavel className="h-3.5 w-3.5" />
              Texas Penalty Explorer
            </button>
          </div>
        </div>

        {/* Mode 1: Arrest-to-Resolution Timeline */}
        {mode === "timeline" && (
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {TEXAS_TIMELINE.map((stage) => (
              <div
                key={stage.step}
                className="flex flex-col justify-between border border-slate-line bg-ivory p-5 transition-colors hover:border-brass-dark"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-slate-line pb-3">
                    <span className="font-editorial text-2xl font-medium text-brass-dark">
                      {stage.step}
                    </span>
                    <span className="font-meta text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      {stage.timing}
                    </span>
                  </div>
                  <div className="mt-4 font-meta text-[11px] uppercase tracking-[0.14em] text-brass-dark">
                    {stage.phase}
                  </div>
                  <h3 className="mt-1.5 font-editorial text-xl font-medium leading-snug text-ink">
                    {stage.headline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {stage.whatHappens}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-line pt-4">
                  <div className="font-meta text-[10px] uppercase tracking-[0.14em] text-obsidian">
                    How We Protect You
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink">
                    {stage.howWeAct}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Mode 2: Texas Penalty Explorer */}
        {mode === "penalties" && (
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            {/* Tier Selector */}
            <div className="flex flex-col gap-2 lg:col-span-4">
              {TEXAS_PENALTIES.map((tier) => {
                const active = tier.id === selectedPenalty.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedPenaltyId(tier.id)}
                    className={`flex items-center justify-between border px-4 py-3.5 text-left transition-all ${
                      active
                        ? "border-obsidian bg-obsidian text-ivory"
                        : "border-slate-line bg-ivory text-ink hover:border-brass-dark"
                    }`}
                  >
                    <div>
                      <div className="font-editorial text-lg font-medium">
                        {tier.level}
                      </div>
                      <div
                        className={`font-meta text-[11px] ${
                          active ? "text-brass-light" : "text-ink-muted"
                        }`}
                      >
                        {tier.statute}
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 ${
                        active ? "text-brass-light" : "text-slate-400"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Tier Detail Panel */}
            <div className="border border-slate-line bg-ivory p-6 sm:p-8 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-line pb-5">
                <div>
                  <span className="font-meta text-xs uppercase tracking-[0.16em] text-brass-dark">
                    {selectedPenalty.statute}
                  </span>
                  <h3 className="mt-1 font-editorial text-3xl font-medium text-ink">
                    {selectedPenalty.level}
                  </h3>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-obsidian px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-brass hover:text-obsidian"
                >
                  Discuss Your Exposure
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="border border-slate-line bg-alabaster p-4">
                  <div className="font-meta text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    Statutory Confinement
                  </div>
                  <div className="mt-1.5 font-editorial text-2xl font-medium text-ink">
                    {selectedPenalty.confinement}
                  </div>
                </div>
                <div className="border border-slate-line bg-alabaster p-4">
                  <div className="font-meta text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    Maximum Statutory Fine
                  </div>
                  <div className="mt-1.5 font-editorial text-2xl font-medium text-ink">
                    {selectedPenalty.fine}
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-meta text-xs uppercase tracking-[0.14em] text-obsidian">
                    Common Texas Examples
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedPenalty.examples.map((ex, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-ink-muted"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brass-dark" />
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-meta text-xs uppercase tracking-[0.14em] text-obsidian">
                    Hidden Collateral Consequences
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedPenalty.collateralRisks.map((risk, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-ink-muted"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-brass-dark" />
                        <span>{risk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-6 border-t border-slate-line pt-4 text-xs text-ink-muted">
                Note: Prior convictions, deadly weapon allegations, drug-free
                zones, or organized-crime enhancements can increase punishment
                ranges under Texas Penal Code Chapter 12. Always review your
                exact indictment or complaint with counsel.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
