"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ProcessStep } from "@/data/services";

const EASE = [0.22, 0.61, 0.36, 1] as const;

export default function ProcessSteps({ steps }: { steps: ProcessStep[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = steps[active];

  return (
    <>
      <div className="process-rail" role="group" aria-label="Working process">
        {steps.map((s, i) => (
          <button
            key={s.num}
            type="button"
            className={`pstep ${i === active ? "is-active" : ""}`}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <span className="n">{s.num}</span>
            <span className="t" style={{ display: "block" }}>
              {s.title}
            </span>
            <span className="d" style={{ display: "block" }}>
              {s.text}
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={current.num}
          className="process-out"
          initial={{ opacity: 0, y: reduce ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduce ? 0 : -6 }}
          transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
          aria-live="polite"
        >
          <span className="k">
            On the table · {current.num} {current.title}
          </span>
          {current.outputs.map((o) => (
            <span className="process-chip" key={o}>
              {o}
            </span>
          ))}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
