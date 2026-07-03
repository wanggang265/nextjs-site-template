import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read our privacy policy to learn how we handle your data.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
      <p className="mt-4 text-slate-600">Last updated: {new Date().toLocaleDateString()}</p>

      <div className="mt-8 space-y-6 text-slate-700">
        <section>
          <h2 className="text-xl font-semibold text-slate-900">1. Information We Collect</h2>
          <p className="mt-2">
            We collect information that you provide directly to us, such as your email address,
            and information about your use of our services.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">2. How We Use Information</h2>
          <p className="mt-2">
            We use the information we collect to provide, maintain, and improve our services,
            to communicate with you, and to comply with legal obligations.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">3. Data Sharing</h2>
          <p className="mt-2">
            We do not sell your personal information. We may share information with service
            providers who assist us in operating our business.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">4. Your Rights</h2>
          <p className="mt-2">
            You have the right to access, correct, or delete your personal information.
            Contact us at the email address below to make a request.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">5. Contact Us</h2>
          <p className="mt-2">
            If you have any questions about this Privacy Policy, please contact us at{" "}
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
