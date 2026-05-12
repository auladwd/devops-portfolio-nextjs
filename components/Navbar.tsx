"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const NAV_LINKS = [
  "about",
  "stack",
  "projects",
  "journey",
  "github",
  "certs",
  "contact",
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function toggleTheme() {
    const next = !isDark;
    setIsDark(next);
    if (!next) {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(10,14,26,.97)" : "rgba(10,14,26,.85)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        {/* Logo */}
        <span className="text-[1.1rem] font-bold tracking-tight grad-text select-none">
          Aulad.dev
        </span>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-6 list-none">
          {NAV_LINKS.map((l) => (
            <li key={l}>
              <Link
                href={`#${l}`}
                className="text-[.82rem] uppercase tracking-wider transition-colors duration-200 hover:text-(--accent)"
                style={{ color: "var(--text2)" }}
              >
                {l}
              </Link>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="text-[.78rem] px-3 py-1.5 rounded-md transition-colors duration-200 cursor-pointer"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              color: "var(--text2)",
            }}
          >
            {isDark ? "☀ Light" : "🌙 Dark"}
          </button>

          <Link
            href="#contact"
            className="hidden md:inline-block text-[.82rem] font-semibold text-white px-4 py-1.5 rounded-md transition-opacity duration-200 hover:opacity-80"
            style={{ background: "var(--grad)" }}
          >
            Hire Me
          </Link>

          {/* Hamburger */}
          <button
            className="flex md:hidden flex-col gap-[5px] cursor-pointer bg-transparent border-none p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="block w-[22px] h-[2px] rounded-sm transition-all duration-300"
                style={{ background: "var(--text2)" }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="fixed top-[60px] left-0 right-0 z-40 flex flex-col gap-3 px-6 py-4"
          style={{
            background: "var(--bg2)",
            borderBottom: "1px solid var(--border)",
          }}
        >
          {NAV_LINKS.map((l) => (
            <Link
              key={l}
              href={`#${l}`}
              onClick={() => setMenuOpen(false)}
              className="text-[.9rem] capitalize py-2 transition-colors duration-200 hover:text-(--accent)"
              style={{
                color: "var(--text2)",
                borderBottom: "1px solid var(--border)",
              }}
            >
              {l}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
