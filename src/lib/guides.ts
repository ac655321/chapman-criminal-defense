import fs from "fs";
import path from "path";
import matter from "gray-matter";

const GUIDES_DIR = path.join(process.cwd(), "content", "guides");

export interface GuideFAQ {
  question: string;
  answer: string;
}

export interface LegalGuideMeta {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  category: string;
  statute: string;
  relatedPracticeSlug: string;
  readingTime: string;
  faqs: GuideFAQ[];
}

export interface GuideHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface LegalGuide extends LegalGuideMeta {
  content: string;
  html: string;
  headings: GuideHeading[];
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function formatInline(raw: string): string {
  let out = escapeHtml(raw);
  // Links: [text](url)
  out = out.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a href="$2">$1</a>'
  );
  // Bold: **text**
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  // Italic: *text*
  out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  // Inline code: `text`
  out = out.replace(
    /`([^`]+)`/g,
    '<code class="font-mono text-sm bg-parchment px-1.5 py-0.5 rounded">$1</code>'
  );
  return out;
}

function renderMarkdown(md: string): { html: string; headings: GuideHeading[] } {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const htmlParts: string[] = [];
  const headings: GuideHeading[] = [];

  let inUl = false;
  let inOl = false;
  let paragraphLines: string[] = [];

  const flushParagraph = () => {
    if (paragraphLines.length > 0) {
      htmlParts.push(`<p>${formatInline(paragraphLines.join(" "))}</p>`);
      paragraphLines = [];
    }
  };

  const closeLists = () => {
    if (inUl) {
      htmlParts.push("</ul>");
      inUl = false;
    }
    if (inOl) {
      htmlParts.push("</ol>");
      inOl = false;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      closeLists();
      continue;
    }

    if (line.startsWith("### ")) {
      flushParagraph();
      closeLists();
      const text = line.slice(4).trim();
      const id = slugifyHeading(text);
      headings.push({ id, text, level: 3 });
      htmlParts.push(`<h3 id="${id}">${formatInline(text)}</h3>`);
      continue;
    }

    if (line.startsWith("## ")) {
      flushParagraph();
      closeLists();
      const text = line.slice(3).trim();
      const id = slugifyHeading(text);
      headings.push({ id, text, level: 2 });
      htmlParts.push(`<h2 id="${id}">${formatInline(text)}</h2>`);
      continue;
    }

    if (line.startsWith("> ")) {
      flushParagraph();
      closeLists();
      htmlParts.push(`<blockquote>${formatInline(line.slice(2).trim())}</blockquote>`);
      continue;
    }

    if (line.startsWith("- ") || line.startsWith("* ")) {
      flushParagraph();
      if (inOl) {
        htmlParts.push("</ol>");
        inOl = false;
      }
      if (!inUl) {
        htmlParts.push("<ul>");
        inUl = true;
      }
      htmlParts.push(`<li>${formatInline(line.slice(2).trim())}</li>`);
      continue;
    }

    const orderedMatch = line.match(/^\d+\.\s+(.*)$/);
    if (orderedMatch) {
      flushParagraph();
      if (inUl) {
        htmlParts.push("</ul>");
        inUl = false;
      }
      if (!inOl) {
        htmlParts.push("<ol>");
        inOl = true;
      }
      htmlParts.push(`<li>${formatInline(orderedMatch[1].trim())}</li>`);
      continue;
    }

    closeLists();
    paragraphLines.push(line);
  }

  flushParagraph();
  closeLists();

  return { html: htmlParts.join("\n"), headings };
}

function estimateReadingTime(text: string): string {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(2, Math.ceil(words / 220));
  return `${minutes} min read`;
}

export function getAllGuides(): LegalGuideMeta[] {
  if (!fs.existsSync(GUIDES_DIR)) return [];

  const files = fs
    .readdirSync(GUIDES_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));

  const guides = files.map((file) => {
    const slug = file.replace(/\.(mdx|md)$/, "");
    const raw = fs.readFileSync(path.join(GUIDES_DIR, file), "utf8");
    const { data, content } = matter(raw);

    return {
      slug,
      title: String(data.title ?? slug),
      description: String(data.description ?? ""),
      publishedAt: String(data.publishedAt ?? "2026-12-01"),
      updatedAt: String(data.updatedAt ?? data.publishedAt ?? "2026-12-01"),
      category: String(data.category ?? "Houston Criminal Law"),
      statute: String(data.statute ?? "Texas Penal Code"),
      relatedPracticeSlug: String(data.relatedPracticeSlug ?? "domestic-violence"),
      readingTime: estimateReadingTime(content),
      faqs: Array.isArray(data.faqs) ? (data.faqs as GuideFAQ[]) : [],
    };
  });

  return guides.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getGuideBySlug(slug: string): LegalGuide | null {
  const mdxPath = path.join(GUIDES_DIR, `${slug}.mdx`);
  const mdPath = path.join(GUIDES_DIR, `${slug}.md`);
  const filePath = fs.existsSync(mdxPath)
    ? mdxPath
    : fs.existsSync(mdPath)
    ? mdPath
    : null;

  if (!filePath) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const { html, headings } = renderMarkdown(content);

  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    publishedAt: String(data.publishedAt ?? "2026-12-01"),
    updatedAt: String(data.updatedAt ?? data.publishedAt ?? "2026-12-01"),
    category: String(data.category ?? "Houston Criminal Law"),
    statute: String(data.statute ?? "Texas Penal Code"),
    relatedPracticeSlug: String(data.relatedPracticeSlug ?? "domestic-violence"),
    readingTime: estimateReadingTime(content),
    faqs: Array.isArray(data.faqs) ? (data.faqs as GuideFAQ[]) : [],
    content,
    html,
    headings,
  };
}
