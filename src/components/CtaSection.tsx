import Link from "next/link";
import { mailto } from "@/lib/site";

export function CtaSection() {
  return (
    <section aria-labelledby="cta-heading" className="container-page pb-24 sm:pb-28">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-navy px-8 py-14 text-white sm:px-14 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(10,108,224,0.45),transparent_65%)]"
        />
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">Work with me</p>
        <h2 id="cta-heading" className="mt-3 max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.02em] sm:text-4xl">
          Have a claims or healthcare-data problem? Let&apos;s talk.
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">
          I&apos;m open to consulting projects, senior healthcare-data roles, and collaborations with teams building in this space.
        </p>
        <div className="relative mt-8 flex flex-wrap gap-3">
          <a href={mailto("Consulting enquiry")} className="btn-primary">
            Discuss a project
          </a>
          <a href={mailto("Role enquiry")} className="inline-flex items-center rounded-full bg-white px-6 py-3 text-[15px] font-medium text-navy hover:bg-gray-100">
            Discuss a role
          </a>
          <Link href="/work-with-me" className="inline-flex items-center rounded-full px-6 py-3 text-[15px] font-medium text-white ring-1 ring-white/30 hover:bg-white/10">
            Other enquiries
          </Link>
        </div>
      </div>
    </section>
  );
}
