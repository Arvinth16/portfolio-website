"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface PipelineNode {
  label: string;
  accent?: boolean;
}

interface ResultItem {
  num: string;
  desc: string;
}

interface Project {
  year: string;
  tag: string;
  title: string;
  problem: string;
  approach: string;
  tech: string[];
  results?: ResultItem[];
  pipeline?: PipelineNode[][];
  github?: string;
  demo?: string;
}

const projects: Project[] = [
  {
    year: "2026",
    tag: "Production ML",
    title: "Autonomous AI Stock Trading Engine",
    problem:
      "Single-model classifiers fail silently in volatile market regimes — high accuracy doesn't mean low drawdown.",
    approach:
      "Chose a weighted soft-vote ensemble (XGBoost, LightGBM, Logistic Regression) over a single model for signal stability across 34 technical and fundamental features. Added a Market Regime Classifier specifically to suppress signals during high-volatility periods, reducing false positives where raw accuracy metrics miss the problem. SHAP explainability on every prediction — no black-box decisions. Real-time VADER NLP sentiment via n8n feeds into the main signal stack. FastAPI for inference, PostgreSQL for backtests, Docker for portability.",
    tech: ["Python", "XGBoost", "LightGBM", "FastAPI", "PostgreSQL", "Docker", "n8n", "SHAP"],
    pipeline: [
      [
        { label: "Market Data" },
        { label: "Feature Eng." },
        { label: "XGB / LGB" },
        { label: "SHAP" },
        { label: "FastAPI" },
        { label: "Signals", accent: true },
      ],
      [
        { label: "News Feed" },
        { label: "VADER NLP" },
        { label: "n8n ↗" },
      ],
    ],
    github: "https://github.com/Arvinth16",
  },
  {
    year: "Dec 2023 – Apr 2024",
    tag: "Computer Vision · NLP",
    title: "Gesture & Voice Recognition System",
    problem:
      "Standard HCI tools fail accessibility users who can't use a keyboard or mouse reliably.",
    approach:
      "Led a 4-member team building a real-time gesture and voice control system. Dataset augmentation and noise-reduction preprocessing — not model-swapping — drove the 25% responsiveness gain. Combined OpenCV-based computer vision with NLP speech recognition for 50+ unique commands.",
    tech: ["Python", "TensorFlow", "OpenCV", "NLP", "Speech Recognition"],
    results: [
      { num: "92%", desc: "Real-time gesture accuracy" },
      { num: "+25%", desc: "Response via augmentation" },
      { num: "50+", desc: "Voice commands processed" },
    ],
    github: "https://github.com/Arvinth16",
  },
  {
    year: "2026",
    tag: "Agentic AI · Automation",
    title: "Agentic Job Hunter",
    problem:
      "Manually tracking 50+ employer portals across Greenhouse, Lever, Ashby, and Workday daily — plus cross-referencing the UK sponsor register — is unsustainable at job-search scale.",
    approach:
      "Built it for my own job search — then kept building. Runs at 9am daily via macOS launchd: Apify LinkedIn scraper + 50-employer career page scraper → ATS keyword extraction from job descriptions → UK sponsor register check across 125,000 entries → recruiter enrichment → openpyxl workbook with conditional formatting. Zero cost, no LLM required for the daily run. A real tool with a real daily user.",
    tech: ["Python", "BeautifulSoup", "Apify", "openpyxl", "macOS launchd"],
    results: [
      { num: "50+", desc: "Company pages scraped daily" },
      { num: "125K", desc: "UK sponsor register entries" },
      { num: "£0", desc: "Daily running cost" },
    ],
    github: "https://github.com/Arvinth16",
  },
];

const smallProjects = [
  {
    year: "Aug – Dec 2024",
    tag: "Healthcare ML",
    title: "Diabetes Risk ANN",
    description:
      "ANN achieving 87% prediction accuracy on 10,000+ patient records. Feature selection and normalisation pipelines improved over baseline by 15%.",
    tech: ["TensorFlow", "Scikit-learn"],
    github: "https://github.com/Arvinth16",
  },
  {
    year: "Dec 2024 – Mar 2025",
    tag: "Time Series",
    title: "Solar Forecasting Ensemble",
    description:
      "Stacking ensemble (GRNN, ENN, BPN) for solar power generation forecasting. 95% accuracy over 3 years of data; 18% improvement over single-model baselines.",
    tech: ["Python", "MATLAB"],
    github: "https://github.com/Arvinth16",
  },
  {
    year: "Nov 2024",
    tag: "Blockchain",
    title: "Blockchain Voting System",
    description:
      "Tamper-proof election prototype on Ethereum testnet. 20% transaction time reduction via smart contract optimisation. Presented at Tamil Nadu Government Academic Conference.",
    tech: ["Ethereum", "Smart Contracts"],
    github: "https://github.com/Arvinth16",
  },
];

