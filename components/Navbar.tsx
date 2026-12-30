"use client";

import { useState, useEffect } from "react";
import { BrandMark, MenuIcon, XIcon } from "./Icons";

const NAV_LINKS = [
  { href: "#tentang", label: "Tentang" },
  { href: "#aksi-prioritas", label: "6 Aksi Prioritas" },
  { href: "#e-desipor", label: "e-desipor" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#kpi", label: "KPI" },
  { href: "#kemitraan", label: "Kemitraan" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-canvas/92 backdrop-blur-md border-b border-line shadow-[0_1px_12px_rgba(8,35,23,0.05)]"
          : "bg-forest-950/35 backdrop-blur-sm border-b border-white/10"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#beranda"
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="Desa Siap Ekspor — Beranda"
        >
          <BrandMark
            className={`h-9 w-9 transition-colors ${
              scrolled ? "text-forest-900" : "text-forest-800 ring-1 ring-white/20 rounded-[10px]"
            }`}
          />
          <div className="flex flex-col leading-tight">
            <span
              className={`text-[15px] font-bold tracking-tight transition-colors ${
                scrolled ? "text-forest-950" : "text-white"
              }`}
            >
              Desa Siap Ekspor
            </span>
            <span
              className={`font-mono text-[11px] tracking-wide transition-colors ${
                scrolled ? "text-emerald-accent" : "text-gold-100/80"
              }`}
            >
              e-desipor
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors ${
                scrolled
                  ? "text-ink-secondary hover:bg-sage-wash hover:text-forest-900"
                  : "text-white/85 hover:bg-white/10 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center">
          <a
            href="#pendukung"
            className={`inline-flex items-center rounded-full px-4 py-2 text-[13px] font-semibold transition-all ${
              scrolled
                ? "bg-forest-900 text-cream hover:bg-forest-800"
                : "bg-cream text-forest-950 hover:bg-white"
            }`}
          >
            Kegiatan Pendukung
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-full lg:hidden transition-colors ${
            scrolled
              ? "text-forest-950 hover:bg-sage-wash"
              : "text-white hover:bg-white/10"
          }`}
          aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-line bg-surface px-5 py-4 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navigasi mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-2.5 text-[15px] font-medium text-ink hover:bg-sage-wash hover:text-forest-900 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#pendukung"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-xl bg-forest-900 px-4 py-2.5 text-center text-[14px] font-semibold text-cream hover:bg-forest-800 transition-colors"
            >
              Kegiatan Pendukung
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
