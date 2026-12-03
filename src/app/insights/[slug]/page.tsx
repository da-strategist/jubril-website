import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InsightCard } from "@/components/InsightCard";
import { formatDate, getInsight, getInsights, topicSlug } from "@/lib/insights";
import { JsonLd, breadcrumbLd } from "@/lib/jsonld";
import { absoluteUrl, site } from "@/lib/site";

export function generateStaticParams() {
  return getInsights().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = getInsight(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.summary,
    alternates: { canonical: `/insights/${a.slug}` },
    robots: a.status === "published" ? undefined : { index: false, follow: false },
    openGraph: {
      type: "article",
      url: `/insights/${a.slug}`,
      title: a.title,
      description: a.summary,
      publishedTime: a.date,
      modifiedTime: a.updated ?? a.date,
      authors: [site.name],
      tags: a.tags,
      images: a.cover ? [{ url: a.cover.src, alt: a.cover.alt }] : undefined,
    },
  };
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const a = getInsight(slug);
  if (!a) notFound();
  const related = getInsights()
    .filter((x) => x.slug !== a.slug)
    .slice(0, 2);
  const url = absoluteUrl(`/insights/${a.slug}`);
  const shareLinkedIn = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

  return (
    <div className="bg-white">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: a.title,
          description: a.summary,
          datePublished: a.date,
          dateModified: a.updated ?? a.date,
          author: { "@type": "Person", "@id": absoluteUrl("/#person"), name: site.name, url: site.url },
          image: a.cover ? absoluteUrl(a.cover.src) : undefined,
          mainEntityOfPage: url,
          articleSection: a.category,
          keywords: a.tags.join(", "),
        }}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          { name: a.title, path: `/insights/${a.slug}` },
        ])}
      />

      <article>
        <header className="mx-auto max-w-[44rem] px-6 pt-16 sm:pt-20">
          <Link href="/insights" className="link text-sm">
            ← All insights
          </Link>
          {a.status !== "published" ? (
            <p className="mt-6 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800 ring-1 ring-amber-200">
              Draft ({a.status}). Visible on previews only, not on the live site.
            </p>
          ) : null}
          <p className="mt-7">
            <Link href={`/insights/topic/${topicSlug(a.category)}`} className="eyebrow hover:text-accent-hover">
              {a.category}
            </Link>
          </p>
          <h1 className="mt-4 text-balance text-[2.2rem] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-5xl">
            {a.title}
          </h1>
          {a.subtitle ? <p className="mt-5 text-xl leading-normal text-gray-600 sm:text-[21px]">{a.subtitle}</p> : null}
          <div className="mt-7 flex flex-wrap items-center gap-4 border-b border-gray-100 pb-7">
            <Image src={site.portrait} alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
            <div>
              <p className="text-[15px] font-semibold">{site.name}</p>
              <p className="text-[13px] text-gray-500">
                <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readingMinutes} min read
              </p>
            </div>
            <a
              href={shareLinkedIn}
              className="ml-auto rounded-full px-3.5 py-1.5 text-[13px] text-gray-700 ring-1 ring-gray-200 hover:bg-gray-50"
            >
              Share on LinkedIn
            </a>
          </div>
        </header>

        {a.cover ? (
          <figure className="mx-auto mt-10 max-w-4xl px-6">
            <Image
              src={a.cover.src}
              alt={a.cover.alt}
              width={1200}
              height={680}
              priority
              sizes="(min-width: 896px) 848px, 100vw"
              className="w-full rounded-3xl ring-1 ring-gray-200"
            />
          </figure>
        ) : null}

        <div className="prose-article mx-auto max-w-[44rem] px-6 pt-12" dangerouslySetInnerHTML={{ __html: a.html }} />

        <footer className="mx-auto max-w-[44rem] px-6 pt-10">
          {a.tags.length ? (
            <ul className="flex flex-wrap gap-2" aria-label="Tags">
              {a.tags.map((t) => (
                <li key={t} className="rounded-full bg-gray-50 px-3 py-1.5 text-[13px] text-gray-700">
                  {t}
                </li>
              ))}
            </ul>
          ) : null}
          <div className="mt-9 flex flex-wrap items-start gap-5 rounded-3xl bg-gray-50 p-7">
            <Image src={site.portrait} alt="" width={64} height={64} className="h-16 w-16 rounded-full object-cover" />
            <div className="min-w-0 flex-1 basis-72">
              <p className="font-semibold">{site.name}</p>
              <p className="mt-1.5 text-[15px] leading-relaxed text-gray-600">
                Health information management professional and data and analytics engineer, based in {site.location}.
                Founder of VeriClaim.
              </p>
              <Link href="/work-with-me" className="link mt-3 inline-block text-sm">
                Work with me →
              </Link>
            </div>
          </div>
        </footer>
      </article>

      {related.length ? (
        <section aria-labelledby="related" className="container-page py-24">
          <h2 id="related" className="text-2xl font-semibold tracking-[-0.02em]">
            Keep reading
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {related.map((r) => (
              <InsightCard key={r.slug} insight={r} />
            ))}
          </div>
        </section>
      ) : (
        <div className="pb-24" />
      )}
    </div>
  );
}
