import fs from "fs";
import path from "path";
import matter from "gray-matter";

const OCA_REPORTS_DIR = path.join(process.cwd(), "content", "oca-reports");

export type OcaChartType =
  | "probation-revocations"
  | "felony-sentencing"
  | "appointed-vs-retained"
  | "mental-health"
  | "solicitation-trafficking"
  | "court-backlog"
  | "motions-to-suppress";

export interface OcaReportFAQ {
  question: string;
  answer: string;
}

export interface OcaReportMeta {
  slug: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  description: string;
  badge: string;
  metric: string;
  chartType: OcaChartType;
  updatedAt: string;
  relatedPracticeSlug: string;
  defaultCharge: string;
  sidebarHeading: string;
  faqs: OcaReportFAQ[];
}

export interface OcaReport extends OcaReportMeta {
  html: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function formatInline(raw: string): string {
  let out = escapeHtml(raw);
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  out = out.replace(
    /`([^`]+)`/g,
    '<code class="font-mono text-sm bg-parchment px-1.5 py-0.5 rounded">$1</code>'
  );
  return out;
}

function renderMarkdown(md: string): string {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out: string[] = [];
  let inUl = false;
  let inOl = false;
  let para: string[] = [];

  const flush = () => {
    if (para.length) {
      out.push(`<p>${formatInline(para.join(" "))}</p>`);
      para = [];
    }
  };
  const closeLists = () => {
    if (inUl) {
      out.push("</ul>");
      inUl = false;
    }
    if (inOl) {
      out.push("</ol>");
      inOl = false;
    }
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      flush();
      closeLists();
      continue;
    }
    if (line.startsWith("### ")) {
      flush();
      closeLists();
      out.push(`<h3>${formatInline(line.slice(4))}</h3>`);
      continue;
    }
    if (line.startsWith("## ")) {
      flush();
      closeLists();
      out.push(`<h2>${formatInline(line.slice(3))}</h2>`);
      continue;
    }
    if (line.startsWith("> ")) {
      flush();
      closeLists();
      out.push(`<blockquote>${formatInline(line.slice(2))}</blockquote>`);
      continue;
    }
    if (line.startsWith("- ") || line.startsWith("* ")) {
      flush();
      if (inOl) {
        out.push("</ol>");
        inOl = false;
      }
      if (!inUl) {
        out.push("<ul>");
        inUl = true;
      }
      out.push(`<li>${formatInline(line.slice(2))}</li>`);
      continue;
    }
    const ol = line.match(/^\d+\.\s+(.*)$/);
    if (ol) {
      flush();
      if (inUl) {
        out.push("</ul>");
        inUl = false;
      }
      if (!inOl) {
        out.push("<ol>");
        inOl = true;
      }
      out.push(`<li>${formatInline(ol[1])}</li>`);
      continue;
    }
    closeLists();
    para.push(line);
  }
  flush();
  closeLists();
  return out.join("\n");
}

export function getAllOcaReports(): OcaReportMeta[] {
  if (!fs.existsSync(OCA_REPORTS_DIR)) return [];

  const files = fs
    .readdirSync(OCA_REPORTS_DIR)
    .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"))
    .sort();

  return files.map((file) => {
    const slug = file.replace(/\.(md|mdx)$/, "");
    const raw = fs.readFileSync(path.join(OCA_REPORTS_DIR, file), "utf8");
    const { data } = matter(raw);
    return {
      slug,
      title: String(data.title ?? slug),
      shortTitle: String(data.shortTitle ?? data.title ?? slug),
      seoTitle: String(data.seoTitle ?? data.title ?? slug),
      description: String(data.description ?? ""),
      badge: String(data.badge ?? "Texas OCA Official Data · 2022–2025"),
      metric: String(data.metric ?? ""),
      chartType: data.chartType as OcaChartType,
      updatedAt: String(data.updatedAt ?? "December 16, 2026"),
      relatedPracticeSlug: String(data.relatedPracticeSlug ?? "domestic-violence"),
      defaultCharge: String(data.defaultCharge ?? ""),
      sidebarHeading: String(data.sidebarHeading ?? "Discuss Your Harris County Case"),
      faqs: Array.isArray(data.faqs) ? (data.faqs as OcaReportFAQ[]) : [],
    };
  });
}

export function getOcaReportBySlug(slug: string): OcaReport | null {
  const mdPath = path.join(OCA_REPORTS_DIR, `${slug}.md`);
  const mdxPath = path.join(OCA_REPORTS_DIR, `${slug}.mdx`);
  const filePath = fs.existsSync(mdPath)
    ? mdPath
    : fs.existsSync(mdxPath)
    ? mdxPath
    : null;
  if (!filePath) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: String(data.title ?? slug),
    shortTitle: String(data.shortTitle ?? data.title ?? slug),
    seoTitle: String(data.seoTitle ?? data.title ?? slug),
    description: String(data.description ?? ""),
    badge: String(data.badge ?? "Texas OCA Official Data · 2022–2025"),
    metric: String(data.metric ?? ""),
    chartType: data.chartType as OcaChartType,
    updatedAt: String(data.updatedAt ?? "December 16, 2026"),
    relatedPracticeSlug: String(data.relatedPracticeSlug ?? "domestic-violence"),
    defaultCharge: String(data.defaultCharge ?? ""),
    sidebarHeading: String(data.sidebarHeading ?? "Discuss Your Harris County Case"),
    faqs: Array.isArray(data.faqs) ? (data.faqs as OcaReportFAQ[]) : [],
    html: renderMarkdown(content),
  };
}
