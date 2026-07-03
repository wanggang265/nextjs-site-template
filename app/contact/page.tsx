import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with us for support, feedback, or business inquiries.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-3xl font-bold text-slate-900">Contact Us</h1>
      <p className="mt-4 text-slate-600">
        Have a question or feedback? Reach out to us and we&apos;ll get back to you as soon as
        possible.
      </p>

      <div className="mt-10 space-y-4">
        <div className="rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-900">Email</h2>
          <a
            href="mailto:REPLACE_CONTACT_EMAIL"
            className="mt-2 inline-block text-slate-600 hover:text-slate-900"
          >
            REPLACE_CONTACT_EMAIL
          </a>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-900">Response Time</h2>
          <p className="mt-2 text-slate-600">
            We typically respond within 1-2 business days.
          </p>
        </div>
      </div>
    </section>
  );
}
