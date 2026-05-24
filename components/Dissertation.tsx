"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const shapFeatures = [
  { name: "Protocol type", value: 0.847, pct: "84.7%" },
  { name: "Duration", value: 0.723, pct: "72.3%" },
  { name: "Source bytes", value: 0.691, pct: "69.1%" },
  { name: "Service", value: 0.634, pct: "63.4%" },
  { name: "TCP flag", value: 0.612, pct: "61.2%" },
  { name: "Destination bytes", value: 0.578, pct: "57.8%" },
  { name: "Land flag", value: 0.541, pct: "54.1%" },
  { name: "Wrong fragments", value: 0.498, pct: "49.8%" },
];

const metrics = [
  {
    num: "81.97%",
    name: "Accuracy",
    detail: "vs. 74% XGBoost baseline — 34 classes",
  },
  {
    num: "63.33%",
    name: "Macro F1",
    detail: "SMOTE-balanced rare attack classes",
  },
  {
    num: "720K+",
    name: "Records",
    detail: "Parser-free NLP on tabular network flows",
  },
  {
    num: "Top 20",
    name: "SHAP features",
    detail: "Every prediction explained, not just ranked",
  },
];

const techStack = [
  "PyTorch",
  "HuggingFace",
  "DistilBERT",
  "SHAP",
  "XGBoost",
  "SMOTE",
  "Scikit-learn",
];

export default function Dissertation() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      id="dissertation"
      className="relative py-24 overflow-hidden"
      style={{ background: "var(--color-bg-1)" }}
    >
      {/* Grid bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(99,102,241,0.022) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.022) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative max-w-[1100px] mx-auto px-6">
        <div className="mb-12">
          <span
            className="block font-mono text-[0.7rem] uppercase tracking-[0.12em] mb-3"
            style={{ color: "var(--color-accent)" }}
          >
            MSc Dissertation &middot; 2025&ndash;2026
          </span>
          <h2
            className="font-heading font-bold leading-[1.08] tracking-[-1.5px] mb-4"
            style={{
              fontSize: "clamp(1.9rem, 3.2vw, 2.8rem)",
              color: "var(--color-t1)",
            }}
          >
            LLM Fine-Tuning for
            <br />
            IoT Intrusion Detection
          </h2>
          <p
            className="text-[1rem] max-w-[580px] leading-[1.75]"
            style={{ color: "var(--color-t2)" }}
          >
            DistilBERT fine-tuned on 720,927 network flow records &mdash; a
            novel parser-free approach that treats tabular security data as
            natural language. Chose DistilBERT over BERT-base for 40% inference
            speedup with only a 3% accuracy tradeoff. SHAP explainability layer
            explains every prediction.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 items-start">
          {/* SHAP Chart */}
          <div
            className="rounded-[var(--radius-lg)] p-8 border"
            style={{
              background: "var(--color-bg-2)",
              border: "1px solid var(--color-border)",
            }}
          >
            <p
              className="font-heading font-semibold text-[1.05rem] mb-1"
              style={{ color: "var(--color-t1)" }}
            >
              SHAP Feature Importance
            </p>
            <p
              className="font-mono text-[0.72rem] mb-7"
              style={{ color: "var(--color-t3)" }}
            >
              Top drivers of attack classification predictions
            </p>

            <div ref={ref} className="flex flex-col gap-3.5">
              {shapFeatures.map(({ name, value, pct }, i) => (
                <div
                  key={name}
                  className="grid gap-3 items-center"
                  style={{ gridTemplateColumns: "130px 1fr 48px" }}
                >
                  <span
                    className="font-mono text-[0.75rem]"
                    style={{ color: "var(--color-t2)" }}
                  >
                    {name}
                  </span>
                  <div
                    className="h-[6px] rounded-full overflow-hidden"
                    style={{ background: "rgba(255,255,255,0.05)" }}
                  >
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        background:
                          "linear-gradient(90deg, var(--color-accent), #a5b4fc)",
                      }}
                      initial={{ width: 0 }}
                      animate={inView ? { width: pct } : { width: 0 }}
                      transition={{
                        delay: i * 0.09,
                        duration: 1.1,
                        ease: [0.16, 1, 0.3, 1] as [number,number,number,number],
                      }}
                    />
                  </div>
                  <span
                    className="font-mono text-[0.7rem] text-right"
                    style={{ color: "var(--color-accent)" }}
                  >
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Metrics */}
          <div className="flex flex-col gap-3.5">
            {metrics.map(({ num, name, detail }) => (
              <div
                key={name}
                className="rounded-[var(--radius-sm)] px-5 py-4 border transition-colors duration-200 hover:border-[var(--color-border-h)]"
                style={{
                  background: "var(--color-bg-2)",
                  border: "1px solid var(--color-border)",
                }}
              >
                <p
                  className="font-heading font-bold text-[1.7rem] leading-none mb-1 tracking-tight"
                  style={{ color: "var(--color-accent)" }}
                >
                  {num}
                </p>
                <p
                  className="font-semibold text-[0.85rem] mb-0.5"
                  style={{ color: "var(--color-t1)" }}
                >
                  {name}
                </p>
                <p
                  className="font-mono text-[0.7rem]"
                  style={{ color: "var(--color-t3)" }}
                >
                  {detail}
                </p>
              </div>
            ))}

            <div
              className="rounded-[var(--radius-sm)] px-5 py-4 border"
              style={{
                background: "var(--color-bg-2)",
                border: "1px solid var(--color-border)",
              }}
            >
              <p
                className="font-mono text-[0.67rem] uppercase tracking-widest mb-3"
                style={{ color: "var(--color-t3)" }}
              >
                Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {techStack.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-md font-mono text-[0.7rem] border"
                    style={{
                      background: "var(--color-accent-d)",
                      border: "1px solid rgba(99,102,241,0.2)",
                      color: "var(--color-accent)",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
