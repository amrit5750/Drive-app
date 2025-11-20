/* eslint-disable @next/next/no-html-link-for-pages */
import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service • Drive App",
  description:
    "The rules for using Drive App: what’s allowed, what isn’t, and how we operate.",
};

const UPDATED = new Date("2025-01-01");
const updatedPretty = UPDATED.toLocaleDateString(undefined, {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-gray-200">
      <Header />

      <main className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
        <article className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 sm:p-8 shadow-[0_8px_24px_rgba(0,0,0,.25)]">
          <header className="mb-6">
            <h1 className="text-3xl font-semibold tracking-tight text-white">
              Terms of Service
            </h1>
            <p className="mt-1 text-sm text-gray-400">
              Last updated {updatedPretty}
            </p>
            <div className="mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-orange-500 to-transparent" />
          </header>

          {/* Intro */}
          <section className="space-y-4 text-[15px] leading-7 text-gray-300">
            <p>
              Drive App is a tool that lets you upload and share your own images
              and files. It is not intended to be your primary backup or
              archival service.
            </p>
            <p>
              By using Drive App, you agree to these terms and to our policies.
              If you do not agree, please do not use the service.
            </p>
          </section>

          {/* Prohibited */}
          <section className="mt-8">
            <h2 className="text-xl font-semibold text-white">
              Prohibited content
            </h2>
            <ul className="mt-3 ml-5 list-disc space-y-2 text-gray-300 marker:text-orange-500">
              <li>
                Sensitive or personal data posted without consent (e.g. IDs,
                medical info, doxxing).
              </li>
              <li>
                Material that promotes or depicts illegal or dangerous acts.
              </li>
              <li>
                Any sexualised content involving minors or otherwise abusive
                material.
              </li>
              <li>
                Content you don’t have the right to share, including
                infringements of copyright or other IP.
              </li>
            </ul>
            <p className="mt-3 text-gray-300">
              We may remove content and suspend accounts that violate these
              rules.
            </p>
          </section>

          {/* IP */}
          <section className="mt-8 space-y-4 text-gray-300">
            <h2 className="text-xl font-semibold text-white">
              Your rights &amp; responsibilities
            </h2>
            <p>
              When you upload or comment, you confirm that (1) doing so does not
              violate anyone else’s rights, and (2) you created the content or
              have the necessary permissions to share it. You’re responsible for
              understanding your visibility settings: unless you choose
              restrictions, your uploads may be visible to the public.
            </p>
          </section>

          {/* Use of UGC */}
          <section className="mt-8 space-y-4 text-gray-300">
            <h2 className="text-xl font-semibold text-white">
              Use of Drive App content (UGC)
            </h2>
            <p>
              User-generated content (UGC) belongs to its creators. If you
              download or embed UGC from Drive App, you agree:
            </p>
            <ul className="ml-5 list-disc space-y-2 marker:text-orange-500">
              <li>Use it for personal, non-commercial purposes; or</li>
              <li>
                Use it under fair-use/fair-dealing (e.g., news, commentary) with
                attribution such as “Source: Drive App”.
              </li>
            </ul>
            <p>
              You may not use UGC for non-journalistic commercial purposes
              without permission. Your use is at your own risk. We do not
              warrant non-infringement, and you agree to indemnify Drive App for
              claims arising from your use of others’ content.
            </p>
          </section>

          {/* Service & liability */}
          <section className="mt-8 space-y-4 text-gray-300">
            <h2 className="text-xl font-semibold text-white">
              Service availability &amp; disclaimers
            </h2>
            <p>
              Drive App is provided **as-is** and **as available**. We do not
              guarantee uptime, storage integrity, or restoration of deleted
              data. Backups (if any) are at our discretion.
            </p>
            <p className="text-gray-300">
              To the maximum extent permitted by law, Drive App disclaims all
              warranties (including merchantability and fitness for a particular
              purpose) and will not be liable for any indirect, incidental,
              special, consequential, or punitive damages arising from your use
              of the service. Any claim must be brought within one (1) year of
              the event giving rise to it.
            </p>
          </section>

          {/* Termination */}
          <section className="mt-8 space-y-4 text-gray-300">
            <h2 className="text-xl font-semibold text-white">Termination</h2>
            <p>
              We may suspend or terminate access to the service, remove content,
              and take other appropriate actions if these terms are violated or
              where required by law.
            </p>
          </section>

          {/* Changes */}
          <section className="mt-8 space-y-4 text-gray-300">
            <h2 className="text-xl font-semibold text-white">Changes</h2>
            <p>
              We may update these terms from time to time. Continued use of
              Drive App after changes become effective constitutes acceptance of
              the updated terms.
            </p>
          </section>

          {/* Contact */}
          <section className="mt-8 space-y-2 text-gray-300">
            <h2 className="text-xl font-semibold text-white">Contact</h2>
            <p>
              Questions about these terms? Email{" "}
              <a
                href="mailto:support@yourdomain.com"
                className="text-orange-400 hover:underline"
              >
                support@yourdomain.com
              </a>
              .
            </p>
          </section>

          <p className="mt-10 text-xs text-gray-500">
            This page is for general information only and does not constitute
            legal advice.
          </p>
        </article>
      </main>

      <Footer />
    </div>
  );
}
