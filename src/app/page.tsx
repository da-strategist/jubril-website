import Image from "next/image";
import Link from "next/link";
import { CtaSection } from "@/components/CtaSection";
import { Icon } from "@/components/Icon";
import { InsightCard } from "@/components/InsightCard";
import { ProjectCard, StatusChip, TagChip } from "@/components/ProjectCard";
import { getInsights, topics, topicSlug } from "@/lib/insights";
import { JsonLd, personLd } from "@/lib/jsonld";
import { phases } from "@/lib/journey";
import { featuredProjects, getProject } from "@/lib/projects";
import { site } from "@/lib/site";

const proof = [
  {
    label: "Trained in health records",
    text: "Registered Health Information Manager (RHIM) since 2015. Clinical coding with ICD-10/11, ICD-10-PCS and CPT.",
  },
  {
    label: "Built for hospitals before",
    text: "Helped design coding and insurance software for 4 hospitals, and trained 100+ healthcare staff.",
  },
  { label: "Building now", text: "Founder and sole builder of VeriClaim, with a live demo." },
];

const problems = [
  {
    icon: "shield",
    title: "Claims that get denied for reasons you could have caught",
    text: "Most denials come from a missing diagnosis, two codes that can't be billed together, or an authorisation number that never reached the claim. I build the checks that catch these before submission.",
  },
  {
    icon: "database",
    title: "Revenue data nobody fully trusts",
    text: "When the logic behind a report lives in one analyst's head, the numbers drift. I build tested, documented data models (dbt, SQL, Power BI) so finance and operations teams are working from the same numbers.",
  },
  {
    icon: "translate",
    title: "Coders and engineers who don't speak the same language",
    text: "I've worked as both. I turn coding rules, payer requirements and how health records actually move between departments into specifications and data models developers can build from.",
  },
];

