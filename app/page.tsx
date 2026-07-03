import Link from "next/link";

export default function HomePage() {
  return (
    <section className="mx-auto flex max-w-4xl flex-col items-center px-4 py-24 text-center">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
        REPLACE_HERO_HEADLINE
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-600">
        REPLACE_HERO_SUBHEADLINE
      </p>
      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <Link
          href="/"
          className="rounded-md bg-slate-900 px-6 py-3 text-base font-medium text-white hover:bg-slate-800"
        >
          Get Started
        </Link>
        <Link
          href="/pricing"
          className="rounded-md border border-slate-300 bg-white px-6 py-3 text-base font-medium text-slate-900 hover:bg-slate-50"
        >
          View Pricing
        </Link>
      </div>
    </section>
  );
}
