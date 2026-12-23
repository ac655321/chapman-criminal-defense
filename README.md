# Aaron Chapman Law — Website Redesign (Next.js App Router)

Modern, high-conversion, SEO-first criminal defense website for **Aaron Chapman Law, PLLC** (`chapmancriminaldefense.com`).

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` to preview locally.

## Drop In Your Portrait Photo

Drop your headshot into:
`public/images/aaron-chapman.jpg` (also supports `.jpeg`, `.png`, or `.webp`).

The site automatically detects the file and displays it across the Homepage and About page.

## Daily Publishing (Adding New Legal Guides / Blog Posts)

Create a new `.mdx` file inside `content/guides/` (e.g., `content/guides/houston-dwi-alr-hearing.mdx`) with frontmatter:

```yaml
---
title: "Your Guide Headline"
description: "Compelling 150-char SEO meta description."
publishedAt: "2026-12-17"
updatedAt: "2026-12-17"
category: "DWI Defense"
statute: "Tex. Transp. Code Ch. 724"
relatedPracticeSlug: "dwi"
faqs:
  - question: "Common client question?"
    answer: "Clear, accurate Texas answer."
---
```

Every guide automatically gets:
- Table of Contents & reading time
- Attorney E-E-A-T review stamp (`Aaron Chapman, Esq. · TX Bar #24079788`)
- `Article`, `FAQPage`, and `BreadcrumbList` JSON-LD schema
- Automatic inclusion in `/guides`, the homepage feed, and `/sitemap.xml`

## Enabling Live Form Emails

Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` and `CONTACT_TO_EMAIL`.
