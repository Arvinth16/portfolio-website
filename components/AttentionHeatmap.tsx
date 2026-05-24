"use client";

import { useEffect, useRef } from "react";

interface Cell {
  r: number;
  g: number;
  b: number;
  a: number;
  opacity: number;
}

function buildCells(rows = 8, cols = 12): Cell[] {
  const cells: Cell[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const diagProx = 1 - Math.abs(r - (c * rows) / cols) / rows;
      const firstTok = c === 0 ? 0.55 : 0;
      const lastTok = c === cols - 1 ? 0.35 : 0;
      const noise = Math.random() * 0.28;
      const v = Math.min(1, Math.max(0, diagProx * 0.68 + firstTok + lastTok + noise));
      cells.push({
        r: Math.round(15 + v * 90),
        g: Math.round(15 + v * 85),
        b: Math.round(35 + v * 220),
        a: 0.12 + v * 0.88,
        opacity: 0.2 + v * 0.8,
      });
    }
  }
  return cells;
}

export default function AttentionHeatmap() {
  const cells = useRef<Cell[]>([]);
  if (cells.current.length === 0) {
    cells.current = buildCells();
  }

  return (
    <div className="relative">
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 120% 100% at 50% 50%, rgba(99,102,241,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10">
        <div
          className="font-mono text-[0.68rem] mb-3 tracking-widest uppercase"
          style={{ color: "var(--color-t3)" }}
        >
          DistilBERT Attention Weights &middot; Layer 6 &middot; Head 4
        </div>

        <div
          className="grid gap-[3px]"
          style={{ gridTemplateColumns: "repeat(12, 1fr)" }}
          role="img"
          aria-label="DistilBERT attention weight heatmap"
        >
          {cells.current.map((cell, i) => (
            <div
              key={i}
              className="aspect-square rounded-[3px] transition-transform duration-150 hover:scale-[1.3]"
              style={{
                background: `rgba(${cell.r},${cell.g},${cell.b},${cell.a})`,
                opacity: cell.opacity,
              }}
            />
          ))}
        </div>

        <div
          className="font-mono text-[0.62rem] mt-3 leading-relaxed"
          style={{ color: "var(--color-t4)" }}
        >
          IoT Intrusion Detection &middot; 720,927 network flows &middot; 34 attack classes
        </div>

        {/* Axis labels */}
        <div className="flex justify-between mt-2">
          <span
            className="font-mono text-[0.55rem]"
            style={{ color: "var(--color-t4)" }}
          >
            Token position →
          </span>
          <span
            className="font-mono text-[0.55rem]"
            style={{ color: "var(--color-accent)", opacity: 0.5 }}
          >
            High attention
          </span>
        </div>
      </div>
    </div>
  );
}
