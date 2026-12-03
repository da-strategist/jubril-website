import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd, breadcrumbLd, personLd } from "@/lib/jsonld";
import { phases } from "@/lib/journey";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About · From health records to data platforms",
  description:
    "How a clinical coder and health information management professional became a healthcare data and analytics engineer and business analyst, and founded VeriClaim.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", type: "profile" },
};

type Stat = { value: string; label: string };

type Section = {
  id: string;
  meta: string;
  title: string;
  roles: string;
  paragraphs: string[];
  stats?: Stat[];
  takeaway?: string;
  icon: string;
};

const sections: Section[] = [
  {
    id: "foundations",
    meta: "Phase 01 · 2010 – 2015",
    title: "Foundations: learning how health information flows",
    roles: "UCH Ibadan · LASUTH (2011) · IICT placement (2012–13) · UITH (2014)",
    icon: "records",
    paragraphs: [
      "I trained in Health Information Management at University College Hospital, Ibadan. Alongside the coursework, I spent weekly placements in the HIM department, rotating through outpatient clinics, admissions and discharge, A&E, paediatrics, the NHIS desk and the clinical coding unit. I registered patients, scheduled appointments, coded diagnoses and procedures with ICD-10/11, ICD-10-PCS and CPT, helped with billing, and put together the daily ward summaries and the mortality and morbidity statistics.",
      "Internships took me further: Lagos State University Teaching Hospital in 2011, where billing and claims processing were part of the job, and University of Ilorin Teaching Hospital in 2014, where I checked coding accuracy with the billing team. In between, I spent a year on placement at IICT Consult, a firm building health information systems. My final-year project was on electronic health information management systems.",
    ],
    takeaway:
      "A hospital runs on information. A wrong code doesn't stay in the coding unit. It turns up in the statistics, the bill and the claim.",
  },
  {
    id: "inside-health-systems",
    meta: "Phase 02 · Nov 2015 – Feb 2019",
    title: "Inside health systems: designing the software",
    roles: "Health Information Specialist and Application Support Engineer, IICT Consult Ltd",
    icon: "software",
    paragraphs: [
      "After graduating, I joined IICT full-time, inside the product team building the firm's e-health suite. My job sat between health information management and software development: I gathered requirements from clinicians, records officers and hospital administrators, mapped how information actually moves through a hospital at the operational, coordination and executive levels, and turned that into process flows, data definitions and functional specifications the developers could build from.",
      "We built the suite as separate modules on a shared patient record: an electronic clinical coding system (ICD-10/11, ICD-10-PCS and CPT), a disease surveillance module, an occupational safety and health module and an electronic health insurance system. I worked with developers and testers through each cycle, from analysis and design to build, testing and release, reviewing every iteration against how the work is really done and feeding client hospitals' feedback into the next one.",
      "For a three-site rollout I identified the data-sharing needs using HL7 and FHIR, and recommended a system-generated identifier so records could be matched across sites. I trained more than 100 healthcare professionals across four hospitals, from front-line staff to executives, supervised interns, and supported users after go-live.",
    ],
    stats: [
      { value: "4", label: "client hospitals" },
      { value: "100+", label: "healthcare staff trained" },
      { value: "4", label: "systems I helped design" },
    ],
    takeaway: "Software for healthcare works when it copies how the manual process really works. It fails when developers guess.",
  },
  {
    id: "infrastructure",
    meta: "Phase 03 · Jun 2019 – Feb 2022",
    title: "The infrastructure years: keeping systems running",
    roles: "ICT Field Technician & Support Engineer, W2 Engineering Solutions Ltd",
    icon: "network",
    paragraphs: [
      "I wanted a new challenge and wider experience, so I moved into ICT engineering. I installed and maintained routers, access points and network equipment, diagnosed faults on site, and worked with backend teams on failures that couldn't be fixed in the field. I tracked support issues against SLA targets through to resolution, monitored SQL Server databases, and kept the team's technical support guide up to date.",
    ],
    takeaway: "Systems fail in very ordinary ways. Writing down what you've learnt is what stops the same fault coming back.",
  },
  {
    id: "into-data",
    meta: "Phase 04 · Mar 2022 – Jul 2024",
    title: "Into data: the business analyst years",
    roles: "BI Analyst, Golden Business Resource Ltd · ALX Data Science programme (ExploreAI Academy)",
    icon: "chart",
    paragraphs: [
      "I moved into data as a Business Intelligence Analyst at Golden Business Resource, an ICT engineering and equipment sales company in Lagos. Much of the job was business analysis: sitting with sales, inventory and management teams to understand the decisions they had to make, defining the KPIs that would tell them how they were doing, and documenting the processes behind each report so it could be trusted and repeated.",
      "I then built what those conversations called for. I automated data preparation with SSIS pipelines, analysed sales, inventory and customer behaviour in SQL and Power BI, and took the findings back to the teams as recommendations they could act on: what to stock, when, and for which customers.",
    ],
    stats: [
      { value: "~15%", label: "better customer retention" },
      { value: "~10%", label: "higher ROI" },
      { value: "15%", label: "fewer stockouts" },
      { value: "20%", label: "less manual reporting work" },
    ],
    takeaway: "A good dashboard starts with a question someone actually needs answered, not with the data you happen to have.",
  },
];

