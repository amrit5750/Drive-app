// src/app/privacy/page.tsx
import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy • Drive App",
  description:
    "How Drive App collects, uses, and protects your information. Our commitment to privacy.",
};

const UPDATED = new Date("2025-01-01");
const updatedPretty = UPDATED.toLocaleDateString(undefined, {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export default function PrivacyPage() {
  // Local helpers to keep styles readable and page-scoped
  const card =
    "rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 sm:p-8 " +
    "shadow-[0_8px_24px_rgba(0,0,0,.25)]";
  const h2 =
    "text-xl font-semibold text-white tracking-tight flex items-center gap-3";
  const body = "text-[15px] leading-7 text-gray-300";
  const link =
    "text-orange-400 hover:text-orange-300 transition-colors underline-offset-4 hover:underline";
  const divider = "my-8 h-px w-full bg-neutral-800";
  const accent =
    "h-1 w-20 rounded-full bg-gradient-to-r from-orange-500 to-transparent";

  return (
    <div className="min-h-screen bg-neutral-950 text-gray-200">
      <Header />

      <main className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
        <article className={card}>
          <header className="mb-6">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-semibold tracking-tight text-white">
                Privacy Policy
              </h1>

              <span
                className="rounded-full bg-neutral-800/70 px-3 py-1 text-xs text-gray-300
                           ring-1 ring-inset ring-neutral-700/80"
                aria-label={`Last updated ${updatedPretty}`}
                title={`Last updated ${updatedPretty}`}
              >
                Updated {updatedPretty}
              </span>
            </div>
            <div className="mt-3">
              <span className={accent} />
            </div>
          </header>

          <section className={`${body} space-y-5`}>
            <p>
              At <span className="font-semibold text-white">Drive App</span> the
              privacy of our users and visitors is extremely important. This
              policy outlines the types of personal information that are
              collected and how they are used.
            </p>
            <p>
              This privacy policy may change from time to time. Please review it
              regularly. Your use of this site, in any and all forms,
              constitutes acceptance of this Privacy Policy.
            </p>
            <p>
              The user data collected by{" "}
              <span className="font-semibold text-white">Drive App</span> and
              stored in our systems is primarily used to provide and improve the
              service. We do not share sensitive information with third parties
              unless required by law.
            </p>
          </section>

          <div className={divider} />

          <section>
            <h2 className={h2}>
              {/* <span className="inline-block size-2 rounded-full bg-orange-500" /> */}
              User stored information
            </h2>

            <ul className="mt-4 ml-5 list-disc space-y-2 text-gray-300 marker:text-orange-500">
              <li>
                User information (email, profile, user generated content, and
                newsletter opt-in settings).
              </li>
              <li>User preferences and newsletter opt-in settings.</li>
              <li>
                When uploading an image or file you accept that we log your IP
                with that specific upload. When you delete the content, the IP
                reference is deleted permanently. Deleting uploads is available
                to signed-in users. If you uploaded without an account and need
                removal, please contact us.
              </li>
              <li>
                If your IP address is banned due to illegal content or service
                abuse, it may be stored in our logs.
              </li>
              <li>
                You own your personal information. You may request a copy of the
                data Drive App has about you at any time.
              </li>
              <li>
                Drive App protects your information using reasonable technical
                and organizational security measures.
              </li>
            </ul>
          </section>

          <div className={divider} />

          <section>
            <h2 className={h2}>Cookies</h2>

            <div className={`${body} mt-4 space-y-3`}>
              <p>
                Cookies help run the site effectively (e.g., session “Keep me
                logged in”), analytics, and advertising where applicable. You
                can disable cookies through your browser settings. Instructions
                for cookie management can be found on your browser’s support
                site.
              </p>
              <p>
                We are committed to operating in accordance with these
                principles to ensure the confidentiality and integrity of your
                personal information.
              </p>
            </div>
          </section>

          <div className={divider} />

          <section>
            <h2 className={h2}>Contact</h2>
            <p className={`${body} mt-4`}>
              Have questions or requests regarding your data? Reach us at{" "}
              <a href="mailto:support@yourdomain.com" className={link}>
                support@yourdomain.com
              </a>
              .
            </p>
          </section>

          <p className="mt-10 text-xs text-gray-500">
            This page is provided for general information and does not
            constitute legal advice.
          </p>
        </article>
      </main>

      <Footer />
    </div>
  );
}
