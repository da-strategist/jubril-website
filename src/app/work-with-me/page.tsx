import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { JsonLd, breadcrumbLd } from "@/lib/jsonld";
import { mailto, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work with me · Consulting, roles and collaboration",
  description:
    "Consulting on claims, denials and healthcare data; senior roles in healthcare data and revenue cycle; and collaborations with teams building in healthcare.",
  alternates: { canonical: "/work-with-me" },
  openGraph: { url: "/work-with-me" },
};

const ways = [
  {
    icon: "shield",
    title: "Consulting",
    text: "Claim validation and denial prevention, revenue-cycle data models, coding and payer-rule logic turned into specifications your team can build from.",
    cta: "Discuss a project",
    subject: "Consulting enquiry",
  },
  {
    icon: "database",
    title: "Senior roles",
    text: "Healthcare data, analytics engineering and revenue-cycle roles where clinical-coding knowledge and engineering both count.",
    cta: "Discuss a role",
    subject: "Role enquiry",
  },
  {
    icon: "translate",
    title: "Collaboration",
    text: "Teams building in claims, coding, health insurance or disease surveillance who need someone fluent in both the domain and the data.",
    cta: "Start a conversation",
    subject: "Collaboration enquiry",
  },
];

export default function WorkWithMePage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Work with me", path: "/work-with-me" }])} />
      <section className="container-page py-20 sm:py-24">
        <div className="max-w-3xl fade-up">
          <p className="eyebrow">Work with me</p>
          <h1 className="mt-4 text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-6xl">
            Have a claims or healthcare-data problem? Let&apos;s talk.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-gray-600 sm:text-xl">
            Tell me a little about what you&apos;re working on and I&apos;ll get back to you. I&apos;m based in{" "}
            {site.location} and work with teams anywhere.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {ways.map((w) => (
            <div key={w.title} className="card flex flex-col gap-4 p-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Icon name={w.icon} />
              </span>
              <h2 className="text-xl font-semibold">{w.title}</h2>
              <p className="text-[15px] leading-relaxed text-gray-600">{w.text}</p>
              <a href={mailto(w.subject)} className="btn-primary mt-auto self-start">
                {w.cta}
              </a>
            </div>
          ))}
        </div>

        <div className="card mt-6 flex flex-wrap items-center justify-between gap-4 p-8">
          <div>
            <h2 className="font-semibold">Prefer something else?</h2>
            <p className="mt-1 text-[15px] text-gray-600">
              Email <a href={`mailto:${site.email}`} className="link">{site.email}</a> or connect on LinkedIn.
            </p>
          </div>
          <a href={site.linkedin} className="btn-secondary">
            LinkedIn ↗
          </a>
        </div>
      </section>
    </>
  );
}
