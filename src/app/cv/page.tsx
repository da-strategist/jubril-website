import type { Metadata } from "next";
import { site } from "@/lib/site";

// Web CV. Printed to public/cv/jubril-olalekan-cv.pdf with `npm run cv:pdf`.
// Only facts already on the site; no phone number, references on request.

export const metadata: Metadata = {
  title: "CV",
  description: "CV of Jubril Olalekan: health information management, clinical coding, healthcare data and analytics engineering.",
  alternates: { canonical: "/cv" },
};

type Role = { title: string; org: string; dates: string; bullets: string[] };

const experience: Role[] = [
  {
    title: "Founder",
    org: "VeriClaim · Tampere, Finland",
    dates: "Sep 2026 – present",
    bullets: [
      "Built, solo, a pre-submission claim validation product: coding edits, prior-authorisation and payer rules, with plain-language findings and fixes staff can apply or undo.",
      "Designed for protected health information: role-based access, hash-chained audit log, encryption at rest; preparing an AWS deployment (EC2, KMS, EBS, AWS Backup, S3, SSM, SES) for a first hospital pilot.",
      "Python, FastAPI, React, Claude API. Live demo: vericlaim-rcm.vercel.app.",
    ],
  },
  {
    title: "Data and Analytics Engineer",
    org: "Tribe Tampere · Finland",
    dates: "Jul 2024 – present",
    bullets: [
      "Build the data layer for a founder and startup community: Azure Data Factory and Dagster pipelines into a warehouse, Power BI dashboards published through the Power BI service, GDPR-compliant handling of member data.",
      "Reporting helped the community grow by about 20% in members and event attendance.",
      "Gathered requirements, documented workflows and wrote specifications; ran market research and surveys with founders during product pilots; worked in sprints with a Monday.com backlog.",
    ],
  },
  {
    title: "Business Intelligence Analyst",
    org: "Golden Business Resource Ltd · Lagos, Nigeria",
    dates: "Mar 2022 – Nov 2023",
    bullets: [
      "Worked with sales, inventory and management teams to define KPIs and document the processes behind each report.",
      "Automated data preparation with SSIS; analysed sales, inventory and customer behaviour in SQL and Power BI and turned findings into recommendations.",
      "About 15% better customer retention, around 10% higher ROI, 15% fewer stockouts and 20% less manual reporting work.",
    ],
  },
  {
    title: "ICT Field Technician & Support Engineer",
    org: "W2 Engineering Solutions Ltd · Nigeria",
    dates: "Jun 2019 – Feb 2022",
    bullets: [
      "Installed and maintained routers, access points and network equipment; diagnosed faults on site and escalated with backend teams.",
      "Tracked issues against SLA targets, monitored SQL Server databases and maintained the team's technical support guide.",
    ],
  },
  {
    title: "Health Information Specialist and Application Support Engineer",
    org: "IICT Consult Ltd · Nigeria",
    dates: "Nov 2015 – Feb 2019",
    bullets: [
      "Gathered requirements from clinicians, records officers and administrators and turned them into process flows, data definitions and functional specifications.",
      "Helped design an electronic clinical coding system (ICD-10/11, ICD-10-PCS, CPT), a disease surveillance module, an occupational safety and health module and an electronic health insurance system, working with developers and testers through each release.",
      "Identified data-sharing needs for a three-site rollout using HL7 and FHIR; recommended a system-generated identifier to match records across sites.",
      "Trained 100+ healthcare professionals across four hospitals and supported users after go-live.",
    ],
  },
];

const projects = [
  {
    name: "Claims Denial Intelligence",
    text: "dbt and BigQuery models over 120,000 synthetic claims in 25 tables, tracing denials, payment variance and revenue leakage to their causes; Tableau executive dashboard.",
  },
  {
    name: "Patient Plan RAG",
    text: "Answers coverage and prior-authorisation questions from insurance policy PDFs, quoting the passage, page and section behind every answer; evaluation set as a regression gate.",
  },
];

const training = [
  "University College Hospital, Ibadan: weekly HIM placement, 2010–2015 (coding, registration, billing, ward and mortality statistics)",
  "Lagos State University Teaching Hospital: HIM intern, Jul–Sep 2011 (billing and claims processing)",
  "IICT Consult: placement, Sep 2012 – Aug 2013",
  "University of Ilorin Teaching Hospital: HIM intern, Jul–Sep 2014 (coding accuracy with the billing team)",
];

const credentials = [
  "Registered Health Information Manager (RHIM), Nigeria, 2015",
  "dbt Fundamentals (dbt Learn)",
  "European Health Data Space course, Better, 2026",
  "Dagster Essentials, 2025",
  "LinkedIn Learning: Career Skills in Data Analytics, 2025",
  "ALX AI Career Essentials, 2024",
  "DataCamp: Data Analytics with Python · Udemy: Power BI · LinkedIn Learning: Data Governance",
];

