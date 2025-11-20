"use client";

export default function UploadingOverlay({
  open,
  progress, // 0–100
  onCancel,
}: {
  open: boolean;
  progress: number;
  onCancel?: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-neutral-950/80 backdrop-blur-sm">
      <div className="w-[min(92vw,560px)] rounded-2xl border border-neutral-800/80 bg-neutral-900/80 p-8 text-center shadow-[0_25px_70px_rgba(0,0,0,.55)]">
        <div className="mx-auto grid place-items-center gap-4">
          {/* cloud icon */}
          <div className="grid size-16 place-items-center rounded-full bg-white/5">
            <svg
              viewBox="0 0 24 24"
              className="size-9 text-orange-400"
              fill="currentColor"
              aria-hidden
            >
              <path d="M7 18h10a4 4 0 0 0 .7-7.95A5.5 5.5 0 0 0 7.1 7.7 4.5 4.5 0 0 0 7 16H6a3 3 0 1 0 1 2z" />
            </svg>
          </div>

          <h2 className="text-xl font-semibold text-white">
            Uploading… <span className="text-orange-400">{progress}%</span>
          </h2>
          <p className="text-sm text-gray-400">
            This should take just a few seconds.
          </p>

          {/* bar */}
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-neutral-800/80">
            <div
              className="h-full bg-gradient-to-r from-orange-500 to-orange-400 transition-[width]"
              style={{ width: `${progress}%` }}
            />
          </div>

          {!!onCancel && (
            <button
              onClick={onCancel}
              className="mt-5 inline-flex items-center justify-center rounded-full border border-transparent px-5 py-2.5 text-sm text-gray-300 transition-colors hover:border-neutral-700 hover:bg-white/5 hover:text-gray-100"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
