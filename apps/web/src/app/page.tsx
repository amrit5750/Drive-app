"use client";

import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StatsStrip from "./components/StatsStrip";
import Uploader from "./components/Uploader";
import ShareModal from "./components/ShareModal";
import AssetCard from "./components/AssetCard";
import { Asset } from "./lib/types";

function formatBytes(n = 0) {
  if (n === 0) return "0 B";
  const k = 1024,
    sizes = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(n) / Math.log(k));
  return `${(n / Math.pow(k, i)).toFixed(i ? 1 : 0)} ${sizes[i]}`;
}

function CardSkeleton() {
  return (
    <div className="rounded-xl border border-neutral-800/80 bg-neutral-900/50 p-3">
      <div className="aspect-[4/3] animate-pulse rounded-lg bg-neutral-800/60" />
      <div className="mt-3 h-3 w-2/3 animate-pulse rounded bg-neutral-800/60" />
      <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-neutral-800/60" />
    </div>
  );
}

export default function Home() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [shareFor, setShareFor] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const { data } = await axios.get(
        `${process.env.NEXT_PUBLIC_API}/assets`,
        { headers: { "X-User-Id": "demo-user" } }
      );
      setAssets(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const stats = useMemo(() => {
    const images = assets.filter((a) => a.isImage).length;
    const files = assets.length;
    const bytes = assets.reduce((t, a) => t + (a.size ?? 0), 0);
    const shares = assets.reduce((t, a) => t + (a._count?.shares ?? 0), 0);
    return [
      { label: "Images uploaded", value: images.toLocaleString() },
      { label: "Total files", value: files.toLocaleString() },
      { label: "Storage used", value: formatBytes(bytes) },
      { label: "Shares created", value: shares.toLocaleString() },
    ];
  }, [assets]);

  return (
    <div className="min-h-screen bg-neutral-950 text-gray-200 overflow-x-clip">
      {" "}
      {/* prevent sideways scroll */}
      <Header />
      {/* soft background glows – push farther out so they don’t create width */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-[-35%] top-[-20%] h-[34rem] w-[34rem] rounded-full bg-orange-500/10 blur-[140px]" />
        <div className="absolute right-[-40%] top-[5%] h-[28rem] w-[28rem] rounded-full bg-orange-400/5 blur-[140px]" />
      </div>
      {/* Hero / CTA */}
      <section className="mx-auto max-w-7xl px-3 pb-8 pt-12 sm:px-6 sm:pb-10 sm:pt-16">
        <div className="relative overflow-hidden rounded-3xl border border-neutral-800/80 bg-neutral-900/60 px-4 py-8 sm:px-10 sm:py-10 shadow-[0_20px_60px_rgba(0,0,0,.35)]">
          <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-orange-500/60 to-transparent" />

          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Upload and share your images.
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-pretty text-sm text-gray-300 sm:text-lg">
              Drag & drop anywhere to start. 32&nbsp;MB limit. Direct links.
              Beautiful, simple sharing.
            </p>

            <div className="mt-8 flex justify-center">
              <div className="relative w-full max-w-md sm:max-w-none rounded-2xl bg-neutral-900/50 p-3 sm:p-4 shadow-[0_24px_90px_rgba(0,0,0,.45)] backdrop-blur">
                <div className="pointer-events-none absolute inset-x-0 -top-1 h-[2px] bg-gradient-to-r from-transparent via-orange-500/60 to-transparent" />

                {/* gradient halo only */}
                <div className="rounded-2xl bg-gradient-to-br from-orange-500 to-orange-400 p-[2px]">
                  <div className="rounded-xl bg-neutral-950/90 px-3 py-2 sm:px-4 sm:py-3">
                    {/* Stack on mobile so the uploader has full width */}
                    <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-3">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5 shrink-0 self-center text-orange-400 sm:self-auto"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          d="M12 16V4m0 0 4 4m-4-4-4 4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M20 16v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2"
                          strokeLinecap="round"
                        />
                      </svg>

                      {/* Keep uploader functionality exactly the same, just allow it to shrink */}
                      <div className="min-w-0 sm:min-w-[22rem]">
                        <Uploader onUploaded={load} />
                      </div>
                    </div>
                  </div>
                </div>
                {/* optional helper text could be shown on mobile */}
                {/* <p className="mt-2 text-center text-xs text-gray-400">Max 32 MB • Images, docs, media & more</p> */}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Stats – allow wrap on xs, tight paddings */}
      <div className="mx-auto max-w-7xl px-3 sm:px-6">
        <div className="rounded-2xl border border-neutral-800/80 bg-neutral-900/50 p-2 sm:p-4">
          <StatsStrip stats={stats} />
        </div>
      </div>
      {/* Content area scaffolding; keep mobile paddings tight */}
      <main className="mx-auto max-w-7xl px-3 py-8 sm:px-6 sm:py-10">
        <div className="flex items-end justify-between gap-4"></div>
        {/* your grid/list goes here */}
      </main>
      <Footer />
    </div>
  );
}
