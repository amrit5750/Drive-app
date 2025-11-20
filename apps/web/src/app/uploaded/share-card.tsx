/* eslint-disable @next/next/no-html-link-for-pages */
"use client";

import { useState } from "react";
import Toast from "../components/Toast"; // adjust path if needed

export default function ShareCard({
  name,
  url,
}: {
  name: string;
  url: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      /* no-op */
    }
  }

  return (
    <div className="mt-6 w-full text-left">
      <label className="mb-1 block text-xs text-gray-400">Share link</label>

      {/* Single line input + button */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <input
          readOnly
          defaultValue={url}
          className="flex-1 rounded-lg border border-neutral-800 bg-neutral-950/70 px-3.5 py-2.5 text-sm text-gray-100
                     focus:border-orange-500/60 focus:ring-2 focus:ring-orange-500/30"
          onFocus={(e) => e.currentTarget.select()}
        />

        <button
          type="button"
          onClick={handleCopy}
          className="shrink-0 rounded-full bg-orange-500 px-5 py-2.5 text-sm text-white
                     shadow-[0_8px_24px_rgba(249,115,22,.35)] transition-colors hover:bg-orange-400"
          aria-label="Copy share link"
        >
          Copy Link
        </button>
      </div>

      <p className="mt-3 text-[12px] text-gray-500">
        Files auto-delete after 30 days. Keep your link safe if you want to
        share later.
      </p>

      <Toast
        type="success"
        title="Link Copied"
        message="Share link copied to your clipboard."
        open={copied}
        onClose={() => setCopied(false)}
        duration={1600}
      />
    </div>
  );
}