function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-5%" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="relative rounded-[var(--radius-lg)] p-9 border transition-all duration-300 group overflow-hidden hover:-translate-y-[3px] hover:shadow-[0_16px_48px_rgba(0,0,0,0.5)]"
      style={{
        background: "var(--color-surface)",
        border: "1px solid var(--color-border)",
      }}
    >
      {/* Top accent line on hover */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: "linear-gradient(90deg, var(--color-accent), transparent)",
        }}
      />

      <div className="flex flex-wrap gap-3 items-center mb-4">
        <span
          className="font-mono text-[0.7rem]"
          style={{ color: "var(--color-t3)" }}
        >
          {project.year}
        </span>
        <span
          className="px-2.5 py-0.5 rounded-full font-mono text-[0.67rem] border"
          style={{
            border: "1px solid rgba(99,102,241,0.2)",
            color: "var(--color-accent)",
          }}
        >
          {project.tag}
        </span>
      </div>

      <h3
        className="font-heading font-semibold text-[1.3rem] mb-2 tracking-[-0.5px]"
        style={{ color: "var(--color-t1)" }}
      >
        {project.title}
      </h3>

      <p
        className="text-[0.83rem] font-mono mb-3 leading-relaxed"
        style={{ color: "var(--color-accent)", opacity: 0.7 }}
      >
        Problem: {project.problem}
      </p>

      <p
        className="text-[0.9rem] mb-6 leading-[1.75] max-w-[720px]"
        style={{ color: "var(--color-t2)" }}
      >
        {project.approach}
      </p>

      {/* Pipeline diagram */}
      {project.pipeline && (
        <div className="mb-5 flex flex-col gap-1.5">
          {project.pipeline.map((row, ri) => (
            <div key={ri} className="flex flex-wrap items-center gap-1">
              {row.map((node, ni) => (
                <span key={ni} className="flex items-center gap-1">
                  <span
                    className="px-2.5 py-1 rounded-md font-mono text-[0.7rem] border whitespace-nowrap"
                    style={
                      node.accent
                        ? {
                            border: "1px solid var(--color-accent)",
                            color: "var(--color-accent)",
                            background: "var(--color-accent-d)",
                          }
                        : {
                            border: "1px solid var(--color-border)",
                            color: "var(--color-t2)",
                            background: "rgba(255,255,255,0.02)",
                          }
                    }
                  >
                    {node.label}
                  </span>
                  {ni < row.length - 1 && (
                    <span
                      className="text-[0.75rem]"
                      style={{ color: "var(--color-t4)" }}
                    >
                      →
                    </span>
                  )}
                </span>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Results grid */}
      {project.results && (
        <div
          className="grid grid-cols-3 gap-4 rounded-xl p-5 mb-5 border"
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid var(--color-border)",
          }}
        >
          {project.results.map(({ num, desc }) => (
            <div key={desc}>
              <span
                className="block font-heading font-bold text-[1.4rem] leading-tight"
                style={{ color: "var(--color-accent)" }}
              >
                {num}
              </span>
              <span
                className="block font-mono text-[0.67rem] mt-1 leading-snug"
                style={{ color: "var(--color-t3)" }}
              >
                {desc}
              </span>
            </div>
          ))}
        </div>
      )}

      <div
        className="flex flex-wrap gap-2 pt-4 border-t"
        style={{ borderColor: "var(--color-border)" }}
      >
        {project.tech.map((t) => (
          <span
            key={t}
            className="px-2.5 py-1 rounded-md font-mono text-[0.68rem] border"
            style={{
              background: "rgba(255,255,255,0.025)",
              border: "1px solid var(--color-border)",
              color: "var(--color-t3)",
            }}
          >
            {t}
          </span>
        ))}
        <div className="flex gap-2 ml-auto">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md font-mono text-[0.68rem] border transition-all hover:border-[var(--color-border-h)] hover:text-[var(--color-accent)]"
              style={{
                border: "1px solid var(--color-border)",
                color: "var(--color-t2)",
              }}
            >
              Live demo ↗
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md font-mono text-[0.68rem] border transition-all hover:border-[var(--color-border-h)] hover:text-[var(--color-accent)]"
              style={{
                border: "1px solid var(--color-border)",
                color: "var(--color-t2)",
              }}
            >
              GitHub ↗
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section
      id="work"
      className="py-24"
      style={{ background: "var(--color-bg)" }}
    >
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="mb-14">
          <span
            className="block font-mono text-[0.7rem] uppercase tracking-[0.12em] mb-3"
            style={{ color: "var(--color-accent)" }}
          >
            Projects
          </span>
          <h2
            className="font-heading font-bold leading-[1.08] tracking-[-1.5px]"
            style={{
              fontSize: "clamp(1.9rem, 3.2vw, 2.8rem)",
              color: "var(--color-t1)",
            }}
          >
            Things I&apos;ve built
          </h2>
        </div>

        <div className="flex flex-col gap-4 mb-4">
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>

        {/* Small grid */}
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          {smallProjects.map((p, i) => {
            const ref = useRef<HTMLDivElement>(null);
            const inView = useInView(ref, { once: true, margin: "-5%" });
            return (
              <motion.div
                key={p.title}
                ref={ref}
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: i * 0.08,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1] as [number,number,number,number],
                }}
                className="rounded-[var(--radius-lg)] p-6 border transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[0_12px_36px_rgba(0,0,0,0.4)] hover:border-[var(--color-border-h)]"
                style={{
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                }}
              >
                <div className="flex gap-2 items-center mb-3 flex-wrap">
                  <span
                    className="font-mono text-[0.67rem]"
                    style={{ color: "var(--color-t3)" }}
                  >
                    {p.year}
                  </span>
                  <span
                    className="px-2.5 py-0.5 rounded-full font-mono text-[0.64rem] border"
                    style={{
                      border: "1px solid rgba(99,102,241,0.2)",
                      color: "var(--color-accent)",
                    }}
                  >
                    {p.tag}
                  </span>
                </div>
                <h4
                  className="font-heading font-semibold text-[0.95rem] mb-2 tracking-tight"
                  style={{ color: "var(--color-t1)" }}
                >
                  {p.title}
                </h4>
                <p
                  className="text-[0.83rem] leading-[1.65] mb-4"
                  style={{ color: "var(--color-t2)" }}
                >
                  {p.description}
                </p>
                <div
                  className="flex flex-wrap gap-1.5 pt-3 border-t"
                  style={{ borderColor: "var(--color-border)" }}
                >
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-md font-mono text-[0.65rem] border"
                      style={{
                        background: "rgba(255,255,255,0.025)",
                        border: "1px solid var(--color-border)",
                        color: "var(--color-t3)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
