import { absoluteUrl, site } from "@/lib/site";

// Structured data for search engines (schema.org JSON-LD).

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": absoluteUrl("/#person"),
  name: site.name,
  url: site.url,
  image: absoluteUrl(site.portrait),
  jobTitle: site.jobTitle,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Tampere", addressCountry: "FI" },
  sameAs: [site.linkedin, site.github],
  knowsAbout: [
    "Health information management",
    "Clinical coding",
    "ICD-10",
    "ICD-11",
    "ICD-10-PCS",
    "CPT",
    "Revenue cycle management",
    "Claims denial management",
    "Disease surveillance",
    "Analytics engineering",
    "dbt",
    "Power BI",
    "HL7 FHIR",
  ],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: "Registered Health Information Manager (RHIM), Nigeria",
    credentialCategory: "Professional registration",
  },
};

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
