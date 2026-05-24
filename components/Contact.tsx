"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const contactLinks = [
  {
    title: "Email",
    value: "arvinthsrinivas@gmail.com",
    href: "mailto:arvinthsrinivas@gmail.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    title: "LinkedIn",
    value: "linkedin.com/in/arvinthsrinivas",
    href: "https://www.linkedin.com/in/arvinthsrinivas",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    title: "GitHub",
    value: "github.com/Arvinth16",
    href: "https://github.com/Arvinth16",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="contact" className="py-24" style={{ background: "var(--color-bg-1)" }}>
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="mb-12">
          <h2
            className="font-heading font-bold leading-[1.08] tracking-[-1.5px]"
            style={{
              fontSize: "clamp(1.9rem, 3.2vw, 2.8rem)",
              color: "var(--color-t1)",
            }}
          >
            Let&apos;s talk
          </h2>
        </div>

        <div ref={ref} className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p
              className="text-[1rem] mb-8 max-w-[440px] leading-[1.75]"
              style={{ color: "var(--color-t2)" }}
            >
              Looking for London-based AI/ML/Data roles starting mid-2026. If you have a role or want to connect, reach out directly.
            </p>

            {/* Prominent email CTA — above the link list */}
            <a
              href="mailto:arvinthsrinivas@gmail.com"
              className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl font-heading font-semibold text-[0.9rem] mb-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(245,158,11,0.25)]"
              style={{
                background: "var(--color-accent)",
                color: "#000",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              arvinthsrinivas@gmail.com
            </a>

            <div className="flex flex-col gap-2.5">
              {contactLinks.map(({ title, value, href, icon }) => (
                <a
                  key={title}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className="flex items-center gap-4 px-4 py-3.5 rounded-xl border transition-all duration-200 hover:border-[var(--color-border-h)] hover:bg-[var(--color-accent-d)] hover:translate-x-1"
                  style={{
                    border: "1px solid var(--color-border)",
                    color: "var(--color-t1)",
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 border"
                    style={{
                      background: "rgba(245,158,11,0.08)",
                      border: "1px solid rgba(245,158,11,0.18)",
                      color: "var(--color-accent)",
                    }}
                  >
                    {icon}
                  </div>
                  <div>
                    <p className="text-[0.8rem] font-semibold mb-0.5" style={{ color: "var(--color-t1)" }}>
                      {title}
                    </p>
                    <p className="font-mono text-[0.75rem]" style={{ color: "var(--color-t3)" }}>
                      {value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Visa card — amber-tinted */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="relative rounded-[var(--radius-lg)] p-8 overflow-hidden border"
              style={{
                background: "linear-gradient(135deg, #0C0902 0%, #1A1000 100%)",
                border: "1px solid rgba(245,158,11,0.35)",
              }}
            >
              {/* Glow orbs */}
              <div
                className="absolute top-[-40px] right-[-40px] w-52 h-52 rounded-full pointer-events-none"
                style={{
                  background: "radial-gradient(circle, rgba(245,158,11,0.12), transparent 70%)",
                }}
              />
              <div
                className="absolute bottom-[-24px] left-[-24px] w-36 h-36 rounded-full pointer-events-none"
                style={{
                  background: "radial-gradient(circle, rgba(245,158,11,0.06), transparent 70%)",
                }}
              />

              <div className="relative z-10">
                <p
                  className="font-mono text-[0.62rem] uppercase tracking-[0.15em] mb-4"
                  style={{ color: "rgba(245,158,11,0.5)" }}
                >
                  Availability
                </p>
                <p
                  className="font-heading font-bold text-[1.5rem] leading-[1.2] mb-4 tracking-tight"
                  style={{ color: "var(--color-t1)" }}
                >
                  UK-based
                  <br />
                  <span style={{ color: "var(--color-accent)" }}>No sponsorship required</span>
                </p>
                <p
                  className="text-[0.83rem] leading-[1.6] mb-4 pl-3 border-l-2"
                  style={{
                    color: "var(--color-t2)",
                    borderColor: "var(--color-accent)",
                  }}
                >
                  Graduate Route visa from September 2026. 2 years full-time work rights. No cost or paperwork for the employer.
                </p>
                <p className="font-mono text-[0.68rem]" style={{ color: "var(--color-t4)" }}>
                  Currently: MSc Data Science &middot; King&apos;s College London &middot; London, UK
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