const afterStats: Record<string, string> = {
  "into-data":
    "I then relocated to Finland and finished ALX's 13-month Data Science programme, delivered with ExploreAI Academy, covering BI, data visualisation, regression, NLP and cloud fundamentals (AWS).",
};

const record = [
  {
    label: "Experience",
    text: "Tribe Tampere (2024–) · VeriClaim (2026–) · Golden Business Resource (2022–23) · W2 Engineering Solutions (2019–22) · IICT Consult (2015–19)",
  },
  { label: "Clinical training", text: "UCH Ibadan (2010–15) · LASUTH (2011) · IICT placement (2012–13) · UITH (2014)" },
  {
    label: "Education",
    text: "HND, Health Information Management, University College Hospital, Ibadan (2010–2015) · ALX Data Science, 13-month programme with ExploreAI Academy (2024)",
  },
  {
    label: "Credentials",
    text: "RHIM, Nigeria (2015) · dbt Fundamentals · European Health Data Space course, Better (2026) · Dagster Essentials (2025) · ALX AI Career Essentials (2024) · LinkedIn Learning: Career Skills in Data Analytics (2025) · DataCamp Python · Udemy Power BI · LinkedIn Learning Data Governance",
  },
  { label: "Languages", text: "English (native) · Finnish (A2.2)" },
];

