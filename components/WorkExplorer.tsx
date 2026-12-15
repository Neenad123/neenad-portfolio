"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export type WorkItem = {
  slug: string;
  index: string;
  brand: string;
  industry: string;
  period: string;
  thesis: string;
  summary: string;
  image: string;
  imageAlt: string;
  metrics: { value: string; label: string }[];
};

const EASE = [0.22, 0.61, 0.36, 1] as const;

export default function WorkExplorer({ items }: { items: WorkItem[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = items[active];

  const move = (dir: number) => {
    const next = (active + dir + items.length) % items.length;
    setActive(next);
    requestAnimationFrame(() => {
      document.getElementById(`wt-${items[next].slug}`)?.focus();
    });
  };

  return (
    <div className="explorer">
      <div className="work-tabs" role="tablist" aria-label="Case files" aria-orientation="vertical">
        {items.map((it, i) => (
          <button
            key={it.slug}
            type="button"
            role="tab"
            id={`wt-${it.slug}`}
            aria-selected={i === active}
            aria-controls="work-preview"
            tabIndex={i === active ? 0 : -1}
            className={`work-tab ${i === active ? "is-active" : ""}`}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                e.preventDefault();
                move(1);
              } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                e.preventDefault();
                move(-1);
              }
            }}
          >
            <span className="n">{it.index}</span>
            <span className="t">{it.brand}</span>
            <span className="ind">{it.industry}</span>
            <ArrowUpRight className="arrow" size={18} strokeWidth={1.6} aria-hidden="true" />
          </button>
        ))}
      </div>

      <div
        className="work-preview"
        id="work-preview"
        role="tabpanel"
        aria-labelledby={`wt-${current.slug}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.slug}
            initial={{ opacity: 0, y: reduce ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -8 }}
            transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
          >
            <Link
              href={`/work/${current.slug}`}
              className="work-shot"
              aria-label={`Open the ${current.brand} case file`}
            >
              <Image
                src={current.image}
                alt={current.imageAlt}
                fill
                sizes="(max-width: 1023px) 100vw, 55vw"
                style={{ objectFit: "cover", objectPosition: "left top" }}
              />
              <span className="shot-tag">
                <span
                  className="dot"
                  style={{ animation: "none", boxShadow: "none" }}
                  aria-hidden="true"
                />
                Ads Manager · unedited
              </span>
            </Link>

            <div className="work-preview-body">
              <div className="work-preview-meta">
                <span>
                  {current.index} — {current.industry}
                </span>
                <span>{current.period}</span>
              </div>
              <h3>{current.brand}</h3>
              <p className="thesis">{current.thesis}</p>
              <p className="sum">{current.summary}</p>

              <div className="work-mini-metrics">
                {current.metrics.slice(0, 3).map((m) => (
                  <div key={m.label}>
                    <div className="v">{m.value}</div>
                    <div className="l">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="work-preview-cta">
                <Link href={`/work/${current.slug}`} className="btn btn-signal btn-sm">
                  Open case file
                  <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </Link>
                <Link href="/work" className="arrow-link">
                  All {items.length} case files
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
