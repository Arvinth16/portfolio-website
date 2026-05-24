"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={[
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-[rgba(8,12,20,0.92)] backdrop-blur-xl border-b border-[var(--color-border)] py-3"
            : "py-5",
        ].join(" ")}
      >
        <div className="max-w-[1100px] mx-auto px-6 flex items-center justify-between">
          <button
            onClick={() => scrollTo("#hero")}
            className="font-mono text-[0.9rem] font-medium text-[var(--color-t2)] hover:text-[var(--color-t1)] transition-colors"
            aria-label="Back to top"
          >
            arvinth<span style={{ color: "var(--color-accent)" }}>.</span>
          </button>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8 list-none">
            {links.map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => scrollTo(link.href)}
                  className="text-sm font-medium text-[var(--color-t3)] hover:text-[var(--color-t1)] transition-colors tracking-wide"
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <a
                href="mailto:arvinthsrinivas@gmail.com"
                className="text-sm font-medium font-mono text-[var(--color-accent)] hover:text-[var(--color-accent-2)] transition-colors"
              >
                arvinthsrinivas@gmail.com
              </a>
            </li>
            <li>
              <button
                onClick={() => scrollTo("#contact")}
                className="text-sm font-medium text-[var(--color-t2)] px-4 py-1.5 rounded-lg border border-[var(--color-border)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent-d)] transition-all"
              >
                Get in touch
              </button>
            </li>
          </ul>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-1 z-[101]"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <span
              className={[
                "block w-5 h-px bg-[var(--color-t2)] transition-all duration-300 origin-center",
                mobileOpen ? "rotate-45 translate-y-[7px]" : "",
              ].join(" ")}
            />
            <span
              className={[
                "block w-5 h-px bg-[var(--color-t2)] transition-all duration-300",
                mobileOpen ? "opacity-0" : "",
              ].join(" ")}
            />
            <span
              className={[
                "block w-5 h-px bg-[var(--color-t2)] transition-all duration-300 origin-center",
                mobileOpen ? "-rotate-45 -translate-y-[7px]" : "",
              ].join(" ")}
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile slide panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 w-64 z-[100] bg-[rgba(8,12,20,0.98)] backdrop-blur-2xl border-l border-[var(--color-border)] flex flex-col justify-center gap-7 px-10"
          >
            {[...links, { label: "Get in touch", href: "#contact" }].map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-left text-[var(--color-t2)] text-base font-medium hover:text-[var(--color-t1)] transition-colors"
              >
                {link.label}
              </button>
            ))}
            <a
              href="mailto:arvinthsrinivas@gmail.com"
              className="text-left font-mono text-[0.8rem] transition-colors"
              style={{ color: "var(--color-accent)" }}
              onClick={() => setMobileOpen(false)}
            >
              arvinthsrinivas@gmail.com
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