function Takeaway({ text, dark = false }: { text: string; dark?: boolean }) {
  return (
    <blockquote className={`rounded-2xl p-6 ${dark ? "bg-navy-2 ring-1 ring-white/10" : "card"}`}>
      <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${dark ? "text-sky-300" : "text-accent"}`}>
        What I took from it
      </p>
      <p className={`mt-2 text-[17px] leading-relaxed ${dark ? "text-white" : ""}`}>{text}</p>
    </blockquote>
  );
}

function Stats({ stats }: { stats: Stat[] }) {
  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="card p-5">
          <dt className="sr-only">{s.label}</dt>
          <dd className="text-3xl font-semibold tracking-[-0.02em]">{s.value}</dd>
          <dd className="mt-1 text-[13px] text-gray-600">{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function AboutPage() {
  return (
    <>
      <JsonLd data={{ ...personLd, "@type": "Person" }} />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />

      <section className="container-page py-20 sm:py-24">
        <div className="max-w-3xl fade-up">
          <p className="eyebrow">About</p>
          <h1 className="mt-4 text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-6xl">
            From health records to data platforms
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-gray-600 sm:text-xl">
            My career hasn&apos;t been a straight line, and I think that&apos;s the point. Every stage taught me something
            about how information moves, where it breaks, and what it costs when it does. Here&apos;s how the pieces fit
            together.
          </p>
        </div>
      </section>

      <div className="container-page grid gap-12 pb-24 lg:grid-cols-[200px_1fr]">
        <nav aria-label="Phases" className="hidden lg:block">
          <ol className="sticky top-28 flex flex-col gap-4 border-l-2 border-gray-200 pl-4">
            {phases.map((ph) => (
              <li key={ph.id}>
                <a href={`#${ph.id}`} className="text-sm text-gray-700 hover:text-accent">
                  <span className="text-gray-500">{ph.number}</span> {ph.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex min-w-0 flex-col gap-20">
          {sections.map((s) => (
            <article key={s.id} id={s.id} className="flex scroll-mt-24 flex-col gap-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Icon name={s.icon} size={22} />
                </span>
                <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-gray-500">{s.meta}</p>
              </div>
              <h2 className="text-3xl font-semibold leading-tight tracking-[-0.02em]">{s.title}</h2>
              <p className="text-sm text-gray-500">{s.roles}</p>
              <div className="flex max-w-3xl flex-col gap-5 text-lg leading-relaxed text-gray-800">
                {s.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
              {s.stats ? <Stats stats={s.stats} /> : null}
              {afterStats[s.id] ? (
                <p className="max-w-3xl text-lg leading-relaxed text-gray-800">{afterStats[s.id]}</p>
              ) : null}
              {s.takeaway ? <Takeaway text={s.takeaway} /> : null}
            </article>
          ))}

          <article id="today" className="flex scroll-mt-24 flex-col gap-5 rounded-[1.75rem] bg-navy p-8 text-white sm:p-10">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-sky-300">Phase 05 · Today</p>
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.02em]">Putting it all to work</h2>
            <p className="text-sm text-slate-400">
              Data and Analytics Engineer, Tribe Tampere (Jul 2024 – present) · Founder, VeriClaim (Sep 2026 – present)
            </p>
            <div className="flex max-w-3xl flex-col gap-5 text-lg leading-relaxed text-slate-300">
              <p>
                Everything before this point comes together here: the coding and records work, the systems design, the
                infrastructure, the business analysis and the data.
              </p>
              <p>
                At Tribe Tampere, a community for founders and early-stage startups, I build the data layer: Azure Data
                Factory and Dagster pipelines into a warehouse, Power BI dashboards published through the Power BI
                service, and GDPR-compliant handling of member data. The reporting helped the community grow by about 20%
                in members and event attendance.
              </p>
              <p>
                Tribe also changed what I wanted to do. Working alongside founders, I ran market research and surveys
                during product pilots, gathered requirements, and watched ideas get tested against real users. It taught
                me how to validate a problem before building for it, and it made me want to build something of my own.
              </p>
            </div>
            <figure className="flex flex-col gap-3">
              <Image
                src="/images/tribe-fellowship-dashboard.png"
                alt="Tribe Tampere fellowship report in Power BI: signups, onboarding rate and monthly trend, with personal details blurred"
                width={1449}
                height={839}
                sizes="(min-width: 1152px) 820px, 100vw"
                className="w-full rounded-2xl ring-1 ring-white/10"
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <Image
                  src="/images/tribe-community-dashboard.png"
                  alt="Tribe Tampere community track report in Power BI, with personal details blurred"
                  width={989}
                  height={796}
                  sizes="(min-width: 1152px) 400px, 100vw"
                  className="w-full rounded-2xl ring-1 ring-white/10"
                />
                <Image
                  src="/images/tribe-event-feedback-dashboard.png"
                  alt="Tribe Tampere event feedback report in Power BI, with personal details blurred"
                  width={861}
                  height={838}
                  sizes="(min-width: 1152px) 400px, 100vw"
                  className="w-full rounded-2xl ring-1 ring-white/10"
                />
              </div>
              <figcaption className="text-sm text-slate-400">
                Power BI reports I built for Tribe Tampere. Names, photos and other identifying details are blurred.
              </figcaption>
            </figure>
            <div className="flex max-w-3xl flex-col gap-5 text-lg leading-relaxed text-slate-300">
              <p>
                In September 2026 I started <Link href="/work/vericlaim" className="text-white underline underline-offset-4">VeriClaim</Link>,
                applying that same discipline to a problem I know from the inside. It brings everything above into one
                product: coding rules, payer requirements, data quality and software. It checks hospital claims before
                they&apos;re submitted and explains every problem it finds. It&apos;s a working product preparing for its
                first hospital pilot.
              </p>
              <p className="text-white">
                I&apos;m now looking for work where both halves count: consulting on claims, denials and healthcare data;
                senior roles in healthcare data and revenue cycle; and collaborations with teams building in this space.
              </p>
            </div>
            <div className="mt-2 flex flex-wrap gap-3">
              <Link href="/work-with-me" className="btn-primary">
                Work with me
              </Link>
              {site.cvPath ? (
                <a href={site.cvPath} className="inline-flex items-center rounded-full bg-white px-6 py-3 text-[15px] font-medium text-navy hover:bg-gray-100">
                  Download CV
                </a>
              ) : (
                <a href={site.linkedin} className="inline-flex items-center rounded-full bg-white px-6 py-3 text-[15px] font-medium text-navy hover:bg-gray-100">
                  Full history on LinkedIn ↗
                </a>
              )}
            </div>
          </article>

          <section aria-labelledby="record-heading" className="flex flex-col gap-5">
            <h2 id="record-heading" className="text-2xl font-semibold tracking-[-0.02em]">
              Experience &amp; education
            </h2>
            <dl className="card divide-y divide-gray-100 overflow-hidden">
              {record.map((r) => (
                <div key={r.label} className="grid gap-2 px-6 py-5 sm:grid-cols-[160px_1fr] sm:gap-6">
                  <dt className="text-[13px] font-semibold text-gray-500">{r.label}</dt>
                  <dd className="text-[15px] leading-relaxed">{r.text}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </>
  );
}
