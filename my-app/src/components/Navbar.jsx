"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const NAV_ITEMS = [
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#beyond" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-4 sm:top-5 inset-x-0 z-50 flex flex-col items-center px-4 pointer-events-none">
      <nav
        className={`pointer-events-auto w-full max-w-md md:w-auto md:max-w-full flex items-center justify-between md:justify-start gap-2 md:gap-4 px-4 md:px-5 py-2.5 rounded-full bg-[#111111]/95 text-white backdrop-blur-md border border-white/10 transition-all duration-300 ${
          scrolled ? "shadow-xl shadow-black/15 md:scale-[0.98]" : "shadow-md shadow-black/5"
        }`}
      >
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2 md:pr-3 md:border-r md:border-white/15 font-semibold text-sm tracking-tight shrink-0"
        >
          <span className="h-2 w-2 rounded-full bg-cobalt animate-pulse" />
          <span>{PORTFOLIO_DATA.meta.brandName}</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-2.5 py-1 text-[13px] text-neutral-300 hover:text-white hover:bg-white/10 rounded-full transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center px-3 py-1 rounded-full bg-white text-[#111111] text-xs font-medium hover:bg-cobalt hover:text-white transition-colors"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center p-1.5 rounded-full text-neutral-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="pointer-events-auto md:hidden mt-2 w-full max-w-md rounded-2xl bg-[#111111]/95 text-white backdrop-blur-md border border-white/10 shadow-xl shadow-black/20 p-2 animate-fade-slide">
          <div className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="px-3.5 py-2.5 text-sm text-neutral-200 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
