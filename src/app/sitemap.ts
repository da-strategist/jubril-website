import type { MetadataRoute } from "next";
import { getInsights, topics, topicSlug } from "@/lib/insights";
import { projects } from "@/lib/projects";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const insights = getInsights().filter((a) => a.status === "published");
  const latest = insights[0]?.date;
  return [
    { url: absoluteUrl("/"), lastModified: latest, priority: 1 },
    { url: absoluteUrl("/about"), priority: 0.9 },
    { url: absoluteUrl("/work"), priority: 0.9 },
    ...projects.map((p) => ({ url: absoluteUrl(`/work/${p.slug}`), priority: p.featured ? 0.8 : 0.6 })),
    { url: absoluteUrl("/insights"), lastModified: latest, priority: 0.8 },
    ...insights.map((a) => ({ url: absoluteUrl(`/insights/${a.slug}`), lastModified: a.updated ?? a.date, priority: 0.7 })),
    ...topics.map((t) => ({ url: absoluteUrl(`/insights/topic/${topicSlug(t)}`), priority: 0.4 })),
    { url: absoluteUrl("/work-with-me"), priority: 0.7 },
    { url: absoluteUrl("/cv"), priority: 0.6 },
  ];
}
