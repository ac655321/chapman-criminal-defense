"use client";

import { useState } from "react";
import { Search, ExternalLink } from "lucide-react";
import rawData from "@/data/research/appeals-2026.json";

interface AppealCase {
  name: string;
  docketUrl: string;
  meta: string;
  offense: string;
  issue: string;
  resultLabel: string;
  result: string;
  note: string;
}

interface AppealGroup {
  id: string;
  title: string;
  subtitle: string;
  cases: AppealCase[];
}

const DATA = rawData as { asOf: string; groups: AppealGroup[] };

export function Appeals2026Explorer() {
  const [query, setQuery] = useState("");
  const [activeGroup, setActiveGroup] = useState("all");

  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);

  const filteredGroups = DATA.groups
    .filter((g) => activeGroup === "all" || g.id === activeGroup)
    .map((g) => ({
      ...g,
      cases: g.cases.filter((c) => {
        if (!terms.length) return true;
        const hay =
          `${c.name} ${c.meta} ${c.offense} ${c.issue} ${c.result} ${c.note} ${g.title}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      }),
    }))
    .filter((g) => g.cases.length > 0);

  const totalMatches = filteredGroups.reduce((s, g) => s + g.cases.length, 0);

  return (
    <div className="space-y-8">
      {/* Sticky Search & Category Filter Bar */}
      <div className="border border-slate-line bg-ivory p-5 sm:p-6">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by offense, county, legal issue, or case name (e.g., DWI, murder, suppress, Fort Bend, Aguirre)..."
            aria-label="Search 2026 Houston criminal appeal wins"
            className="w-full border border-slate-line bg-white py-3 pl-10 pr-4 text-sm text-ink placeholder:text-slate-400 focus:border-brass-dark focus:outline-none"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveGroup("all")}
            className={`px-3 py-1.5 font-meta text-[11px] uppercase tracking-[0.12em] transition-colors ${
              activeGroup === "all"
                ? "bg-obsidian text-ivory"
                : "border border-slate-line bg-alabaster text-ink-muted hover:border-brass-dark hover:text-ink"
            }`}
          >
            All Categories (24)
          </button>
          {DATA.groups.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setActiveGroup(g.id)}
              className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                activeGroup === g.id
                  ? "bg-brass text-obsidian font-semibold"
                  : "border border-slate-line bg-alabaster text-ink-muted hover:border-brass-dark hover:text-ink"
              }`}
            >
              {g.title} ({g.cases.length})
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {totalMatches === 0 ? (
        <div className="border border-slate-line bg-ivory p-8 text-center text-sm text-ink-muted">
          No appellate decisions match &ldquo;{query}&rdquo;. Try searching
          another term like <strong>DWI</strong>, <strong>murder</strong>,{" "}
          <strong>suppress</strong>, or <strong>new trial</strong>.
        </div>
      ) : (
        <div className="space-y-12">
          {filteredGroups.map((group) => (
            <div key={group.id}>
              <div className="border-b-2 border-obsidian pb-3">
                <h2 className="font-editorial text-2xl font-medium text-ink sm:text-3xl">
                  {group.title}
                </h2>
                <p className="mt-1 text-sm text-ink-muted">{group.subtitle}</p>
              </div>

              <div className="mt-4 divide-y divide-slate-line border-b border-slate-line bg-ivory">
                {group.cases.map((c, idx) => (
                  <article key={`${group.id}-${idx}`} className="p-5 sm:p-6">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                      <div>
                        <h3 className="font-editorial text-2xl font-medium text-ink">
                          <a
                            href={c.docketUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 hover:text-brass-dark"
                          >
                            {c.name}
                            <ExternalLink className="h-4 w-4 text-brass-dark" />
                          </a>
                        </h3>
                        <div className="mt-0.5 font-meta text-[11px] text-ink-muted">
                          {c.meta}
                        </div>
                      </div>
                      <span className="inline-block self-start border border-brass/40 bg-parchment px-2.5 py-1 font-meta text-[11px] uppercase tracking-[0.1em] text-obsidian">
                        {c.offense}
                      </span>
                    </div>

                    <div className="mt-4 space-y-1.5 text-sm leading-relaxed text-ink">
                      {c.issue && (
                        <p>
                          <strong className="text-obsidian">Issue: </strong>
                          {c.issue}
                        </p>
                      )}
                      {c.result && (
                        <p>
                          <strong className="text-brass-dark">
                            {c.resultLabel}:{" "}
                          </strong>
                          {c.result}
                        </p>
                      )}
                      {c.note && (
                        <p className="font-meta text-xs text-ink-muted">
                          {c.note}
                        </p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
