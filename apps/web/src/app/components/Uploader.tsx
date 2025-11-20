/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import UploadingOverlay from "./UploadingOverlay";
import Toast from "./Toast";

type Props = { onUploaded?: () => void };

type ToastState = {
  open: boolean;
  type: "success" | "warning" | "error" | "info";
  title?: string;
  message?: string;
};

export default function Uploader({ onUploaded }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  // toast controller
  const [toast, setToast] = useState<ToastState>({
    open: false,
    type: "info",
  });

  const showToast = (
    type: ToastState["type"],
    title: string,
    message?: string
  ) => setToast({ open: true, type, title, message });

  async function onUpload() {
    if (!file) {
      showToast("info", "No file selected", "Please choose a file to upload.");
      return;
    }
    if (file.size > 32 * 1024 * 1024) {
      showToast("error", "File too large", "Please select a file under 32 MB.");
      return;
    }

    setBusy(true);
    setProgress(0);

    try {
      const fd = new FormData();
      fd.append("file", file); // must be "file" (multer.single("file"))

      const { data } = await axios.post(
        `${process.env.NEXT_PUBLIC_API}/upload`,
        fd,
        {
          headers: { "X-User-Id": "demo-user" },
          onUploadProgress: (e) => {
            if (!e.total) return;
            setProgress(Math.round((e.loaded / e.total) * 100));
          },
        }
      );

      // optional ping (kept for your flow)
      await axios.post(
        `${process.env.NEXT_PUBLIC_API}/uploads/complete`,
        { assetId: data.id, originalName: file.name },
        { headers: { "X-User-Id": "demo-user" } }
      );

      // success toast (quick)
      showToast("success", "Upload complete", "Your link is ready to share.");

      // go to “uploaded” page with share details
      const params = new URLSearchParams({
        name: file.name,
        url: data.shareUrl,
        isImage: String(Boolean(data.isImage)),
        // preview: `${process.env.NEXT_PUBLIC_API}/api/assets/${data.id}/file` // if you add preview
      });
      router.push(`/uploaded?${params.toString()}`);

      setFile(null);
      setProgress(0);
      onUploaded?.();
    } catch (e: any) {
      showToast(
        "error",
        "Upload failed",
        e?.response?.data?.error || e.message
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="flex items-center gap-3">
        <input
          type="file"
          className="file-input file-input-bordered file-input-sm bg-neutral-900/60 text-gray-200"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
        <button
          className="rounded-full bg-orange-500 px-5 py-2 text-sm text-white transition hover:bg-orange-400 disabled:opacity-60"
          onClick={onUpload}
          disabled={!file || busy}
        >
          {busy ? "Uploading…" : "Start Upload"}
        </button>
      </div>

      {/* overlay while uploading */}
      <UploadingOverlay open={busy} progress={progress} />

      {/* one Toast in the tree, controlled by state */}
      <Toast
        type={toast.type}
        title={toast.title}
        message={toast.message}
        open={toast.open}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
        duration={1600}
      />
    </>
  );
}
