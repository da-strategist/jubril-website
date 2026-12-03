import Link from "next/link";
import { site } from "@/lib/site";

// Evaluated once when the module loads (at build time), not per request.
const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="print:hidden border-t border-gray-200 bg-white">
      <div className="container-page flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-500">
          © {YEAR} {site.name} · {site.location}
        </p>
        <nav aria-label="Elsewhere" className="flex flex-wrap gap-6 text-sm">
          <a href={site.linkedin} className="text-gray-700 hover:text-gray-900" rel="me">
            LinkedIn
          </a>
          <a href={site.github} className="text-gray-700 hover:text-gray-900" rel="me">
            GitHub
          </a>
          <a href={`mailto:${site.email}`} className="text-gray-700 hover:text-gray-900">
            Email
          </a>
          <Link href="/rss.xml" className="text-gray-700 hover:text-gray-900">
            RSS
          </Link>
        </nav>
      </div>
    </footer>
  );
}
