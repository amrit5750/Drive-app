// src/app/help/page.tsx
import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FAQ from "./FAQ";

export const metadata: Metadata = {
  title: "Help / FAQ • Drive App",
  description:
    "Common questions about uploads, sharing, privacy, limits, and the API.",
};

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-gray-200">
      <Header />

      <main className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
        <section className="relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/70 p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,.25)]">
          {/* subtle orange line across the top edge */}
          <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-orange-500/60 to-transparent" />

          <div className="flex flex-col items-start">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Common questions
            </h1>
            <div className="mt-2 h-1 w-24 rounded-full bg-gradient-to-r from-orange-500 to-transparent" />
          </div>

          <p className="mt-3 text-sm text-gray-400">
            Short answers to the things we’re asked most. Tap a question to
            expand.
          </p>

          <FAQ />
        </section>
      </main>

      <Footer />
    </div>
  );
}
