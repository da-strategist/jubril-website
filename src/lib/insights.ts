import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

// Articles live in content/insights/*.md, one file each, with frontmatter.
// Only `published` articles appear in production. Vercel preview deployments
// and local development also show `review` drafts so they can be checked first.

export type InsightStatus = "draft" | "review" | "published" | "archived";

export type Insight = {
  slug: string;
  title: string;
  subtitle?: string;
  summary: string;
  date: string; // ISO yyyy-mm-dd
  updated?: string;
  category: string;
  tags: string[];
  status: InsightStatus;
  cover?: { src: string; alt: string };
  originalUrl?: string;
  readingMinutes: number;
  html: string;
};

const DIR = path.join(process.cwd(), "content", "insights");

export const topics = [
  "Revenue cycle & claims",
  "Clinical coding & documentation",
  "Healthcare data engineering",
  "Disease surveillance",
] as const;

function visibleStatuses(): InsightStatus[] {
  const isProduction = process.env.VERCEL_ENV
    ? process.env.VERCEL_ENV === "production"
    : process.env.NODE_ENV === "production";
  return isProduction ? ["published"] : ["published", "review"];
}

function readingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

function load(file: string): Insight {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { data, content } = matter(raw);
  const slug = file.replace(/\.md$/, "");
  for (const key of ["title", "summary", "date", "category", "status"]) {
    if (!data[key]) throw new Error(`content/insights/${file}: missing "${key}" in frontmatter`);
  }
  return {
    slug,
    title: data.title,
    subtitle: data.subtitle,
    summary: data.summary,
    date: String(data.date instanceof Date ? data.date.toISOString().slice(0, 10) : data.date),
    updated: data.updated ? String(data.updated) : undefined,
    category: data.category,
    tags: data.tags ?? [],
    status: data.status,
    cover: data.cover,
    originalUrl: data.originalUrl,
    readingMinutes: data.readingMinutes ?? readingMinutes(content),
    html: marked.parse(content, { async: false }) as string,
  };
}

export function getInsights(): Insight[] {
  const show = visibleStatuses();
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map(load)
    .filter((a) => show.includes(a.status))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getInsight(slug: string): Insight | undefined {
  return getInsights().find((a) => a.slug === slug);
}

export function topicSlug(topic: string): string {
  return topic
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function formatDate(iso: string, style: "long" | "short" = "long"): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return d.toLocaleDateString("en-GB", {
    day: style === "long" ? "numeric" : undefined,
    month: style === "long" ? "long" : "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
