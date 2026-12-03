import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page py-28 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.025em]">This page doesn&apos;t exist</h1>
      <p className="mt-4 text-lg text-gray-600">It may have moved, or the link may be wrong.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn-primary">
          Go home
        </Link>
        <Link href="/insights" className="btn-secondary">
          Read the insights
        </Link>
      </div>
    </section>
  );
}
