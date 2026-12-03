import type { Metadata } from "next";
import Link from "next/link";
import { CtaSection } from "@/components/CtaSection";
import { ProjectCard, StatusChip } from "@/components/ProjectCard";
import { JsonLd, breadcrumbLd } from "@/lib/jsonld";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects · Healthcare data, revenue cycle and analytics",
  description:
    "Claim validation, claims denial analytics, insurance-policy RAG, and analytics engineering projects in dbt, BigQuery, Python and Power BI.",
  alternates: { canonical: "/work" },
  openGraph: { url: "/work" },
};

export default function WorkPage() {
  const healthcare = projects.filter((p) => p.category === "Healthcare & revenue cycle" && p.status !== "In progress");
  const analytics = projects.filter((p) => p.category === "Analytics & BI" && p.status !== "In progress");
  const inProgress = projects.filter((p) => p.status === "In progress");

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Projects", path: "/work" }])} />
      <section className="container-page py-20 sm:py-24">
        <div className="max-w-3xl fade-up">
          <p className="eyebrow">Projects</p>
          <h1 className="mt-4 text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-6xl">
            Things I&apos;ve built
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-gray-600 sm:text-xl">
            Healthcare and revenue-cycle work first, then analytics and BI. Project data is synthetic or public; nothing
            here contains patient information.
          </p>
        </div>
      </section>

      <section aria-labelledby="hc" className="container-page pb-20">
        <h2 id="hc" className="text-2xl font-semibold tracking-[-0.02em]">
          Healthcare &amp; revenue cycle
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {healthcare.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      <section aria-labelledby="bi" className="container-page pb-20">
        <h2 id="bi" className="text-2xl font-semibold tracking-[-0.02em]">
          Analytics &amp; BI
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {analytics.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      <section aria-labelledby="wip" className="container-page pb-24">
        <h2 id="wip" className="text-2xl font-semibold tracking-[-0.02em]">
          In progress
        </h2>
        <ul className="card mt-6 divide-y divide-gray-100">
          {inProgress.map((p) => (
            <li key={p.slug} className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
              <div className="min-w-0 flex-1">
                <p className="font-semibold">
                  <Link href={`/work/${p.slug}`} className="hover:text-accent">
                    {p.title}
                  </Link>
                </p>
                <p className="mt-1 text-[15px] text-gray-600">{p.summary}</p>
              </div>
              <StatusChip status={p.status} />
            </li>
          ))}
        </ul>
      </section>

      <CtaSection />
    </>
  );
}
