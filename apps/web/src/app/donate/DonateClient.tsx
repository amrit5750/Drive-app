"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import Toast from "../components/Toast"; // <— add this import

export default function DonateClient({ address }: { address: string }) {
  const card =
    "rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 sm:p-8 shadow-[0_8px_24px_rgba(0,0,0,.25)]";

  const inputBase =
    "w-full rounded-lg border border-neutral-800/90 bg-neutral-950/60 px-3 py-2 text-sm text-gray-200 " +
    "outline-none transition placeholder-gray-500 focus:border-orange-500/60 focus:ring-2 focus:ring-orange-400/25";

  const qrSrc = `https://quickchart.io/qr?text=${encodeURIComponent(
    `bitcoin:${address}`
  )}&dark=000000&light=ffffff&margin=2&size=240`;

  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  }

  return (
    <>
      {/* Toast (success) */}
      <Toast
        type="success"
        title="Address Copied"
        message="BTC address copied to your clipboard."
        open={copied}
        onClose={() => setCopied(false)}
        duration={1600}
      />

      <section className={card}>
        <header className="mb-6">
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            Support Drive App
          </h1>
          <p className="mt-2 text-sm text-gray-400">
            If this project helps you store & share safely, consider supporting
            its development. Thank you! 🙏
          </p>
          <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-orange-500 to-transparent" />
        </header>

        <div className="grid gap-6 md:grid-cols-[1fr_260px]">
          {/* Left: Address + actions */}
          <div className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-white">
              <svg
                className="size-4 text-orange-400"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2a10 10 0 100 20 10 10 0 000-20Zm.7 14.9H9.9l.3 1.2H8.4l-.3-1.2h-1l-.3-1.2h1l-.7-2.8h-1l-.3-1.2h1l-.3-1.2h1.5l.3 1.2h2.7c.9 0 1.5-.3 1.5-1 0-.7-.6-1-1.5-1H8.9L8.6 6h1.8l-.3-1.2h1.8L12.2 6h1c1.7 0 2.9.9 2.9 2.2 0 1-.6 1.7-1.6 2 1.2.3 1.9 1 1.9 2.1 0 1.6-1.3 2.6-3.2 2.6ZM10 13.7l.5 2h2.3c1 0 1.6-.4 1.6-1.1 0-.7-.6-1.1-1.6-1.1H10Zm-.8-3.2-.5-1.9h2.4c.9 0 1.5.4 1.5 1 0 .7-.6 1-1.5 1H9.2Z" />
              </svg>
              <span className="text-sm font-semibold">Bitcoin (BTC)</span>
            </div>

            <div className="mt-3">
              <input
                readOnly
                value={address}
                onFocus={(e) => e.currentTarget.select()}
                className={inputBase}
              />
              <p className="mt-2 text-[12px] text-gray-500">
                Tap / click the address to open your Bitcoin wallet.
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copy}
                className="inline-flex items-center gap-2 rounded-xl border border-neutral-700/80 bg-neutral-900/60 px-4 py-2 text-sm
                           text-gray-200 transition hover:border-neutral-600 hover:bg-neutral-800/70 active:scale-[.98]
                           focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/40"
              >
                {copied ? "Copied!" : "Copy Address"}
              </button>

              <a
                href={`bitcoin:${address}`}
                className="inline-flex items-center gap-2 rounded-xl border border-neutral-700/80 bg-neutral-900/60 px-4 py-2 text-sm
                           text-gray-200 transition hover:border-neutral-600 hover:bg-neutral-800/70 active:scale-[.98]
                           focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/40"
              >
                Open in Wallet
              </a>
            </div>

            <p className="mt-4 text-[12px] text-gray-500">
              Network: <span className="text-gray-300">Bitcoin (on-chain)</span>
              .
            </p>
          </div>

          {/* Right: QR */}
          <aside className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-4 sm:p-5 flex flex-col items-center">
            <div className="rounded-lg border border-neutral-700 bg-white p-2">
              <img
                src={qrSrc}
                width={220}
                height={220}
                alt="Bitcoin donation QR"
                className="block"
              />
            </div>
            <p className="mt-3 text-center text-xs text-gray-500">
              Scan or click to donate BTC
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
