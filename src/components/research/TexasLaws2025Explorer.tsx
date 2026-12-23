"use client";

import { useState } from "react";
import { Search, ExternalLink, ChevronDown } from "lucide-react";
import rawData from "@/data/research/texas-laws-2025.json";

interface BillSection {
  cite: string;
  heading: string;
}

interface BillItem {
  id: string;
  bill: string;
  url: string;
  meta: string;
  summary: string;
  codes: string[];
  sections: BillSection[];
  caption: string;
  links: { url: string; label: string }[];
}

interface LawTopic {
  id: string;
  title: string;
  bills: BillItem[];
}

interface LawsDataset {
  stats: {
    bills: number;
    penalSections: number;
    ccpArticles: number;
    otherSections: number;
  };
  keyBills: { id: string; bill: string; topic: string; summary: string }[];
  topics: LawTopic[];
}

const DATA = rawData as LawsDataset;

export function TexasLaws2025Explorer() {
  const [showAppendix, setShowAppendix] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("all");
  const [openBillId, setOpenBillId] = useState<string | null>(null);

  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);

  const filteredTopics = DATA.topics
    .filter((t) => selectedTopic === "all" || t.id === selectedTopic)
    .map((t) => ({
      ...t,
      bills: t.bills.filter((b) => {
        if (!terms.length) return true;
        const secText = b.sections.map((s) => `${s.cite} ${s.heading}`).join(" ");
        const hay =
          `${b.bill} ${b.meta} ${b.summary} ${b.codes.join(" ")} ${secText} ${b.caption} ${t.title}`.toLowerCase();
        return terms.every((term) => hay.includes(term));
      }),
    }))
    .filter((t) => t.bills.length > 0);

  const matchCount = filteredTopics.reduce((s, t) => s + t.bills.length, 0);

  return (
    <div className="space-y-12">
      {/* Highlights: 18 Key Criminal Defense Bills */}
      <div>
        <span className="font-meta text-xs uppercase tracking-[0.18em] text-brass-dark">
          High-Impact Highlights · Effective Sept. 1, 2025
        </span>
        <h2 className="mt-2 font-editorial text-3xl font-medium text-ink">
          Key Changes Most Likely to Affect a Houston Criminal Case
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Most statutory changes took effect September 1, 2025, and apply to
          offenses committed on or after that date.
        </p>

        <div className="mt-6 divide-y divide-slate-line border-y border-slate-line bg-ivory">
          {DATA.keyBills.map((kb) => (
            <div
              key={kb.id}
              className="grid gap-3 p-5 sm:grid-cols-12 sm:gap-6"
            >
              <div className="sm:col-span-3">
                <a
                  href={`#${kb.id}`}
                  onClick={() => {
                    setShowAppendix(true);
                    setSelectedTopic("all");
                    setQuery("");
                  }}
                  className="font-editorial text-xl font-semibold text-obsidian hover:text-brass-dark"
                >
                  {kb.bill}
                </a>
                <div className="mt-0.5 font-meta text-[10px] uppercase tracking-[0.12em] text-brass-dark">
                  {kb.topic}
                </div>
              </div>
              <p className="text-sm leading-relaxed text-ink-muted sm:col-span-9">
                {kb.summary}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Collapsible Full 137-Bill Reference Appendix */}
      <div id="all-bills" className="space-y-6 border-t border-slate-line pt-10">
        <div className="flex flex-col justify-between gap-4 border border-slate-line bg-parchment p-6 sm:flex-row sm:items-center">
          <div>
            <span className="font-meta text-[11px] uppercase tracking-[0.18em] text-brass-dark">
              89th Legislature Reference Appendix
            </span>
            <h2 className="mt-1 font-editorial text-2xl font-medium text-ink">
              Full 137-Bill Searchable Directory (87 Penal Code · 340 CCP Articles)
            </h2>
            <p className="mt-1 text-xs text-ink-muted">
              Includes administrative, court-procedure, parole, and specialized
              statutes enacted in 2025 with links to Texas Legislature Online.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAppendix((prev) => !prev)}
            className="inline-flex shrink-0 items-center justify-center gap-2 bg-obsidian px-5 py-3 font-meta text-xs uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-brass hover:text-obsidian"
          >
            {showAppendix ? "Hide 137-Bill Appendix" : "Expand All 137 Bills"}
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                showAppendix ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {showAppendix && (
          <>
        <div className="border border-slate-line bg-ivory p-5 sm:p-6">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search: 49.04, 17.292, bail, protective order, S.B. 9, forgery, expunction..."
              aria-label="Search all 137 Texas criminal law bills"
              className="w-full border border-slate-line bg-white py-3 pl-10 pr-4 text-sm text-ink placeholder:text-slate-400 focus:border-brass-dark focus:outline-none"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedTopic("all")}
              className={`px-3 py-1.5 font-meta text-[11px] uppercase tracking-[0.1em] transition-colors ${
                selectedTopic === "all"
                  ? "bg-obsidian text-ivory"
                  : "border border-slate-line bg-alabaster text-ink-muted hover:border-brass-dark hover:text-ink"
              }`}
            >
              All Topics ({DATA.stats.bills})
            </button>
            {DATA.topics.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedTopic(t.id)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedTopic === t.id
                    ? "bg-brass text-obsidian font-semibold"
                    : "border border-slate-line bg-alabaster text-ink-muted hover:border-brass-dark hover:text-ink"
                }`}
              >
                {t.title} ({t.bills.length})
              </button>
            ))}
          </div>

          <div className="mt-3 font-meta text-[11px] text-ink-muted">
            Showing <strong className="text-ink">{matchCount}</strong> of{" "}
            {DATA.stats.bills} enrolled bills
          </div>
        </div>

        {matchCount === 0 ? (
          <div className="border border-slate-line bg-ivory p-8 text-center text-sm text-ink-muted">
            No bills match &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="space-y-10">
            {filteredTopics.map((topic) => (
              <div key={topic.id}>
                <h3 className="border-b-2 border-obsidian pb-2.5 font-editorial text-2xl font-medium text-ink">
                  {topic.title}
                </h3>
                <div className="divide-y divide-slate-line border-b border-slate-line bg-ivory">
                  {topic.bills.map((b) => {
                    const isOpen = openBillId === b.id;
                    return (
                      <article
                        key={b.id}
                        id={b.id}
                        className="scroll-mt-28 p-5 sm:p-6"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-editorial text-xl font-semibold text-ink">
                            <a
                              href={b.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 hover:text-brass-dark"
                            >
                              {b.bill}
                              <ExternalLink className="h-3.5 w-3.5 text-brass-dark" />
                            </a>
                          </h4>
                          <span className="font-meta text-[11px] text-ink-muted">
                            {b.meta}
                          </span>
                        </div>

                        <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                          {b.summary}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-1.5">
                            {b.codes.map((c) => (
                              <span
                                key={c}
                                className="bg-parchment px-2 py-0.5 font-meta text-[10px] uppercase tracking-[0.08em] text-obsidian"
                              >
                                {c}
                              </span>
                            ))}
                          </div>

                          {b.sections.length > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                setOpenBillId(isOpen ? null : b.id)
                              }
                              className="inline-flex items-center gap-1 font-meta text-[11px] uppercase tracking-[0.12em] text-brass-dark hover:text-obsidian"
                            >
                              {b.sections.length}{" "}
                              {b.sections.length === 1
                                ? "section changed"
                                : "sections changed"}
                              <ChevronDown
                                className={`h-3.5 w-3.5 transition-transform ${
                                  isOpen ? "rotate-180" : ""
                                }`}
                              />
                            </button>
                          )}
                        </div>

                        {isOpen && (
                          <div className="mt-4 border-t border-slate-line pt-4 text-xs text-ink-muted">
                            <ul className="space-y-1.5">
                              {b.sections.map((s, idx) => (
                                <li key={idx}>
                                  <strong className="font-meta text-ink">
                                    {s.cite}
                                  </strong>{" "}
                                  — {s.heading}
                                </li>
                              ))}
                            </ul>
                            {b.caption && (
                              <p className="mt-3 italic text-ink-muted">
                                Official caption: {b.caption}
                              </p>
                            )}
                            {b.links.length > 0 && (
                              <div className="mt-3 flex flex-wrap gap-4 font-meta text-[11px]">
                                {b.links.map((lk) => (
                                  <a
                                    key={lk.url}
                                    href={lk.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-brass-dark underline hover:text-obsidian"
                                  >
                                    {lk.label} ↗
                                  </a>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
          </>
        )}
      </div>
    </div>
  );
}
