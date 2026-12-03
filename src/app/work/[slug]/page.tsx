import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaSection } from "@/components/CtaSection";
import { StatusChip, TagChip } from "@/components/ProjectCard";
import { JsonLd, breadcrumbLd } from "@/lib/jsonld";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.title} · Case study`,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: {
      url: `/work/${p.slug}`,
      type: "article",
      images: p.image ? [{ url: p.image.src, width: p.image.width, height: p.image.height, alt: p.image.alt }] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/work" },
          { name: p.title, path: `/work/${p.slug}` },
        ])}
      />
      <article>
        <header className="container-page pt-16 sm:pt-20">
          <Link href="/work" className="link text-sm">
            ← All projects
          </Link>
          <div className="mt-8 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <TagChip key={t}>{t}</TagChip>
            ))}
            <StatusChip status={p.status} />
          </div>
          <h1 className="mt-4 text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-6xl">{p.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-600 sm:text-xl">{p.summary}</p>
          {p.links.length ? (
            <div className="mt-8 flex flex-wrap gap-3">
              {p.links.map((l, i) => (
                <a key={l.href} href={l.href} className={i === 0 ? "btn-primary" : "btn-secondary"}>
                  {l.label} ↗
                </a>
              ))}
            </div>
          ) : null}
        </header>

        {p.image ? (
          <figure className="container-page mt-14">
            <Image
              src={p.image.src}
              alt={p.image.alt}
              width={p.image.width}
              height={p.image.height}
              sizes="(min-width: 1152px) 1088px, 100vw"
              className="w-full rounded-3xl ring-1 ring-gray-200"
              priority
            />
            {p.image.note ? <figcaption className="mt-3 text-sm text-gray-500">{p.image.note}</figcaption> : null}
          </figure>
        ) : null}

        <div className="container-page grid gap-12 py-20 lg:grid-cols-[1fr_280px]">
          <div className="flex max-w-3xl flex-col gap-12">
            <section aria-labelledby="problem">
              <p className="eyebrow">The problem</p>
              <h2 id="problem" className="sr-only">
                The problem
              </h2>
              <p className="mt-3 text-xl leading-relaxed text-gray-800">{p.problem}</p>
            </section>
            <section aria-labelledby="approach">
              <p className="eyebrow">What I built</p>
              <h2 id="approach" className="sr-only">
                What I built
              </h2>
              <ul className="mt-4 flex flex-col gap-4">
                {p.approach.map((a) => (
                  <li key={a.slice(0, 32)} className="flex gap-3 text-lg leading-relaxed text-gray-800">
                    <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
          <aside className="flex flex-col gap-6">
            <div className="card p-6">
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-gray-500">Stack</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <li key={s} className="rounded-full bg-gray-100 px-3 py-1 text-[13px] text-gray-700">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            {p.links.length === 0 ? (
              <div className="card p-6 text-[15px] leading-relaxed text-gray-600">
                The code for this project is private. I&apos;m happy to walk through it, or share access, on request.{" "}
                <Link href="/work-with-me" className="link">
                  Get in touch →
                </Link>
              </div>
            ) : null}
          </aside>
        </div>
      </article>
      <CtaSection />
    </>
  );
}
