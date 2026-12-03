// One place for the facts the whole site repeats.

function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const site = {
  url: siteUrl(),
  name: "Jubril Olalekan",
  shortName: "JO",
  title: "Jubril Olalekan · Healthcare Data & Revenue Cycle",
  description:
    "Health information management professional and data and analytics engineer. I build claim validation tools and healthcare data platforms. Based in Tampere, Finland.",
  jobTitle: "Data and Analytics Engineer · Health Information Management Professional",
  location: "Tampere, Finland",
  email: "jubril.d.olalekan@gmail.com",
  linkedin: "https://www.linkedin.com/in/jubril-olalekan",
  github: "https://github.com/da-strategist",
  portrait: "/images/jubril-olalekan.jpg",
  // Set to a path under /public (e.g. "/cv/jubril-olalekan-cv.pdf") once the CV is approved for the web.
  cvPath: "/cv/jubril-olalekan-cv.pdf" as string | null,
} as const;

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
] as const;

export function mailto(subject: string): string {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}

export function absoluteUrl(path: string): string {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
