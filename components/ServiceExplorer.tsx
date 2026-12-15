"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  ChartNoAxesCombined,
  Magnet,
  Megaphone,
  PenTool,
  Plus,
  Share2,
  ShoppingBag,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/data/services";

const ICONS: Record<string, LucideIcon> = {
  ChartNoAxesCombined,
  Megaphone,
  Magnet,
  Share2,
  CalendarDays,
  PenTool,
  Users,
  ShoppingBag,
  Workflow,
};

const EASE = [0.22, 0.61, 0.36, 1] as const;

export default function ServiceExplorer() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="svc-list">
      {services.map((s, i) => {
        const open = i === openIdx;
        const Icon = ICONS[s.icon] ?? ChartNoAxesCombined;
        return (
          <div className={`svc ${open ? "is-open" : ""}`} key={s.id}>
            <button
              type="button"
              className="svc-btn"
              aria-expanded={open}
              aria-controls={`svc-panel-${s.id}`}
              onClick={() => setOpenIdx(open ? -1 : i)}
            >
              <span className="num">{s.num}</span>
              <span className="title">{s.title}</span>
              <span className="plus" aria-hidden="true">
                <Plus size={15} strokeWidth={1.6} />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={`svc-panel-${s.id}`}
                  className="svc-body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <div className="svc-body-in">
                    <div>
                      <p>{s.description}</p>
                      <ul className="svc-tags" aria-label="Typical deliverables">
                        {s.deliverables.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                      {s.proof ? (
                        s.proof.slug ? (
                          <Link href={`/work/${s.proof.slug}`} className="arrow-link svc-proof">
                            Proof: {s.proof.label}
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </Link>
                        ) : (
                          <span className="svc-proof-text">{s.proof.label}</span>
                        )
                      ) : null}
                    </div>
                    <div className="svc-icon" aria-hidden="true">
                      <Icon size={46} strokeWidth={1.2} />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
