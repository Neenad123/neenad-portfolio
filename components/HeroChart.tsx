"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { heroChart } from "@/data/stats";

const W = 320;
const H = 104;
const BASE = 94;
const TOP = 20;
const BAR_W = 22;
const GAP = (W - heroChart.bars.length * BAR_W) / (heroChart.bars.length - 1);
const CPL_MIN = 30;
const CPL_MAX = 160;

export default function HeroChart() {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setMounted(true), 380);
    return () => window.clearTimeout(t);
  }, []);

  const bars = heroChart.bars;
  const activeIndex = hover ?? 0;
  const active = bars[activeIndex];
  const grown = mounted || reduce;

  return (
    <div className="minichart">
      <div className="minichart-head">
        <b>Cost per lead by campaign</b>
        <span>{bars.length} campaigns</span>
      </div>
      <svg
        className="minsvg"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Bar chart of cost per lead across nine Bharat Furnitures campaigns, from ₹48.29 to ₹148.35"
      >
        {bars.map((b, i) => {
          const bh = Math.max(9, ((b.cpl - CPL_MIN) / (CPL_MAX - CPL_MIN)) * (BASE - TOP));
          const x = i * (BAR_W + GAP);
          const y = BASE - bh;
          const isOn = i === activeIndex;
          return (
            <g
              key={b.short}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            >
              <rect
                className={`bar ${isOn ? "is-on" : ""}`}
                x={x}
                y={y}
                width={BAR_W}
                height={bh}
                style={{
                  transformOrigin: `${x + BAR_W / 2}px ${BASE}px`,
                  transform: `scaleY(${grown ? 1 : 0})`,
                  transition: `transform 0.9s cubic-bezier(0.22,0.61,0.36,1) ${i * 55}ms, fill 0.25s`,
                }}
              />
              <title>{`${b.label}: ₹${b.cpl.toFixed(2)} per lead · ${b.leads.toLocaleString("en-IN")} leads`}</title>
            </g>
          );
        })}
        <line x1="0" y1={BASE} x2={W} y2={BASE} stroke="rgba(242,239,231,0.16)" strokeWidth="1" />
      </svg>
      <div className="minichart-readout" aria-live="polite">
        <span>
          {active.label} · {active.leads.toLocaleString("en-IN")} leads
        </span>
        <b>₹{active.cpl.toFixed(2)}</b>
      </div>
    </div>
  );
}