const skills = [
  ["Healthcare", "Clinical coding (ICD-10/11, ICD-10-PCS, CPT), claims and denials, prior authorisation, billing, EHRs, HL7 and FHIR, disease surveillance"],
  ["Data", "SQL, Python, dbt, BigQuery, PostgreSQL, Dagster, Azure Data Factory, SSIS, Power BI, Tableau, data modelling and testing"],
  ["Product & AI", "FastAPI, React, retrieval-augmented generation, Claude API, AWS"],
  ["Ways of working", "Requirements gathering, process mapping, specifications, stakeholder workshops, user training, agile delivery"],
  ["Languages", "English (native), Finnish (A2.2)"],
];

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="border-b border-gray-200 pb-1.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-accent">{children}</h2>
  );
}

export default function CvPage() {
  return (
    <div className="bg-canvas py-12 print:bg-white print:py-0">
      <div className="mx-auto mb-6 flex max-w-[52rem] justify-end gap-3 px-6 print:hidden">
        <a href="/cv/jubril-olalekan-cv.pdf" className="btn-primary" download>
          Download PDF
        </a>
      </div>
      <article className="cv-sheet mx-auto max-w-[52rem] bg-white px-10 py-12 text-[13.5px] leading-relaxed text-gray-800 shadow-[0_0_0_1px_rgb(227_227_232/0.7)] sm:rounded-3xl print:max-w-none print:rounded-none print:px-0 print:py-0 print:shadow-none">
        <header>
          <h1 className="text-3xl font-semibold tracking-[-0.02em] text-gray-900">{site.name}</h1>
          <p className="mt-1 text-[15px] text-gray-700">
            Health information management professional · Healthcare data and analytics engineer
          </p>
          <p className="mt-2 text-[13px] text-gray-600">
            {site.location} · {site.email} · linkedin.com/in/jubril-olalekan · github.com/da-strategist ·{" "}
            {site.url.replace(/^https?:\/\//, "")}
          </p>
        </header>

        <section className="mt-6">
          <H2>Profile</H2>
          <p className="mt-2">
            Registered Health Information Manager who has coded, billed and designed hospital software, then moved into
            business analysis and data engineering. I build tested, documented data models and products that make
            healthcare revenue data trustworthy, from the coding rule to the pipeline, and I work comfortably between
            clinical, finance and engineering teams.
          </p>
        </section>

        <section className="mt-6">
          <H2>Experience</H2>
          <div className="mt-2 flex flex-col gap-4">
            {experience.map((r) => (
              <div key={r.title + r.org} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <p className="font-semibold text-gray-900">
                    {r.title} <span className="font-normal text-gray-600">· {r.org}</span>
                  </p>
                  <p className="text-[12.5px] text-gray-500">{r.dates}</p>
                </div>
                <ul className="mt-1 list-disc pl-5">
                  {r.bullets.map((b) => (
                    <li key={b.slice(0, 30)}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 break-inside-avoid">
          <H2>Selected projects</H2>
          <ul className="mt-2 flex flex-col gap-1.5">
            {projects.map((p) => (
              <li key={p.name}>
                <span className="font-semibold text-gray-900">{p.name}.</span> {p.text}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 break-inside-avoid">
          <H2>Education</H2>
          <ul className="mt-2 flex flex-col gap-1">
            <li>
              <span className="font-semibold text-gray-900">HND, Health Information Management</span> · University College
              Hospital, Ibadan · 2010–2015
            </li>
            <li>
              <span className="font-semibold text-gray-900">ALX Data Science programme</span> (13 months, with ExploreAI
              Academy) · completed Aug 2024
            </li>
          </ul>
        </section>

        <section className="mt-6 break-inside-avoid">
          <H2>Clinical training</H2>
          <ul className="mt-2 list-disc pl-5">
            {training.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        <section className="mt-6 break-inside-avoid">
          <H2>Credentials</H2>
          <ul className="mt-2 list-disc pl-5">
            {credentials.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>

        <section className="mt-6 break-inside-avoid">
          <H2>Skills</H2>
          <dl className="mt-2 flex flex-col gap-1">
            {skills.map(([k, v]) => (
              <div key={k} className="grid gap-x-4 sm:grid-cols-[130px_1fr] print:grid-cols-[130px_1fr]">
                <dt className="font-semibold text-gray-900">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <p className="mt-6 text-[12.5px] text-gray-500">References available on request.</p>
      </article>
    </div>
  );
}
