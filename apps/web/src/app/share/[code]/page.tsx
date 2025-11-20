/* eslint-disable @next/next/no-img-element */
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";

/**
 * FRONTEND ENV:
 *   NEXT_PUBLIC_API should point to the API root (including /api in prod)
 *     e.g. https://imgdrop.sh/api
 *   Local default falls back to http://localhost:4000/api
 */
const API_BASE =
  (process.env.NEXT_PUBLIC_API as string | undefined) ||
  "http://localhost:4000/api";

/** Safe join: always produces `${API_BASE}/{path-without-leading-slash}` */
function apiJoin(path: string) {
  const base = API_BASE.replace(/\/+$/, ""); // strip trailing /
  const p = (path || "").replace(/^\/+/, ""); // strip leading /
  return `${base}/${p}`;
}

async function getShare(code: string) {
  // API_BASE already includes /api; don't add it again here.
  const res = await fetch(apiJoin(`shares/${code}`), { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

export default async function SharePage({
  params,
}: {
  // Next 15: params is a Promise
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const data = await getShare(code);

  if (!data) {
    return (
      <div className="min-h-screen bg-neutral-950 text-gray-200 overflow-x-clip">
        <Header />
        <main className="mx-auto max-w-3xl px-4 py-16">
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900/70 p-8">
            <h1 className="text-xl font-semibold text-white">Link not found</h1>
            <p className="mt-2 text-gray-400">
              This share may have expired or been removed.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const { name, mime, isImage, rawUrl, downloadUrl } = data as {
    name: string;
    mime: string;
    isImage: boolean;
    rawUrl: string; // server returns e.g. "/raw/:code" or "raw/:code"
    downloadUrl: string; // server returns e.g. "/download/:code" or "download/:code"
  };

  function Preview() {
    if (isImage) {
      return (
        <img
          src={apiJoin(rawUrl)} // always under /api
          alt={name}
          className="mx-auto w-full max-w-full max-h-[70vh] rounded-lg border border-neutral-800 object-contain"
        />
      );
    }
    if (mime?.startsWith("video/")) {
      return (
        <video
          src={apiJoin(rawUrl)}
          controls
          className="w-full max-w-full max-h-[70vh] rounded-lg border border-neutral-800 bg-black"
        />
      );
    }
    if (mime?.startsWith("audio/")) {
      return (
        <audio
          src={apiJoin(rawUrl)}
          controls
          className="w-full rounded-lg border border-neutral-800 bg-neutral-900/50 p-3"
        />
      );
    }
    if (mime === "application/pdf") {
      return (
        <iframe
          className="w-full max-w-full h-[70vh] rounded-lg border border-neutral-800"
          src={apiJoin(rawUrl)}
        />
      );
    }
    return (
      <div className="grid place-items-center rounded-lg border border-neutral-800 bg-neutral-900/50 p-12 text-center">
        <p className="text-gray-300">Preview unavailable for this file type.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-gray-200 overflow-x-clip">
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-10 sm:py-14">
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,.35)] max-w-full overflow-hidden">
          <div className="flex flex-col gap-6">
            {/* Header row with wrap-safe filename */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
              <div className="min-w-0 flex-1">
                <h1
                  className="text-xl font-semibold text-white leading-tight
                             break-all break-words [overflow-wrap:anywhere] hyphens-auto select-text"
                  title={name}
                >
                  {name}
                </h1>
                <p className="text-sm text-gray-400">{mime}</p>
              </div>

              <a
                href={apiJoin(downloadUrl)} // always under /api
                className="shrink-0 self-start rounded-full bg-orange-500 px-5 py-2.5 text-sm text-white transition-colors hover:bg-orange-400 sm:self-auto"
              >
                Download
              </a>
            </div>

            <Preview />

            <div className="pt-2 text-xs text-gray-500">
              Tip: Files are auto-deleted after 30 days.
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
