"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Download, Menu, X } from "lucide-react";
import { nav, profile } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-slate-950/70 backdrop-blur-xl border-b border-white/[0.06]"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <Link
          href="#top"
          className="flex items-center gap-2 group"
          aria-label="Home"
        >
          <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-cyan-500 to-emerald-500 text-slate-950 font-bold shadow-lg shadow-violet-500/20 transition-transform group-hover:scale-105">
            RS
          </span>
          <span className="hidden sm:block font-semibold tracking-tight">
            {profile.name}
          </span>
        </Link>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-1">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-2 text-sm text-slate-300 hover:text-white transition-colors rounded-md hover:bg-white/[0.04]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={profile.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 text-slate-950 hover:shadow-lg hover:shadow-violet-500/30 transition-all hover:scale-[1.03]"
          >
            <Download className="h-4 w-4" />
            Resume
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-md text-slate-200 hover:bg-white/[0.05]"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden mx-6 mt-3 rounded-2xl glass p-3 flex flex-col">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="px-3 py-3 text-sm text-slate-300 hover:text-white hover:bg-white/[0.04] rounded-md"
            >
              {item.label}
            </a>
          ))}
          <a
            href={profile.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 text-slate-950"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </a>
        </div>
      )}
    </header>
  );
}
