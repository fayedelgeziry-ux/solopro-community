"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md border-b border-ink-100 shadow-sm" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/solopro-mark.png"
              alt="شعار SoloPro - مجتمع المهنيين الرقميين العرب"
              width={36}
              height={36}
              className="rounded-lg"
            />
            <span className="font-black text-xl text-ink-950">
              Solo<span style={{ color: "var(--brand)" }}>P</span>ro
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6" aria-label="التنقل الرئيسي">
            {NAV_LINKS.map((link) => (
              <Link key={link.label} href={link.href} className="text-sm font-medium text-ink-600 hover:text-green-600 transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link href="#pricing" className="px-5 py-2 rounded-xl font-bold text-sm transition-all text-white" style={{ background: "var(--brand)", boxShadow: "var(--shadow-brand)" }}>
              ابدأ الآن
            </Link>
          </div>

          <button
            className="md:hidden p-2 rounded-lg text-ink-700 hover:bg-ink-100 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="القائمة"
            aria-controls="mobile-menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>
        </div>

        <div
          id="mobile-menu"
          className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-96 pb-4" : "max-h-0"}`}
          aria-hidden={!menuOpen}
        >
          <nav className="flex flex-col gap-1 pt-2 border-t border-ink-100" aria-label="التنقل للجوال">
            {NAV_LINKS.map((link) => (
              <Link key={link.label} href={link.href} onClick={() => setMenuOpen(false)} className="px-3 py-2.5 text-sm font-medium text-ink-700 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                {link.label}
              </Link>
            ))}
            <Link href="#pricing" onClick={() => setMenuOpen(false)} className="mt-2 px-5 py-2.5 rounded-xl text-white font-bold text-sm text-center transition-colors" style={{ background: "var(--brand)" }}>
              ابدأ الآن
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
