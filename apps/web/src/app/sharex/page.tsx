import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CopyField from "./ui/CopyField";
import DownloadPreset from "./ui/DownloadPreset";

export const metadata: Metadata = {
  title: "ShareX Setup • Drive App",
  description:
    "Configure ShareX to upload directly to Drive App using a custom uploader.",
};

export default function ShareXPage() {
  // Expose your public API base to the client components via props
  const API_BASE = process.env.NEXT_PUBLIC_API || "https://api.yourdomain.com";
  // Pick the actual upload endpoint your API expects:
  const UPLOAD_URL = `${API_BASE}/api/upload`; // change if your API uses /api/assets, etc.
  const HEADER_NAME = "X-Api-Key"; // or X-User-Id if that’s how your auth works
  const HEADER_EXAMPLE = "YOUR_API_KEY_HERE"; // show a placeholder example

  return (
    <div className="min-h-screen bg-neutral-950 text-gray-200">
      <Header />

      <main className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
        <section className="relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/70 p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,.25)]">
          {/* subtle orange line across the top edge */}
          <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-orange-500/60 to-transparent" />

          <div className="flex flex-col items-start">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              ShareX — Desktop Image Uploader
            </h1>
            <div className="mt-2 h-1 w-28 rounded-full bg-gradient-to-r from-orange-500 to-transparent" />
          </div>

          <p className="mt-4 text-sm text-gray-300">
            Upload from your desktop with{" "}
            <a
              href="https://getsharex.com/"
              target="_blank"
              rel="noreferrer"
              className="text-orange-400 hover:text-orange-300"
            >
              ShareX
            </a>
            . Follow the quick setup (download preset) or the manual steps
            below.
          </p>

          {/* Quick setup */}
          <div className="mt-6 rounded-xl border border-neutral-800 bg-neutral-900/60 p-4 sm:p-5">
            <h2 className="text-lg font-semibold text-white">Quick setup</h2>
            <p className="mt-1 text-sm text-gray-400">
              Download a ready-to-use Custom Uploader preset for ShareX. Import
              it in{" "}
              <span className="text-gray-300">
                Destinations → Custom uploader settings
              </span>
              .
            </p>

            <div className="mt-4">
              <DownloadPreset
                name="Drive App"
                uploadUrl={UPLOAD_URL}
                headerName={HEADER_NAME}
                headerValuePlaceholder={HEADER_EXAMPLE}
              />
            </div>
          </div>

          {/* Manual setup */}
          <div className="mt-6 rounded-xl border border-neutral-800 bg-neutral-900/60 p-4 sm:p-5">
            <h2 className="text-lg font-semibold text-white">Manual setup</h2>

            <ol className="mt-2 list-decimal space-y-3 pl-5 text-sm text-gray-300 marker:text-orange-400">
              <li>
                Install ShareX from{" "}
                <a
                  href="https://getsharex.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-orange-400 hover:text-orange-300"
                >
                  getsharex.com
                </a>
                , then open it.
              </li>
              <li>
                Go to{" "}
                <span className="text-gray-200">
                  Destinations → Destination settings → Custom uploader
                </span>{" "}
                and click <span className="text-gray-200">New</span>.
              </li>
              <li>
                Fill in:
                <div className="mt-3 grid gap-3">
                  <CopyField label="Upload URL" value={UPLOAD_URL} />
                  <CopyField label="Request method" value="POST" />
                  <CopyField label="File form field" value="file" />
                  <CopyField label="Header name" value={HEADER_NAME} />
                  <CopyField
                    label="Header value (example)"
                    value={HEADER_EXAMPLE}
                  />
                  <CopyField
                    label="Response URL path"
                    value="$json:url$"
                    hint="Adjust if your API returns a different JSON shape."
                  />
                  <CopyField
                    label="Response Deletion URL (optional)"
                    value="$json:deleteUrl$"
                    hint="Leave empty if your API doesn’t return a deletion URL."
                  />
                </div>
              </li>
              <li>
                Save, then set{" "}
                <span className="text-gray-200">
                  Destinations → Image uploader → Custom image uploader: Drive
                  App
                </span>
                .
              </li>
            </ol>
          </div>

          <p className="mt-6 text-xs text-gray-500">
            Tip: if your API uses a different header (e.g.{" "}
            <code className="text-gray-400">{`X-User-Id`}</code>) or a different
            endpoint, change those values above and re-download the preset.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
