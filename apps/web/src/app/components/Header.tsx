/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

function NavLink({
  href,
  label,
  onClick,
}: {
  href: string;
  label: string;
  onClick?: () => void;
}) {
  const pathname = usePathname();
  const active = pathname === href;
  const base =
    "px-3 py-2 rounded-md text-sm font-medium transition hover:bg-white/5";
  const color = active ? "text-white" : "text-gray-300 hover:text-white";
  return (
    <Link href={href} className={`${base} ${color}`} onClick={onClick}>
      {label}
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  // Close the sheet on route change so it doesn’t stay open
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  // Escape to close
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-neutral-950/70 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo + Brand */}
        <Link href="/" className="group flex items-center gap-2">
          <img
            src="/drive-logo.png"
            alt="Drive App Logo"
            className="h-10 w-10"
          />
          <span className="text-lg font-bold tracking-tight text-white">
            Drive App
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          <NavLink href="/" label="Home" />
          <NavLink href="/about" label="About" />
          <NavLink href="/contact" label="Contact Us" />
          <NavLink href="/help" label="Help/FAQ" />
          <NavLink href="/donate" label="Donate" />
          <NavLink href="/pricing" label="Pricing" />
          <NavLink href="/api" label="API" />
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-gray-300 hover:text-white hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-white/20"
          aria-label="Open menu"
          aria-expanded={open}
        >
          {/* hamburger / close */}
          <svg
            className={`h-6 w-6 ${open ? "hidden" : "block"}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          <svg
            className={`h-6 w-6 ${open ? "block" : "hidden"}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      {/* Mobile sheet (slides under header) */}
      <div
        className={`md:hidden overflow-hidden border-t border-white/10 bg-neutral-950/95 backdrop-blur
        transition-[max-height,opacity] duration-200 ease-out
        ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <nav className="px-4 pb-4 pt-2 flex flex-col gap-1">
          <NavLink href="/" label="Home" onClick={() => setOpen(false)} />
          <NavLink href="/about" label="About" onClick={() => setOpen(false)} />
          <NavLink
            href="/contact"
            label="Contact Us"
            onClick={() => setOpen(false)}
          />
          <NavLink
            href="/help"
            label="Help/FAQ"
            onClick={() => setOpen(false)}
          />
          <NavLink
            href="/donate"
            label="Donate"
            onClick={() => setOpen(false)}
          />
          <NavLink
            href="/pricing"
            label="Pricing"
            onClick={() => setOpen(false)}
          />
          <NavLink href="/api" label="API" onClick={() => setOpen(false)} />
        </nav>
      </div>
    </header>
  );
}
