"use client";

import { useState } from "react";
import Link from "next/link";
import { NAV_LINKS } from "@/constants";

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 h-[72px] w-full border-b border-red-400/10 bg-[#050506]/80 px-4 shadow-[0_8px_35px_rgba(110,8,24,0.22)] backdrop-blur-xl sm:px-8">
      <nav className="mx-auto flex h-full max-w-7xl items-center justify-between">
        <Link href="#about-me" className="group flex items-center gap-3" onClick={() => setIsMobileMenuOpen(false)}>
          <span className="brand-mark flex h-10 w-10 items-center justify-center rounded-xl border border-red-300/40 text-lg font-black text-white">D</span>
          <span className="font-semibold tracking-wide text-gray-100 transition group-hover:text-red-200">Dinesh Panigrahi</span>
        </Link>

        <div className="hidden items-center gap-2 rounded-full border border-red-300/20 bg-[#170b0e]/80 p-2 text-sm text-gray-200 md:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.title} href={link.link} className="rounded-full px-4 py-2 transition hover:bg-red-500/15 hover:text-red-100">
              {link.title}
            </Link>
          ))}
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
          className="rounded-lg border border-red-300/30 px-3 py-2 text-2xl text-white md:hidden"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
        >
          {isMobileMenuOpen ? "×" : "☰"}
        </button>
      </nav>

      {isMobileMenuOpen && (
        <div className="absolute left-0 top-[72px] flex w-full flex-col items-center gap-3 border-b border-red-300/20 bg-[#10090b]/95 px-5 py-6 text-gray-200 shadow-xl backdrop-blur-xl md:hidden">
          {NAV_LINKS.map((link) => (
            <Link key={link.title} href={link.link} className="w-full rounded-lg py-2 text-center hover:bg-red-500/15 hover:text-red-100" onClick={() => setIsMobileMenuOpen(false)}>
              {link.title}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};
