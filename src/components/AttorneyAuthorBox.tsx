import Link from "next/link";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/site";

interface AttorneyAuthorBoxProps {
  updatedAt?: string;
}

export function AttorneyAuthorBox({ updatedAt = "December 2026" }: AttorneyAuthorBoxProps) {
  return (
    <div className="my-8 flex flex-col gap-4 border border-slate-line bg-parchment/70 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-4">
        <div className="relative h-12 w-12 shrink-0 overflow-hidden border border-brass/60 bg-obsidian">
          <Image
            src="/images/aaron-chapman.jpg"
            alt="Attorney Aaron Chapman"
            fill
            sizes="48px"
            className="object-cover object-top"
          />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 font-meta text-[11px] uppercase tracking-[0.14em] text-brass-dark">
              <ShieldCheck className="h-3.5 w-3.5" />
              Reviewed by Legal Counsel
            </span>
            <span className="text-slate-400">·</span>
            <span className="font-meta text-[11px] text-ink-muted">
              Updated {updatedAt}
            </span>
          </div>
          <p className="mt-1 text-sm font-semibold text-ink">
            <Link href="/about" className="hover:text-brass-dark hover:underline">
              {SITE.attorneyName}, Esq.
            </Link>{" "}
            <span className="font-normal text-ink-muted">
              — Former Harris County Chief Prosecutor · NYU School of Law · TX
              Bar #{SITE.barNumber}
            </span>
          </p>
        </div>
      </div>
      <Link
        href="/about"
        className="shrink-0 font-meta text-xs uppercase tracking-[0.14em] text-brass-dark hover:underline"
      >
        Full Credentials →
      </Link>
    </div>
  );
}
