// src/app/about/page.tsx
/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "About • Drive App",
  description:
    "What Drive App is, what it does, and how we keep file sharing fast, simple, and private.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-gray-200">
      <Header />

      <main className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
        <section className="relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/70 p-6 sm:p-10 shadow-[0_8px_30px_rgba(0,0,0,.25)]">
          {/* subtle orange glow across the very top edge */}
          <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-orange-500/60 to-transparent" />

          {/* title + left accent */}
          <div className="flex flex-col items-start">
            <h1 className="text-3xl font-semibold tracking-tight text-white">
              About
            </h1>
            <div className="mt-2 h-1 w-24 rounded-full bg-gradient-to-r from-orange-500 to-transparent" />
          </div>

          {/* intro */}
          <p className="mt-4 text-[15px] leading-7 text-gray-300">
            <span className="font-semibold text-white">Drive App</span> is a
            lightweight way to upload and share images & files with clean links
            and quick previews. It’s built for speed, privacy, and a no-clutter
            experience — perfect for sending assets to teammates, embedding
            screenshots, or hosting shareable thumbnails.
          </p>

          {/* features */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Feature
              title="Fast uploads"
              desc="Drag & drop with instant feedback and auto thumbnails."
            />
            <Feature
              title="Private by default"
              desc="Links are unlisted; you control what you share and for how long."
            />
            <Feature
              title="Simple links"
              desc="Clean, short links for sharing in docs, chats and forums."
            />
            <Feature
              title="API friendly"
              desc="Upload programmatically; perfect for tooling and automations."
            />
          </div>

          {/* small highlight cards */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <MiniStat label="Max file size" value="32 MB" />
            <MiniStat label="Theme" value="Dark + Orange" />
            <MiniStat label="Focus" value="Speed & Privacy" />
          </div>

          {/* body */}
          <section className="mt-8 space-y-5 text-[15px] leading-7 text-gray-300">
            <p>
              Drive App isn’t a long-term backup solution — it’s a sharing tool.
              Upload, copy a link, and get back to work. If you need to take a
              file down, you can delete it from your library at any time.
            </p>
            <p>
              We avoid surprise popups, noisy ads, or slow pages. The UI is
              minimal and responsive so it looks great on both desktop and
              mobile. If you prefer power-user flows, our API lets you integrate
              uploads into your own scripts and apps.
            </p>
          </section>

          {/* CTA */}
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full bg-orange-500 px-5 py-2.5 text-base text-white
                         shadow-[0_8px_30px_rgba(0,0,0,.25)] transition
                         hover:bg-orange-400 active:scale-[.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/50"
            >
              Start Uploading
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-transparent px-4 py-2 text-sm text-gray-300 
                         transition hover:border-neutral-700 hover:bg-neutral-800/60"
            >
              Contact us
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

/* ---------- local helpers ---------- */

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-4">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-orange-500/15 text-orange-400">
          {/* check icon */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="h-4 w-4"
          >
            <path
              d="M5 13l4 4L19 7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <div>
          <h3 className="text-sm font-medium text-white">{title}</h3>
          <p className="mt-1 text-sm text-gray-400">{desc}</p>
        </div>
      </div>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-4">
      <div className="text-[11px] uppercase tracking-wide text-gray-400">
        {label}
      </div>
      <div className="mt-1 text-lg font-semibold text-white">{value}</div>
    </div>
  );
}
