"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";

type ToastType = "success" | "warning" | "error" | "info";

export default function Toast({
  type = "success",
  title,
  message,
  open,
  onClose,
  duration = 1800,
}: {
  type?: ToastType;
  title?: string;
  message?: string;
  open: boolean;
  onClose: () => void;
  duration?: number;
}) {
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [open, duration, onClose]);

  if (!open) return null;

  const styles: Record<
    ToastType,
    { wrap: string; icon: string; dot: string; ring: string }
  > = {
    success: {
      wrap: "border-emerald-500/30 bg-emerald-500/15 text-emerald-200",
      icon: "text-emerald-300",
      dot: "bg-emerald-400",
      ring: "focus-visible:ring-emerald-400/50",
    },
    warning: {
      wrap: "border-amber-500/30 bg-amber-500/15 text-amber-200",
      icon: "text-amber-300",
      dot: "bg-amber-400",
      ring: "focus-visible:ring-amber-400/50",
    },
    error: {
      wrap: "border-red-500/30 bg-red-500/15 text-red-200",
      icon: "text-red-300",
      dot: "bg-red-400",
      ring: "focus-visible:ring-red-400/50",
    },
    info: {
      wrap: "border-sky-500/30 bg-sky-500/15 text-sky-200",
      icon: "text-sky-300",
      dot: "bg-sky-400",
      ring: "focus-visible:ring-sky-400/50",
    },
  };

  const toastNode = (
    <div
      className="fixed top-4 right-4 z-[1000] flex w-[min(92vw,380px)] flex-col gap-3"
      role="status"
      aria-live="polite"
    >
      <div
        className={[
          "relative flex items-start gap-3 rounded-xl border px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,.35)]",
          "backdrop-blur supports-[backdrop-filter]:bg-opacity-90",
          styles[type].wrap,
          "animate-[toast-in_.18s_ease-out]",
        ].join(" ")}
      >
        <div className="mt-0.5">
          {type === "success" && (
            <svg
              className={`h-5 w-5 ${styles[type].icon}`}
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M16.667 5 8.125 13.542 3.333 8.75"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
          {type === "warning" && (
            <svg
              className={`h-5 w-5 ${styles[type].icon}`}
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M10 3.333 1.667 16.667h16.666L10 3.333Zm0 9.167v-3.75m0 6.25h.008"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
          {type === "error" && (
            <svg
              className={`h-5 w-5 ${styles[type].icon}`}
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M6 6l8 8m0-8l-8 8"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
              />
            </svg>
          )}
          {type === "info" && (
            <svg
              className={`h-5 w-5 ${styles[type].icon}`}
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M10 6.25h.008M10 8.75v5"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
              />
              <circle
                cx="10"
                cy="10"
                r="7"
                stroke="currentColor"
                strokeWidth={2}
              />
            </svg>
          )}
        </div>

        <div className="flex-1">
          {title && <p className="text-sm font-medium text-white">{title}</p>}
          {message && <p className="mt-0.5 text-xs">{message}</p>}
        </div>

        <button
          onClick={onClose}
          className={[
            "group inline-flex size-7 items-center justify-center rounded-lg text-gray-300/80 transition",
            "hover:bg-white/5 hover:text-white focus:outline-none focus-visible:ring-2",
            styles[type].ring,
          ].join(" ")}
          aria-label="Close"
        >
          <span
            className={`absolute right-2 top-2 h-1.5 w-1.5 rounded-full ${styles[type].dot}`}
          />
          <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none">
            <path
              d="M6 6l8 8m0-8l-8 8"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <style jsx>{`
        @keyframes toast-in {
          from {
            opacity: 0;
            transform: translateY(-6px) translateX(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0) translateX(0);
          }
        }
      `}</style>
    </div>
  );

  // Render into <body> so parent containers can't clip/position it.
  return createPortal(toastNode, document.body);
}
