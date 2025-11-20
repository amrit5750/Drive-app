/* eslint-disable @next/next/no-img-element */

import Header from "../components/Header";
import Footer from "../components/Footer";
import ShareCard from "./share-card";

export default async function UploadedPage({
  searchParams,
}: {
  // Next 15: searchParams is async
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;

  const name = (sp.name as string) ?? "File";
  const url = (sp.url as string) ?? "#";
  const isImage = ((sp.isImage as string) ?? "false") === "true";
  const previewUrl = (sp.preview as string) ?? "";

  return (
    <div className="min-h-screen bg-neutral-950 text-gray-200">
      <Header />

      {/* subtle top glow */}
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-orange-500/10 to-transparent" />

      <main className="mx-auto max-w-3xl px-4 py-16">
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900/70 p-8 shadow-[0_20px_60px_rgba(0,0,0,.35)]">
          <div className="mx-auto grid max-w-xl place-items-center gap-4 text-center">
            {/* success icon */}
            <div className="grid size-20 place-items-center rounded-full bg-emerald-500/15 ring-1 ring-emerald-500/30">
              <svg
                viewBox="0 0 24 24"
                className="size-10 text-emerald-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  d="M20 6 9 17l-5-5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <h1 className="text-3xl font-semibold text-white">
              Upload complete
            </h1>
            <p className="text-sm text-gray-400">
              Your file is ready to share.
            </p>

            {/* server-rendered preview only */}
            {isImage && previewUrl ? (
              <img
                src={previewUrl}
                alt={name}
                className="mt-3 h-48 w-48 rounded-lg border border-neutral-800 object-cover"
              />
            ) : null}

            {/* interactive share box (client component) */}
            <ShareCard name={name} url={url} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
