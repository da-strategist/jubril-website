import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

const statusStyle: Record<Project["status"], string> = {
  "Live product": "bg-green-50 text-green-700 ring-1 ring-green-200",
  Ongoing: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  Prototype: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  Completed: "bg-gray-100 text-gray-700",
  "In progress": "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
};

export function StatusChip({ status }: { status: Project["status"] }) {
  return <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyle[status]}`}>{status}</span>;
}

export function TagChip({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent">{children}</span>;
}

export function ProjectCard({ project, headingLevel = "h3" }: { project: Project; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <article className="card group relative flex flex-col overflow-hidden transition-shadow hover:shadow-[0_0_0_1px_#d1d1d7,0_8px_24px_-12px_rgba(15,23,42,0.18)]">
      {project.image ? (
        <div className="relative h-52 overflow-hidden border-b border-gray-200 bg-gray-100">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 1024px) 380px, 100vw"
            className="object-cover object-[0_35%]"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col gap-3 p-7">
        <div className="flex flex-wrap gap-2">
          {project.tags.slice(0, 2).map((t) => (
            <TagChip key={t}>{t}</TagChip>
          ))}
          <StatusChip status={project.status} />
        </div>
        <H className="text-[22px] font-semibold tracking-[-0.01em]">
          <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 focus:outline-none">
            {project.title}
          </Link>
        </H>
        <p className="text-[15px] leading-relaxed text-gray-700">{project.summary}</p>
        <p className="mt-auto pt-2 text-[13px] text-gray-500">{project.stack.join(" · ")}</p>
        <span className="text-sm font-medium text-accent group-hover:text-accent-hover">Read the case study →</span>
      </div>
    </article>
  );
}
