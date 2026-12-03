import type { Metadata } from "next";
import { InsightCard } from "@/components/InsightCard";
import { TopicChips } from "@/components/TopicChips";
import { getInsights } from "@/lib/insights";
import { JsonLd, breadcrumbLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Insights · Claims, clinical coding and healthcare data",
  description:
    "Writing on why claims still fail in the era of EHRs and AI, what coding rules mean for data, disease surveillance, and building healthcare data you can trust.",
  alternates: { canonical: "/insights" },
  openGraph: { url: "/insights" },
};

export default function InsightsPage() {
  const insights = getInsights();
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }])} />
      <section className="container-page py-20 sm:py-24">
        <div className="max-w-3xl fade-up">
          <p className="eyebrow">Insights</p>
          <h1 className="mt-4 text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-6xl">
            What I&apos;m thinking about
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-gray-600 sm:text-xl">
            I write on several topics in healthcare. Right now my thoughts have turned to why claims still fail in the era
            of EHRs and AI, what coding rules mean for data, and how to build healthcare data you can trust.
          </p>
        </div>
        <div className="mt-10">
          <TopicChips />
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {insights.map((a) => (
            <InsightCard key={a.slug} insight={a} headingLevel="h2" />
          ))}
        </div>
      </section>
    </>
  );
}
