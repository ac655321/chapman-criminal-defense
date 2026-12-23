import fs from "fs";
import path from "path";
import Image from "next/image";
import { SITE } from "@/lib/site";

export function AttorneyPortrait() {
  const portraitCandidates = [
    "aaron-chapman.jpg",
    "aaron-chapman.jpeg",
    "aaron-chapman.png",
    "aaron-chapman.webp",
  ];

  const existingFile = portraitCandidates.find((file) =>
    fs.existsSync(path.join(process.cwd(), "public", "images", file))
  );

  if (existingFile) {
    return (
      <div className="relative aspect-[4/5] w-full overflow-hidden border border-obsidian-border bg-obsidian">
        <Image
          src={`/images/${existingFile}`}
          alt="Attorney Aaron Chapman — Houston Criminal Defense Lawyer"
          fill
          className="object-cover object-top"
          sizes="(max-width: 1024px) 100vw, 40vw"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-transparent p-5">
          <div className="font-editorial text-xl font-medium text-ivory">
            {SITE.attorneyName}, Esq.
          </div>
          <div className="font-meta text-[11px] uppercase tracking-[0.16em] text-brass-light">
            Former Harris County Chief Prosecutor · TX Bar #{SITE.barNumber}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden border border-obsidian-border bg-obsidian bg-architectural-grid p-8 text-ivory">
      <div className="flex items-center justify-between border-b border-obsidian-border pb-4">
        <span className="font-meta text-[11px] uppercase tracking-[0.2em] text-brass-light">
          Founding Trial Counsel
        </span>
        <span className="font-meta text-[11px] text-slate-400">
          TX BAR #{SITE.barNumber}
        </span>
      </div>

      <div className="my-auto py-8">
        <div className="mx-auto flex h-24 w-24 items-center justify-center border border-brass/70 bg-obsidian-soft text-brass">
          <span className="font-editorial text-4xl font-semibold tracking-tight">
            AC
          </span>
        </div>
        <div className="mt-6 text-center">
          <div className="font-editorial text-3xl font-medium text-ivory">
            {SITE.attorneyName}
          </div>
          <p className="mt-2 font-meta text-xs uppercase tracking-[0.18em] text-brass-light">
            NYU Law · Harris County DA&apos;s Office · Susman Godfrey
          </p>
        </div>
      </div>

      <div className="space-y-2 border-t border-obsidian-border pt-4 text-xs text-slate-300">
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Prosecutorial Tenure</span>
          <span className="font-medium text-ivory">10+ Years (Chief Prosecutor)</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Jurisdictions</span>
          <span className="font-medium text-ivory">Harris &amp; Montgomery Counties</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Fee Structure</span>
          <span className="font-medium text-brass-light">Predictable Flat Fees</span>
        </div>
      </div>
    </div>
  );
}