function ClaimIllustration() {
  const rows = [
    { tone: "bg-red-50 text-red-700 ring-red-200", label: "Error", text: "Service needs prior authorisation; no auth number" },
    { tone: "bg-amber-50 text-amber-700 ring-amber-200", label: "Warning", text: "NCCI edit: these two codes need a modifier" },
    { tone: "bg-green-50 text-green-700 ring-green-200", label: "Fixed", text: "Primary diagnosis added" },
  ];
  return (
    <div className="flex h-full flex-col justify-center bg-navy p-8 sm:p-10">
      <div className="rounded-2xl bg-white p-6 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]">
        <p className="text-sm font-semibold">
          Claim CLM-10482 <span className="font-normal text-gray-500">· Risk 72</span>
        </p>
        <ul className="mt-4 space-y-2.5">
          {rows.map((r) => (
            <li key={r.label} className="flex items-start gap-3 text-sm">
              <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ${r.tone}`}>{r.label}</span>
              <span className="text-gray-700">{r.text}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-4 text-xs text-slate-400">Illustration · synthetic data</p>
    </div>
  );
}

export default function Home() {
  const insights = getInsights().slice(0, 2);
  const vericlaim = getProject("vericlaim")!;
  const others = featuredProjects.filter((p) => p.slug !== "vericlaim");

  return (
    <>
      <JsonLd data={personLd} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(10,108,224,0.12),transparent)]"
        />
        <div className="container-page relative grid items-center gap-14 py-20 sm:py-28 lg:grid-cols-[1.35fr_1fr]">
          <div className="fade-up">
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] text-gray-700 ring-1 ring-gray-200">
              <span className="h-2 w-2 rounded-full bg-green-500" aria-hidden="true" />
              Building VeriClaim · Open to consulting and senior roles
            </p>
            <p className="eyebrow mt-8">
              Healthcare data · Revenue cycle · Clinical coding (ICD-10/11, ICD-10-PCS, CPT) · Analytics engineering
            </p>
            <h1 className="mt-4 text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-6xl">
              I make healthcare revenue data trustworthy, from the coding rule to the pipeline.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 sm:text-xl">
              I started in hospital health-records departments, coding diagnoses and procedures with ICD-10/11, ICD-10-PCS
              and CPT. I then spent more than three years helping design clinical coding and health insurance software.
              Today I build data platforms and products, including VeriClaim, a tool that catches claim errors before they
              turn into denials.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/work" className="btn-primary">
                See my work
              </Link>
              <Link href="/work-with-me" className="btn-secondary">
                Work with me
              </Link>
            </div>
            <p className="mt-6 text-sm text-gray-500">Based in {site.location}</p>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="overflow-hidden rounded-[2rem] ring-1 ring-gray-200">
              <Image
                src={site.portrait}
                alt={`Portrait of ${site.name}`}
                width={480}
                height={480}
                priority
                className="aspect-square w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white px-5 py-4 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.25)] ring-1 ring-gray-200">
              <p className="text-xs text-gray-500">Now building</p>
              <p className="text-[15px] font-semibold">VeriClaim</p>
            </div>
          </div>
        </div>
      </section>

      {/* Proof strip */}
      <section aria-label="At a glance" className="container-page">
        <div className="grid gap-px overflow-hidden rounded-3xl bg-gray-200 ring-1 ring-gray-200 md:grid-cols-3">
          {proof.map((item) => (
            <div key={item.label} className="bg-white p-7">
              <p className="text-sm font-semibold">{item.label}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-gray-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Selected projects */}
      <section aria-labelledby="projects-heading" className="container-page py-24 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Selected projects</p>
            <h2 id="projects-heading" className="mt-3 text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              Healthcare first
            </h2>
          </div>
          <Link href="/work" className="link text-[15px]">
            See all projects →
          </Link>
        </div>

        <article className="card mt-10 grid overflow-hidden lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col gap-4 p-8 sm:p-10">
            <div className="flex flex-wrap gap-2">
              <TagChip>Healthcare · Revenue cycle</TagChip>
              <StatusChip status={vericlaim.status} />
            </div>
            <h3 className="text-3xl font-semibold tracking-[-0.02em]">VeriClaim</h3>
            <p className="text-lg leading-relaxed text-gray-700">{vericlaim.summary}</p>
            <p className="text-[15px] text-gray-600">
              <span className="font-semibold text-gray-900">The problem:</span> preventable denials cost weeks of cash and
              hours of rework.
            </p>
            <p className="text-[13px] text-gray-500">{vericlaim.stack.join(" · ")}</p>
            <div className="mt-2 flex flex-wrap gap-5 text-sm">
              <Link href="/work/vericlaim" className="link">
                Read the case study →
              </Link>
              {vericlaim.links.map((l) => (
                <a key={l.href} href={l.href} className="link">
                  {l.label} ↗
                </a>
              ))}
            </div>
          </div>
          <ClaimIllustration />
        </article>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {others.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      {/* Problems */}
      <section aria-labelledby="help-heading" className="border-y border-gray-200 bg-white">
        <div className="container-page py-24 sm:py-28">
          <p className="eyebrow">Where I can help</p>
          <h2 id="help-heading" className="mt-3 text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
            Problems I know from both sides
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {problems.map((p) => (
              <div key={p.title} className="rounded-3xl bg-gray-50 p-7 ring-1 ring-gray-200/70">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Icon name={p.icon} />
                </span>
                <h3 className="mt-5 text-lg font-semibold leading-snug">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-gray-600">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section aria-labelledby="journey-heading" className="container-page py-24 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">The journey</p>
            <h2 id="journey-heading" className="mt-3 text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              From health records to data platforms
            </h2>
          </div>
          <Link href="/about" className="link text-[15px]">
            Read the full story →
          </Link>
        </div>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {phases.map((ph, i) => {
            const last = i === phases.length - 1;
            return (
              <li key={ph.id} className={`border-t-2 pt-4 ${last ? "border-accent" : "border-gray-200"}`}>
                <Link href={`/about#${ph.id}`} className="group block">
                  <div className="relative mb-4 h-32 overflow-hidden rounded-2xl bg-white ring-1 ring-gray-200">
                    {ph.image ? (
                      <Image src={ph.image.src} alt={ph.image.alt} fill sizes="240px" className="object-cover object-left-top" />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-accent-soft to-white text-accent">
                        <Icon name={ph.icon} size={36} />
                      </div>
                    )}
                  </div>
                  <p className={`text-[13px] font-semibold ${last ? "text-accent" : "text-gray-500"}`}>
                    {ph.number} · {ph.years}
                  </p>
                  <p className="mt-1 font-semibold group-hover:text-accent">{ph.label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">{ph.line}</p>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Insights */}
      <section aria-labelledby="insights-heading" className="border-t border-gray-200 bg-white">
        <div className="container-page py-24 sm:py-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow">Insights</p>
              <h2 id="insights-heading" className="mt-3 text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
                What I&apos;m thinking about
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed text-gray-600">
                I write on several topics in healthcare. Right now my thoughts have turned to why claims still fail in the
                era of EHRs and AI, what coding rules mean for data, and how to build healthcare data you can trust.
              </p>
            </div>
            <Link href="/insights" className="link text-[15px]">
              All insights →
            </Link>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2">
            {topics.map((t) => (
              <li key={t}>
                <Link
                  href={`/insights/topic/${topicSlug(t)}`}
                  className="inline-block rounded-full bg-white px-3.5 py-1.5 text-[13px] text-gray-700 ring-1 ring-gray-200 hover:ring-gray-300"
                >
                  {t}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {insights.map((a) => (
              <InsightCard key={a.slug} insight={a} />
            ))}
          </div>
        </div>
      </section>

      <div className="bg-white pt-4">
        <CtaSection />
      </div>
    </>
  );
}
