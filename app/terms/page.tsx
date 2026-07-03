import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Read our terms of service before using our website.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold text-slate-900">Terms of Service</h1>
      <p className="mt-4 text-slate-600">Last updated: {new Date().toLocaleDateString()}</p>

      <div className="mt-8 space-y-6 text-slate-700">
        <section>
          <h2 className="text-xl font-semibold text-slate-900">1. Acceptance of Terms</h2>
          <p className="mt-2">
            By accessing or using our services, you agree to be bound by these Terms of Service.
            If you do not agree, please do not use our services.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">2. Use of Services</h2>
          <p className="mt-2">
            You may use our services only for lawful purposes and in accordance with these terms.
            You agree not to use our services in any way that could damage or impair them.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">3. Payments and Refunds</h2>
          <p className="mt-2">
            Payments are processed through our third-party payment provider. Refunds are handled
            in accordance with our refund policy and applicable laws.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">4. Limitation of Liability</h2>
          <p className="mt-2">
            To the maximum extent permitted by law, we shall not be liable for any indirect,
            incidental, or consequential damages arising from your use of our services.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">5. Contact Us</h2>
          <p className="mt-2">
            If you have any questions about these Terms, please contact us at{" "}
            <a href="mailto:REPLACE_CONTACT_EMAIL" className="text-slate-900 underline">
              REPLACE_CONTACT_EMAIL
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
