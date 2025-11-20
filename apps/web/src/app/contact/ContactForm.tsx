/* eslint-disable @next/next/no-html-link-for-pages */
"use client";

import { useState } from "react";
import axios from "axios";
import Toast from "../components/Toast"; // ← update path if needed

type ToastType = "success" | "warning" | "error" | "info";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // honeypot
};

const SUBJECTS = [
  "General questions / comments",
  "Feature request",
  "Bug report",
  "Abuse / DMCA",
  "Billing / account",
] as const;

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: SUBJECTS[0],
    message: "",
    website: "",
  });
  const [loading, setLoading] = useState(false);

  // toast state (controls your Toast component)
  const [toast, setToast] = useState<{
    open: boolean;
    type: ToastType;
    title?: string;
    message?: string;
  }>({ open: false, type: "success" });

  function showToast(
    t: ToastType,
    title: string,
    message?: string,
    duration?: number
  ) {
    setToast({ open: true, type: t, title, message });
    // optional: you can pass duration to <Toast /> if you want a custom length
  }

  function onChange<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!form.name.trim()) {
      showToast("warning", "Missing name", "Please enter your name.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      showToast("warning", "Invalid email", "Please enter a valid email.");
      return;
    }
    if (form.message.trim().length < 10) {
      showToast(
        "warning",
        "Too short",
        "Message must be at least 10 characters."
      );
      return;
    }

    // Honeypot (pretend success)
    if (form.website) {
      showToast("success", "Sent", "Thanks! Your message has been sent.");
      reset();
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API ?? ""}/api/contact`, {
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject,
        message: form.message.trim(),
      });
      showToast("success", "Sent", "Thanks! Your message has been sent.");
      reset();
    } catch {
      showToast("error", "Couldn't send", "Please try again shortly.");
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setForm({
      name: "",
      email: "",
      subject: SUBJECTS[0],
      message: "",
      website: "",
    });
  }

  const inputBase =
    "w-full rounded-lg bg-[#111213] border border-neutral-800/80 px-3.5 py-2.5 text-sm text-gray-100 " +
    "placeholder-gray-500 outline-none transition hover:border-neutral-700 " +
    "focus:border-orange-500/70 focus:ring-2 focus:ring-orange-500/30";

  return (
    <>
      {/* Render the toast once; control it via state */}
      <Toast
        type={toast.type}
        title={toast.title}
        message={toast.message}
        open={toast.open}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
        duration={1800}
      />

      <form onSubmit={onSubmit} className="mt-8 space-y-6">
        {/* honeypot */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => onChange("website", e.target.value)}
          className="hidden"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm text-gray-300">Name</label>
            <input
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => onChange("name", e.target.value)}
              className={inputBase}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm text-gray-300">
              Email address
            </label>
            <input
              type="email"
              placeholder="your@email.com"
              value={form.email}
              onChange={(e) => onChange("email", e.target.value)}
              className={inputBase}
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm text-gray-300">Subject</label>
          <select
            value={form.subject}
            onChange={(e) => onChange("subject", e.target.value)}
            className={inputBase}
          >
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm text-gray-300">Message</label>
          <textarea
            rows={7}
            placeholder="Write your message…"
            value={form.message}
            onChange={(e) => onChange("message", e.target.value)}
            className={inputBase + " resize-y"}
          />
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center rounded-full
               bg-orange-500 px-6 py-3 text-base font-normal text-white
               shadow-[0_8px_24px_rgba(249,115,22,.35)]
               transition-colors duration-150
               hover:bg-orange-400 active:translate-y-px
               focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/60
               disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Sending…" : "Send Message"}
          </button>

          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full
               border border-transparent px-5 py-3 text-base font-normal text-gray-300
               transition-colors duration-150
               hover:border-neutral-600 hover:bg-white/5 hover:text-gray-100
               focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-700/40"
          >
            Cancel
          </a>
        </div>
      </form>
    </>
  );
}
