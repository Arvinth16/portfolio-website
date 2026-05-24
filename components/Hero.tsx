"use client";

import { motion } from "framer-motion";
import type { Transition } from "framer-motion";
import AttentionHeatmap from "./AttentionHeatmap";

const SPRING: Transition = {
  duration: 0.6,
  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Hexagonal mesh background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='100'%3E%3Cpath d='M28 66L0 50L0 16L28 0L56 16L56 50Z' fill='none' stroke='rgba(245,158,11,0.04)' stroke-width='1'/%3E%3Cpath d='M28 100L0 84L0 50L28 34L56 50L56 84Z' fill='none' stroke='rgba(245,158,11,0.04)' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: "56px 100px",
          maskImage: "radial-gradient(ellipse 80% 70% at 60% 40%, black 20%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 60% 40%, black 20%, transparent 100%)",
        }}
      />

      <div className="max-w-[1100px] mx-auto px-6 w-full grid md:grid-cols-[1fr_0.85fr] gap-16 items-center py-16">
        {/* Left */}
        <div className="min-w-0">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border mb-7"
            style={{
              border: "1px solid rgba(245,158,11,0.22)",
              background: "rgba(245,158,11,0.05)",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{
                background: "#22C55E",
                boxShadow: "0 0 6px #22C55E",
                animation: "pulse 2s ease-in-out infinite",
              }}
              aria-hidden="true"
            />
            <span className="font-mono text-[0.7rem]" style={{ color: "var(--color-t3)" }}>
              MSc Data Science &middot; King&apos;s College London
            </span>
            <span style={{ width: "1px", height: "12px", background: "var(--color-border)", flexShrink: 0 }} />
            <span className="font-mono text-[0.7rem] font-medium" style={{ color: "var(--color-accent)" }}>
              Available Sept 2026
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.08 }}
            className="font-heading font-bold leading-[1.04] tracking-[-2.5px] mb-5"
            style={{
              fontSize: "clamp(2.6rem, 4.5vw, 4rem)",
              color: "var(--color-t1)",
            }}
          >
            Arvinth<br />
            Srinivasa<span style={{ color: "var(--color-accent)" }}>sekar</span>
          </motion.h1>

          {/* Accent rule */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ ...SPRING, delay: 0.13 }}
            style={{
              width: "32px",
              height: "2px",
              background: "var(--color-accent)",
              marginBottom: "18px",
              transformOrigin: "left",
              opacity: 0.65,
            }}
          />

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.16 }}
            className="text-[1.05rem] mb-3 max-w-[460px] leading-relaxed"
            style={{ color: "var(--color-t2)" }}
          >
            I build ML systems that ship to production, not just notebooks.
          </motion.p>

          {/* Stat grid */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.24 }}
            className="grid grid-cols-2 gap-3 mb-8"
          >
            {[
              { val: "720K+", label: "IoT flows trained" },
              { val: "34", label: "Attack classes" },
              { val: "81.97%", label: "Classifier accuracy" },
              { val: "92%", label: "Real-time recognition" },
            ].map(({ val, label }) => (
              <div
                key={label}
                className="py-3 px-4 rounded-lg"
                style={{
                  background: "rgba(245,158,11,0.04)",
                  border: "1px solid rgba(245,158,11,0.12)",
                }}
              >
                <div
                  className="font-heading font-bold text-[1.6rem] leading-none mb-1"
                  style={{ color: "var(--color-accent)" }}
                >
                  {val}
                </div>
                <div
                  className="font-mono text-[0.65rem] uppercase tracking-widest"
                  style={{ color: "var(--color-t3)" }}
                >
                  {label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.32 }}
            className="flex flex-wrap gap-3"
          >
            <a
              href="#work"
              className="px-7 py-3 rounded-xl font-heading font-semibold text-[0.9rem] text-black transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(245,158,11,0.35)]"
              style={{ background: "var(--color-accent)" }}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              View my work
            </a>
            <a
              href="https://linkedin.com/in/arvinthsrinivas"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-[0.875rem] font-medium border transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-border-h)] hover:bg-[var(--color-accent-d)]"
              style={{ border: "1px solid var(--color-border)", color: "var(--color-t2)" }}
            >
              <LinkedInIcon /> LinkedIn
            </a>
            <a
              href="https://github.com/Arvinth16"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-[0.875rem] font-medium border transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-border-h)] hover:bg-[var(--color-accent-d)]"
              style={{ border: "1px solid var(--color-border)", color: "var(--color-t2)" }}
            >
              <GitHubIcon /> GitHub
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-[0.875rem] font-medium border transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-border-h)] hover:bg-[var(--color-accent-d)]"
              style={{ border: "1px solid var(--color-border)", color: "var(--color-t2)" }}
            >
              <DocumentIcon /> Resume
            </a>
          </motion.div>
        </div>

        {/* Right — heatmap */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="relative min-w-0 overflow-hidden"
        >
          {/* Amber ambient glow */}
          <div
            className="absolute inset-0 -z-10 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse 80% 70% at 50% 50%, rgba(245,158,11,0.09), transparent 70%)",
            }}
          />
          <AttentionHeatmap />
        </motion.div>
      </div>
    </section>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function DocumentIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  );
}
