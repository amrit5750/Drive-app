// src/app/help/FAQ.tsx
"use client";

import { useState } from "react";
import Link from "next/link";

type QA = { q: string; a: string };

const QAS: QA[] = [
  {
    q: "How secure are my uploads?",
    a: "Files are transferred over HTTPS and links are unlisted by default. You decide what to share and for how long. You can delete any item from your library at any time.",
  },
  {
    q: "How long do files stay online?",
    a: "Indefinitely, unless you delete them or a share reaches limits you configured (like expiry). Drive App isn’t a long-term backup solution—think quick sharing, not archival.",
  },
  {
    q: "Do you compress images or change quality?",
    a: "We keep originals as uploaded. Thumbnails and previews are generated for faster viewing, but your source file isn’t recompressed or altered.",
  },
  {
    q: "What file types and sizes are supported?",
    a: "Common images and documents (e.g., JPG, PNG, GIF, WEBP, PDF). The current per-file limit is 32 MB.",
  },
  {
    q: "Can I upload via API or automation?",
    a: "Yes. Drive App exposes a simple HTTP API so you can script uploads or integrate with tools. Check the API docs for endpoints and examples.",
  },
  {
    q: "What usage or bandwidth limits apply?",
    a: "Reasonable-use limits protect the service for everyone. Heavy automated traffic or abuse may be throttled. If you need higher limits, reach out.",
  },
  {
    q: "What data do you store?",
    a: "Minimal metadata required to operate the service (like file size, type, and upload timestamp). We don’t sell data and we avoid invasive tracking.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0); // open the first by default

  return (
    <div className="mt-6 space-y-3">
      {QAS.map((item, i) => (
        <QAItem
          key={item.q}
          item={item}
          open={open === i}
          onToggle={() => setOpen(open === i ? null : i)}
        />
      ))}

      <p className="pt-4 text-center text-sm text-gray-400">
        Still stuck?{" "}
        <Link
          href="/contact"
          className="text-orange-400 hover:text-orange-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/40 rounded"
        >
          Contact us
        </Link>
        .
      </p>
    </div>
  );
}

function QAItem({
  item,
  open,
  onToggle,
}: {
  item: QA;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 shadow-[0_4px_20px_rgba(0,0,0,.25)]">
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="flex w-full items-center gap-3 px-4 py-3 text-left transition
                   hover:bg-neutral-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/40 rounded-xl"
      >
        {/* left icon dot */}
        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-500/15 text-orange-400">
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="10" />
          </svg>
        </span>

        <span className="flex-1 text-[15px] font-medium text-white">
          {item.q}
        </span>

        {/* chevron */}
        <svg
          className={`h-4 w-4 text-gray-400 transition-transform ${
            open ? "rotate-180" : ""
          }`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-200 ease-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-4 pb-4 text-sm leading-6 text-gray-300">
            {item.a}
          </div>
        </div>
      </div>
    </div>
  );
}
