"use client";

import { useState } from "react";
import Link from "next/link";
import { Scale, Shield, AlertTriangle, ArrowRight } from "lucide-react";
import { PLAYBOOK_ITEMS } from "@/data/playbook";

export function ProsecutorPlaybook() {
  const [activeId, setActiveId] = useState(PLAYBOOK_ITEMS[0].id);
  const current =
    PLAYBOOK_ITEMS.find((item) => item.id === activeId) ?? PLAYBOOK_ITEMS[0];

  const practiceHrefMap: Record<string, string> = {
    "domestic-violence": "/criminal-defense/domestic-violence",
    dwi: "/criminal-defense/dwi",
    "white-collar": "/criminal-defense/white-collar-crimes",
    "felony-violent": "/criminal-defense/aggravated-robbery",
    "drugs-organized": "/criminal-defense/drug-offenses",
  };

  return (
    <section className="relative overflow-hidden bg-obsidian bg-architectural-grid py-20 text-ivory sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <span className="font-meta text-xs uppercase tracking-[0.22em] text-brass-light">
            The Former Chief Prosecutor Advantage
          </span>
          <h2 className="mt-3 font-editorial text-3xl font-medium tracking-tight text-ivory sm:text-5xl">
            Inside the Prosecutor&apos;s Playbook
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            After more than a decade inside the Harris County District
            Attorney&apos;s Office—serving as Chief Prosecutor across felony
            district courts, financial crimes, public corruption, and child
            abuse—Aaron Chapman knows how the State evaluates your case before
            it ever reaches a courtroom.
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div
          className="mt-10 flex flex-wrap gap-2 border-b border-obsidian-border pb-6"
          role="tablist"
          aria-label="Defense Playbook by Charge Category"
        >
          {PLAYBOOK_ITEMS.map((item) => {
            const isActive = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(item.id)}
                className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-all ${
                  isActive
                    ? "bg-brass text-obsidian"
                    : "border border-obsidian-border bg-obsidian-soft text-slate-300 hover:border-brass/50 hover:text-ivory"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Comparison Grid */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Left: How the State Builds It */}
          <div className="border border-obsidian-border bg-obsidian-soft/90 p-6 sm:p-8">
            <div className="flex items-center justify-between gap-2 border-b border-obsidian-border pb-4">
              <div className="flex items-center gap-2.5">
                <Scale className="h-5 w-5 text-slate-400" />
                <span className="font-meta text-xs uppercase tracking-[0.16em] text-slate-400">
                  The State&apos;s Strategy
                </span>
              </div>
              <span className="font-meta text-[11px] text-slate-400">
                {current.statute}
              </span>
            </div>

            <h3 className="mt-5 font-editorial text-2xl font-medium text-ivory">
              {current.prosecutorApproach.title}
            </h3>

            <ul className="mt-5 space-y-4">
              {current.prosecutorApproach.points.map((pt, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-slate-500" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: How Aaron Chapman Counters */}
          <div className="border border-brass/45 bg-obsidian-card p-6 sm:p-8">
            <div className="flex items-center justify-between gap-2 border-b border-brass/25 pb-4">
              <div className="flex items-center gap-2.5">
                <Shield className="h-5 w-5 text-brass" />
                <span className="font-meta text-xs uppercase tracking-[0.16em] text-brass-light">
                  Our Defense Counter-Move
                </span>
              </div>
              <span className="font-meta text-[11px] uppercase tracking-[0.14em] text-brass-light">
                Trial-Ready Counsel
              </span>
            </div>

            <h3 className="mt-5 font-editorial text-2xl font-medium text-ivory">
              {current.defenseCounter.title}
            </h3>

            <ul className="mt-5 space-y-4">
              {current.defenseCounter.points.map((pt, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm leading-relaxed text-slate-200"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-brass" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Critical Time Window Callout */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 border border-brass/30 bg-brass/10 p-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-brass-light" />
            <p className="text-sm leading-relaxed text-slate-200">
              <strong className="text-ivory">Critical Window: </strong>
              {current.criticalWindow}
            </p>
          </div>
          <Link
            href={practiceHrefMap[current.id] ?? "/criminal-defense"}
            className="inline-flex shrink-0 items-center gap-2 border border-brass/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-brass-light transition-colors hover:bg-brass hover:text-obsidian"
          >
            Full Defense Guide
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
