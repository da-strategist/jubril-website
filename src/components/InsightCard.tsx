import Link from "next/link";
import { formatDate, type Insight } from "@/lib/insights";

export function InsightCard({ insight, headingLevel = "h3" }: { insight: Insight; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <article className="card group relative flex flex-col gap-3 p-8 transition-shadow hover:shadow-[0_0_0_1px_#d1d1d7,0_8px_24px_-12px_rgba(15,23,42,0.18)]">
      <p className="text-[13px] text-gray-500">
        {insight.category} · <time dateTime={insight.date}>{formatDate(insight.date, "short")}</time> ·{" "}
        {insight.readingMinutes} min read
        {insight.status !== "published" ? (
          <span className="ml-2 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-amber-200">
            {insight.status} · not public
          </span>
        ) : null}
      </p>
      <H className="text-[22px] font-semibold leading-snug tracking-[-0.01em]">
        <Link href={`/insights/${insight.slug}`} className="after:absolute after:inset-0 focus:outline-none">
          {insight.title}
        </Link>
      </H>
      <p className="text-[15px] leading-relaxed text-gray-600">{insight.summary}</p>
      <span className="mt-auto pt-2 text-sm font-medium text-accent group-hover:text-accent-hover">Read →</span>
    </article>
  );
}
