"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const groups = [
  {
    label: "ML & AI",
    tools: [
      { name: "PyTorch", tier: 1 },
      { name: "HuggingFace Transformers", tier: 1 },
      { name: "XGBoost", tier: 1 },
      { name: "LightGBM", tier: 1 },
      { name: "TensorFlow", tier: 2 },
      { name: "Scikit-learn", tier: 2 },
      { name: "SHAP", tier: 2 },
      { name: "LangChain", tier: 2 },
      { name: "RAG", tier: 2 },
      { name: "OpenAI API", tier: 2 },
    ],
  },
  {
    label: "Engineering",
    tools: [
      { name: "Python", tier: 1 },
      { name: "FastAPI", tier: 1 },
      { name: "Docker", tier: 1 },
      { name: "PostgreSQL", tier: 2 },
      { name: "REST APIs", tier: 2 },
      { name: "n8n", tier: 2 },
      { name: "MCP", tier: 2 },
      { name: "Git", tier: 2 },
    ],
  },
  {
    label: "Cloud & Data",
    tools: [
      { name: "Azure", tier: 1 },
      { name: "Azure ML", tier: 2 },
      { name: "AWS", tier: 2 },
      { name: "GCP", tier: 2 },
      { name: "Apache Spark", tier: 2 },
      { name: "SQL", tier: 2 },
      { name: "Power BI", tier: 2 },
      { name: "Pandas & NumPy", tier: 2 },
    ],
  },
];

export default function Stack() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      id="stack"
      className="py-24"
      style={{ background: "var(--color-bg-1)" }}
    >
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="mb-14">
          <span
            className="block font-mono text-[0.7rem] uppercase tracking-[0.12em] mb-3"
            style={{ color: "var(--color-accent)" }}
          >
            Technical Stack
          </span>
          <h2
            className="font-heading font-bold leading-[1.08] tracking-[-1.5px]"
            style={{
              fontSize: "clamp(1.9rem, 3.2vw, 2.8rem)",
              color: "var(--color-t1)",
            }}
          >
            What I work with
          </h2>
        </div>

        <div
          ref={ref}
          className="grid md:grid-cols-3 gap-10"
        >
          {groups.map(({ label, tools }, gi) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: gi * 0.1,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1] as [number,number,number,number],
              }}
            >
              <p
                className="font-mono text-[0.67rem] uppercase tracking-[0.12em] mb-4"
                style={{ color: "var(--color-t3)" }}
              >
                {label}
              </p>
              <div className="flex flex-wrap gap-2">
                {tools.map(({ name, tier }) => (
                  <span
                    key={name}
                    className="px-3 py-1.5 rounded-lg font-mono text-[0.75rem] border cursor-default transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-border-h)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent-d)]"
                    style={
                      tier === 1
                        ? {
                            background: "var(--color-accent-d)",
                            border: "1px solid rgba(99,102,241,0.25)",
                            color: "var(--color-accent)",
                          }
                        : {
                            background: "rgba(255,255,255,0.02)",
                            border: "1px solid var(--color-border)",
                            color: "var(--color-t3)",
                          }
                    }
                  >
                    {name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
