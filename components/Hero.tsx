"use client";

import { motion } from "framer-motion";
import type { Transition } from "framer-motion";
import AttentionHeatmap from "./AttentionHeatmap";
import AnimatedCounter from "./AnimatedCounter";

const stats = [
  { target: 720927, format: "comma" as const, label: "Training records" },
  { target: 34, format: "plain" as const, label: "Attack classes" },
  { target: 81, format: "percent" as const, label: "Classifier accuracy" },
  { target: 92, format: "percent" as const, label: "Real-time recognition" },
];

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
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(99,102,241,0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.035) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 100%)",
        }}
      />

      <div className="max-w-[1100px] mx-auto px-6 w-full grid md:grid-cols-2 gap-20 items-center py-16">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--color-border)] font-mono text-[0.72rem] text-[var(--color-t3)] mb-7 tracking-wide"
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0 animate-pulse"
              aria-hidden="true"
            />
            MSc Data Science &middot; King&apos;s College London &middot; 2026
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.08 }}
            className="font-heading font-bold leading-[1.04] tracking-[-2.5px] mb-5"
            style={{
              fontSize: "clamp(2.8rem, 5vw, 4.2rem)",
              color: "var(--color-t1)",
            }}
          >
            Arvinth<br />
            Srinivasa
            <span style={{ color: "var(--color-accent)" }}>sekar</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.16 }}
            className="text-[1.05rem] mb-2 max-w-[460px] leading-relaxed"
            style={{ color: "var(--color-t2)" }}
          >
            I build ML systems that ship to production &mdash; not just notebooks.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.24 }}
            className="font-mono text-[0.82rem] mb-8"
            style={{ color: "var(--color-accent)", opacity: 0.8 }}
          >
            Built and shipped 3 ML systems while completing MSc at King&apos;s.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.32 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 py-5 border-t border-b border-[var(--color-border)]"
          >
            {stats.map(({ target, format, label }) => (
              <div key={label}>
                <span
                  className="block font-heading font-bold text-[1.4rem] leading-tight tracking-tight"
                  style={{ color: "var(--color-accent)" }}
                >
                  <AnimatedCounter target={target} format={format} />
                </span>
                <span
                  className="block font-mono text-[0.68rem] mt-1 leading-snug"
                  style={{ color: "var(--color-t3)" }}
                >
                  {label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.40 }}
            className="flex flex-wrap gap-3"
          >
            <a
              href="#work"
              className="px-7 py-3 rounded-xl font-heading font-semibold text-[0.9rem] text-black transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(99,102,241,0.4)]"
              style={{ background: "var(--color-accent)" }}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              View my work
            </a>
            <a
              href="https://github.com/Arvinth16"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-[0.875rem] font-medium border transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-border-h)] hover:bg-[var(--color-accent-d)]"
              style={{
                border: "1px solid var(--color-border)",
                color: "var(--color-t2)",
              }}
            >
              <GitHubIcon />
              GitHub
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-[0.875rem] font-medium border transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-border-h)] hover:bg-[var(--color-accent-d)]"
              style={{
                border: "1px solid var(--color-border)",
                color: "var(--color-t2)",
              }}
            >
              <DocumentIcon />
              Resume
            </a>
          </motion.div>
        </div>

        {/* Right — Heatmap */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] }}
          className="relative"
        >
          <AttentionHeatmap />
        </motion.div>
      </div>
    </section>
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
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}
