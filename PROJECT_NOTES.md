# Aaron Chapman Law, PLLC — Website Project Notes

Reference guide for continuing development in Antigravity across computers.

## Core Identity & Firm Details
- **Firm:** Aaron Chapman Law, PLLC (`https://www.chapmancriminaldefense.com`)
- **Attorney:** Aaron Chapman — J.D., New York University School of Law (2011); Texas Bar `#24079788` (admitted Dec. 2011)
- **Phone / Availability:** `(936) 463-8641` · Available 24/7 · Flat-fee criminal defense
- **Google Reviews:** `5.0 ★` across `29` verified Google reviews (`src/data/reviews.ts`)

## Mandatory Accuracy & Positioning Rules
1. **Susman Godfrey L.L.P. (CRITICAL):** Describe Aaron's work at Susman Godfrey strictly as **commercial litigation**—**NEVER** pair "trial" or "trial litigation" with Susman Godfrey. Attribute all criminal trial experience exclusively to his **10+ years at the Harris County District Attorney's Office** (Chief Prosecutor in Felony District Courts, Financial Crimes, Public Corruption, and Child Abuse).
2. **Office Location Display (Option 1):** Display `"Houston, TX · Serving Harris & Montgomery Counties · In-Person Meetings by Appointment & 24/7 Virtual Consultations"`. Do **NOT** list `1210 W Clay St #12` and **NEVER** display any private home address.
3. **English Only:** Do not add Spanish / *Se Habla Español* badges.
4. **89th Legislature (2025) Page:** Keep at `/guides/texas-criminal-law-changes-2025` (linked from `/guides` and `/sitemap.xml`, not in the main Footer or `/research` hub).
5. **Texas Bar Ethics & Data Disclaimers:** Keep disclaimers on statistics and reviews (*"Past results do not guarantee a similar outcome"*; general information only, not legal advice). Never publish individual defendant names, SPNs, or case numbers from District Clerk files.
6. **Harris County District Courts Page:** Present all 29 active felony district courts (`174th–497th`) in **strict numerical order** with zero judge names and zero "best/worst" rankings.

## Design System
- **Palette:** Obsidian (`#0B1320`), Alabaster (`#F7F5F0`), Parchment (`#EFECE4`), Burnished Brass (`#B8925A`)
- **Fonts:** `Newsreader` (editorial serif), `Plus Jakarta Sans` (body), `JetBrains Mono` (metadata/stats)
- **Brand Assets (`public/images/`):**
  - `ac-law-logo.png` (official white knockout logo)
  - `aaron-chapman.jpg` (attorney headshot)
  - `hero-houston-dusk.jpg` (homepage hero)
  - `houston-1873-obsidian-hero.jpg`, `houston-1873-archival-plate.jpg`, `houston-1873-courthouse-emblem.jpg` (bespoke 1873 Augustus Koch Houston lithograph treatments used on `/locations/harris-county`)

## Architecture & Editing Workflow
- **Stack:** Next.js 15 App Router + TypeScript + Tailwind CSS v4 (`51/51` static pages + `/api/contact`)
- **Editable Markdown Content:**
  - Guides / Blog Posts: `content/guides/*.mdx`
  - Texas OCA Reports: `content/oca-reports/*.md`
- **Processed Research Datasets:** `src/data/research/*.json` & `*.ts` (all processed aggregates are committed directly in Git; raw `claud files 1/` District Clerk `.txt` dumps are ignored via `.gitignore` because they exceed GitHub's 100 MB limit).
- **Legacy WordPress Migration Redirects:** All 22 live URLs from `www.chapmancriminaldefense.com/sitemap_index.xml` are either matched 1-to-1 or permanently `301`-redirected in `next.config.ts`.

## Local Commands
```powershell
npm install        # First time on a new machine
npm run dev        # Development server with live reload
npm run build      # Production build (51/51 static pages)
npm run start      # Serve production build on http://localhost:3000
```
