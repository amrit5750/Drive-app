// src/app/components/CopyField.tsx (or wherever you keep it)
"use client";

import { useState } from "react";
import Toast from "../../components/Toast"; // ← adjust the path if needed

export default function CopyField({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      // auto-hide after a moment
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // ignore
    }
  }

  return (
    <>
      {/* success toast */}
      <Toast
        type="success"
        title="Copied"
        message="Value copied to your clipboard."
        open={copied}
        onClose={() => setCopied(false)}
        duration={1200}
      />

      <div>
        <label className="mb-1 block text-xs font-medium text-gray-400">
          {label}
        </label>

        <div className="flex items-stretch gap-2">
          <input
            readOnly
            value={value}
            className="w-full rounded-md border border-neutral-800 bg-neutral-900/70 px-3 py-2 text-sm text-gray-100
                       outline-none transition focus:border-orange-500/60 focus:ring-2 focus:ring-orange-500/30"
          />
          <button
            type="button"
            onClick={copy}
            className="whitespace-nowrap rounded-md border border-neutral-800 bg-neutral-900/70 px-3 py-2 text-sm text-gray-200
                       transition hover:border-neutral-700 hover:bg-neutral-900 active:scale-[.98]
                       focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/40"
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        {hint ? (
          <p className="mt-1 text-[11px] leading-4 text-gray-500">{hint}</p>
        ) : null}
      </div>
    </>
  );
}
