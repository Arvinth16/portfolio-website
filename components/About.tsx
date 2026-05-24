"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const timeline = [
  {
    year: "2025–2026",
    org: "King's College London",
    badge: "Education",
    title: "MSc Data Science",
    detail:
      "Advanced ML, big data analytics, statistical modelling. Dissertation: LLM fine-tuning for large-scale IoT intrusion detection — 81.97% accuracy vs. 74% baseline on 720K+ records.",
  },
  {
    year: "Nov–Dec 2023",
    org: "Arus Info Pvt Ltd",
    badge: "Experience",
    title: "Data Analytics Intern · Bangalore",
    detail:
      "Automated 5+ reporting workflows in Power BI and Excel, cutting processing time by 30%. Python and VBA scripts reduced data entry by 40% across a 5-member analytics team.",
  },
  {
    year: "2021–2025",
    org: "VIT Vellore",
    badge: "Education",
    title: "B.Tech Computer Science & Engineering (IoT)",
    detail:
      "CGPA: 8.35/10.0. Foundation in AI/ML, neural networks, data systems, and IoT. Best Presenter Award at NTU Singapore, 2023.",
  },
];

const certs = [
  {
    org: "National University of Singapore",
    name: "AI-Powered Business Analytics",
    date: "Jul 2023",
  },
  {
    org: "Nanyang Technological University",
    name: "Introduction to Artificial Intelligence",
    date: "Mar 2023",
  },
  {
    org: "IBM",
    name: "Data Analytics Externship",
    date: "Dec 2022",
  },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      id="about"
      className="py-24"
      style={{ background: "var(--color-bg)" }}
    >
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="mb-14">
          <span
            className="block font-mono text-[0.7rem] uppercase tracking-[0.12em] mb-3"
            style={{ color: "var(--color-accent)" }}
          >
            Background
          </span>
          <h2
            className="font-heading font-bold leading-[1.08] tracking-[-1.5px]"
            style={{
              fontSize: "clamp(1.9rem, 3.2vw, 2.8rem)",
              color: "var(--color-t1)",
            }}
          >
            The journey
          </h2>
        </div>

        {/* Timeline */}
        <div ref={ref} className="relative flex flex-col mb-14 max-w-[880px]">
          {/* Vertical line — desktop only */}
          <div
            className="absolute left-[116px] top-3 bottom-3 w-px hidden md:block"
            style={{
              background:
                "linear-gradient(to bottom, var(--color-accent), rgba(99,102,241,0.1), transparent)",
            }}
          />

          {timeline.map(({ year, org, badge, title, detail }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: i * 0.12,
                duration: 0.65,
                ease: [0.16, 1, 0.3, 1] as [number,number,number,number],
              }}
              className="grid pb-11 last:pb-0 items-start"
              style={{ gridTemplateColumns: "120px 20px 1fr", gap: "20px" }}
            >
              <div className="pt-1 hidden md:block">
                <p
                  className="font-mono text-[0.68rem] mb-1 leading-snug"
                  style={{ color: "var(--color-accent)" }}
                >
                  {year}
                </p>
                <p
                  className="font-mono text-[0.62rem] leading-snug"
                  style={{ color: "var(--color-t4)" }}
                >
                  {org}
                </p>
              </div>
              <div
                className="w-2.5 h-2.5 rounded-full mt-[7px] flex-shrink-0 hidden md:block"
                style={{
                  background: "var(--color-accent)",
                  boxShadow: "0 0 12px rgba(99,102,241,0.6)",
                }}
              />
              <div className="md:col-start-3">
                <div className="md:hidden mb-2">
                  <p
                    className="font-mono text-[0.68rem] mb-0.5"
                    style={{ color: "var(--color-accent)" }}
                  >
                    {year}
                  </p>
                  <p
                    className="font-mono text-[0.62rem]"
                    style={{ color: "var(--color-t4)" }}
                  >
                    {org}
                  </p>
                </div>
                <span
                  className="inline-block px-2.5 py-0.5 rounded-full border font-mono text-[0.62rem] mb-2 tracking-wide"
                  style={{
                    border: "1px solid var(--color-border)",
                    color: "var(--color-t3)",
                  }}
                >
                  {badge}
                </span>
                <h4
                  className="font-heading font-semibold text-[0.97rem] mb-2 tracking-tight"
                  style={{ color: "var(--color-t1)" }}
                >
                  {title}
                </h4>
                <p
                  className="text-[0.87rem] leading-[1.7]"
                  style={{ color: "var(--color-t2)" }}
                >
                  {detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certs */}
        <div className="grid md:grid-cols-3 gap-4">
          {certs.map(({ org, name, date }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: 0.4 + i * 0.08,
                duration: 0.55,
                ease: [0.16, 1, 0.3, 1] as [number,number,number,number],
              }}
              className="rounded-xl p-5 border transition-colors duration-200 hover:border-[var(--color-border-h)]"
              style={{
                border: "1px solid var(--color-border)",
              }}
            >
              <p
                className="font-mono text-[0.67rem] mb-1.5"
                style={{ color: "var(--color-accent)" }}
              >
                {org}
              </p>
              <p
                className="font-semibold text-[0.85rem] mb-1.5"
                style={{ color: "var(--color-t1)" }}
              >
                {name}
              </p>
              <p
                className="font-mono text-[0.67rem]"
                style={{ color: "var(--color-t3)" }}
              >
                {date}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
