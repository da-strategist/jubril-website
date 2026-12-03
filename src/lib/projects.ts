// Projects shown on /work and the homepage. Healthcare work comes first.
// Every claim here is from the project repos or from J's own answers; nothing is invented.

export type ProjectStatus = "Live product" | "Ongoing" | "Prototype" | "Completed" | "In progress";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  category: "Healthcare & revenue cycle" | "Analytics & BI";
  tags: string[];
  status: ProjectStatus;
  featured?: boolean;
  problem: string;
  approach: string[];
  stack: string[];
  image?: { src: string; alt: string; width: number; height: number; note?: string };
  links: { label: string; href: string }[];
};

const gh = (repo: string) => `https://github.com/da-strategist/${repo}`;

export const projects: Project[] = [
  {
    slug: "vericlaim",
    title: "VeriClaim",
    summary:
      "Checks hospital claims before they're submitted: coding edits, prior authorisation and payer rules. Every problem comes with a fix staff can apply or undo.",
    category: "Healthcare & revenue cycle",
    tags: ["Healthcare", "Revenue cycle"],
    status: "Live product",
    featured: true,
    problem:
      "Preventable denials cost hospitals weeks of cash and hours of rework. Most come from a missing diagnosis, two codes that can't be billed together, or an authorisation number that never reached the claim. All of these can be caught before the claim leaves the building.",
    approach: [
      "A rules engine that validates each claim against coding edits, prior-authorisation requirements and payer-specific rules, and explains every finding in plain language.",
      "Suggested fixes that staff can apply or undo, with any rule error or warning blocking submission until it's resolved.",
      "Hand-off to billing or a clearinghouse as a standard 837 claim file, per organisation and per claim.",
      "Built for protected health information from the start: role-based access, a hash-chained audit log and encryption at rest.",
      "Moving to AWS for its first hospital pilot: a single EC2 server, AWS KMS for the encryption key, encrypted EBS storage with AWS Backup, S3 for release bundles, SSM Parameter Store for configuration and SES for email.",
    ],
    stack: ["Python", "FastAPI", "React", "Claude API", "AWS EC2", "AWS KMS", "Amazon EBS", "AWS Backup", "Amazon S3", "SSM Parameter Store", "Amazon SES"],
    links: [{ label: "Live demo", href: "https://vericlaim-rcm.vercel.app" }],
  },
  {
    slug: "claims-denial-intelligence",
    title: "Claims Denial Intelligence",
    summary:
      "A dbt project on BigQuery that models 120,000 synthetic claims across 25 tables, tracing denials, payment variance and revenue leakage back to their causes.",
    category: "Healthcare & revenue cycle",
    tags: ["Healthcare", "Analytics engineering"],
    status: "Ongoing",
    featured: true,
    problem:
      "Denial dashboards count denials but rarely explain them. The logic that turns claims, remittances and payer data into a trustworthy number usually lives in one analyst's head.",
    approach: [
      "Models claims, denials, remittance, workflow events and payer data into analytics-ready marts.",
      "Encodes revenue-cycle logic in the transformation layer: what a valid claim looks like, where a denial could have been prevented, and when a payment is an underpayment rather than a contractual adjustment.",
      "Outputs denial root causes, payer scorecards, AR ageing, clean-claim rates and revenue leakage for an executive dashboard in Tableau.",
    ],
    stack: ["dbt", "BigQuery", "SQL", "Python", "Tableau"],
    image: {
      src: "/images/claims-denial-dashboard.png",
      alt: "Claims denial executive summary dashboard in Tableau, built on synthetic data",
      width: 1434,
      height: 926,
      note: "Work in progress · synthetic data",
    },
    links: [],
  },
  {
    slug: "patient-plan-rag",
    title: "Patient Plan RAG",
    summary:
      "Answers coverage and prior-authorisation questions from insurance policy documents, quoting the passage behind every answer.",
    category: "Healthcare & revenue cycle",
    tags: ["Healthcare", "Applied AI"],
    status: "Prototype",
    featured: true,
    problem:
      "Coverage rules are buried in long policy PDFs. Patients and provider staff need a straight answer, and they need to be able to check where it came from.",
    approach: [
      "Policy PDFs are split along their own section headings and searched with keyword retrieval tuned for insurance language.",
      "Every answer quotes the policy word for word, with the page and section it came from, and says plainly that it isn't a coverage decision.",
      "Separate spaces for individuals and providers: patients choose which policies to share with a provider, and can stop sharing at any time.",
      "An evaluation set of policy questions with known answers acts as a regression gate before changes ship.",
    ],
    stack: ["Python", "FastAPI", "React", "Retrieval-augmented generation", "Claude API"],
    image: {
      src: "/images/patient-plan-rag-ask.png",
      alt: "Patient Plan RAG answering whether imaging is covered, quoting the policy with page and section",
      width: 2576,
      height: 1471,
      note: "Synthetic policy data",
    },
    links: [],
  },
  {
    slug: "pharmacy-sales-profitability",
    title: "Pharmacy Sales & Profitability",
    summary:
      "Sales and margin analysis for a European pharmacy distributor, from a tested dbt model to a Power BI report that drills from country to region to pharmacy.",
    category: "Healthcare & revenue cycle",
    tags: ["Pharma retail", "Analytics engineering", "BI"],
    status: "Completed",
    problem:
      "A distributor operating across several European countries needed to see how revenue and margin vary by country, region, pharmacy, product category and brand, and whether promotions actually pay.",
    approach: [
      "Modelled daily sales by pharmacy and product in dbt, with time, geography and product-hierarchy dimensions, tests and snapshots.",
      "Built a Power BI report answering the business questions: seasonality, top-contributing regions, urban vs suburban vs rural pharmacies, high-volume low-margin products and promoted vs non-promoted sales.",
    ],
    stack: ["dbt", "SQL", "Power BI"],
    links: [
      { label: "dbt project", href: gh("Pharmacy-Sales-Profitability-Analytics") },
      { label: "Power BI report", href: gh("Jan_challenge") },
    ],
  },
  {
    slug: "customer-transaction-analytics",
    title: "Customer Transaction Analytics",
    summary:
      "A full analytics cycle on banking transactions: ingestion with Python, modelling in Postgres, cloud storage on Azure and reporting in Power BI.",
    category: "Analytics & BI",
    tags: ["Data engineering", "BI"],
    status: "Completed",
    problem:
      "Transaction data is only useful once it's clean, modelled and somewhere people can reach it.",
    approach: [
      "Ingested and transformed raw transactions with Python and loaded them into PostgreSQL.",
      "Analysed customer behaviour in SQL, pushed outputs to Azure Blob Storage, and built the Power BI report on top.",
    ],
    stack: ["Python", "PostgreSQL", "SQL", "Azure Blob Storage", "Power BI"],
    links: [{ label: "GitHub", href: gh("End-toEnd-Analytics-projects-Customer-Transaction-Analytics-") }],
  },
  {
    slug: "cfpb-complaints",
    title: "Rising customer complaints (CFPB)",
    summary:
      "Why consumer complaints to the US Consumer Financial Protection Bureau were rising, using descriptive and correlation analysis. Onyx Data Challenge, October 2025.",
    category: "Analytics & BI",
    tags: ["Analytics", "BI"],
    status: "Completed",
    problem: "Complaint volumes were rising, and the question was where, about what, and why.",
    approach: [
      "Profiled and cleaned the complaint data in Python, then ran descriptive and correlation analysis.",
      "Presented the findings in a Power BI report for a non-technical audience.",
    ],
    stack: ["Python", "Power BI"],
    links: [{ label: "GitHub", href: gh("Onyx_Data-challenge") }],
  },
  {
    slug: "industrial-maintenance",
    title: "Industrial maintenance analytics",
    summary:
      "A data warehouse that brings sensor, maintenance and ERP data together so maintenance teams can act before equipment fails.",
    category: "Analytics & BI",
    tags: ["Analytics engineering"],
    status: "In progress",
    problem:
      "Many industrial operators still repair equipment after it breaks, because sensor, maintenance and ERP data sit in separate systems.",
    approach: ["Unifying operational and maintenance data into one warehouse to monitor asset health and plan spare parts."],
    stack: ["Python"],
    links: [{ label: "GitHub", href: gh("indsutrial-maintenance-project") }],
  },
  {
    slug: "humanitarian",
    title: "Humanitarian data projects",
    summary: "End-to-end analytics projects on humanitarian crises around the world.",
    category: "Analytics & BI",
    tags: ["Analytics"],
    status: "In progress",
    problem: "Humanitarian data is scattered and inconsistent, which makes it hard to see where need is greatest.",
    approach: ["Building end-to-end pipelines and analysis from raw humanitarian datasets."],
    stack: ["Python"],
    links: [{ label: "GitHub", href: gh("Humanitarian-Projects") }],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
