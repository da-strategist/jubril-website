import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InsightCard } from "@/components/InsightCard";
import { getInsights, topics, topicSlug } from "@/lib/insights";
import { JsonLd, breadcrumbLd } from "@/lib/jsonld";
import { TopicChips } from "@/components/TopicChips";

const findTopic = (slug: string) => topics.find((t) => topicSlug(t) === slug);

export function generateStaticParams() {
  return topics.map((t) => ({ topic: topicSlug(t) }));
}

export async function generateMetadata({ params }: PageProps<"/insights/topic/[topic]">): Promise<Metadata> {
  const { topic } = await params;
  const name = findTopic(topic);
  if (!name) return {};
  return {
    title: `${name} · Insights`,
    description: `Articles by Jubril Olalekan on ${name.toLowerCase()}.`,
    alternates: { canonical: `/insights/topic/${topic}` },
  };
}

export default async function TopicPage({ params }: PageProps<"/insights/topic/[topic]">) {
  const { topic } = await params;
  const name = findTopic(topic);
  if (!name) notFound();
  const insights = getInsights().filter((a) => a.category === name);

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          { name, path: `/insights/topic/${topic}` },
        ])}
      />
      <section className="container-page py-20 sm:py-24">
        <p className="eyebrow">Insights</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.025em] sm:text-5xl">{name}</h1>
        <div className="mt-10">
          <TopicChips active={name} />
        </div>
        {insights.length ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {insights.map((a) => (
              <InsightCard key={a.slug} insight={a} headingLevel="h2" />
            ))}
          </div>
        ) : (
          <p className="mt-8 text-lg text-gray-600">Nothing published on this topic yet. It&apos;s on the list.</p>
        )}
      </section>
    </>
  );
}
