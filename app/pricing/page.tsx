import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Choose the plan that works best for you.",
  alternates: {
    canonical: "/pricing",
  },
};

export default function PricingPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Pricing</h1>
        <p className="mt-4 text-lg text-slate-600">
          Choose the plan that works best for you.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-semibold text-slate-900">Free</h2>
          <p className="mt-2 text-slate-600">For personal use.</p>
          <p className="mt-4 text-3xl font-bold text-slate-900">$0</p>
          <ul className="mt-6 space-y-2 text-sm text-slate-600">
            <li>Feature one</li>
            <li>Feature two</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-900 bg-slate-50 p-6">
          <h2 className="text-xl font-semibold text-slate-900">Pro</h2>
          <p className="mt-2 text-slate-600">For professionals.</p>
          <p className="mt-4 text-3xl font-bold text-slate-900">$9</p>
          <ul className="mt-6 space-y-2 text-sm text-slate-600">
            <li>Everything in Free</li>
            <li>Feature three</li>
            <li>Feature four</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-semibold text-slate-900">Enterprise</h2>
          <p className="mt-2 text-slate-600">For teams.</p>
          <p className="mt-4 text-3xl font-bold text-slate-900">$29</p>
          <ul className="mt-6 space-y-2 text-sm text-slate-600">
            <li>Everything in Pro</li>
            <li>Feature five</li>
            <li>Feature six</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
