"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { SocialBrand } from "@/data/social";

type Props = {
  brands: SocialBrand[];
  groups: string[];
  totals: { brands: number; followersLabel: string; captured: string };
};

const EASE = [0.22, 0.61, 0.36, 1] as const;

export default function SocialDirectory({ brands, groups, totals }: Props) {
  const [filter, setFilter] = useState("All");
  const reduce = useReducedMotion();
  const list = filter === "All" ? brands : brands.filter((b) => b.group === filter);

  return (
    <>
      <div className="social-sum">
        <span>
          <b>{totals.brands}</b> brand profiles
        </span>
        <span>
          <b>{totals.followersLabel}</b> combined followers
        </span>
        <span>
          Snapshot · <b>{totals.captured}</b>
        </span>
      </div>

      <div className="social-top">
        <div className="filter-bar" role="group" aria-label="Filter brands by industry">
          {groups.map((g) => (
            <button
              key={g}
              type="button"
              className={`filter ${filter === g ? "is-active" : ""}`}
              aria-pressed={filter === g}
              onClick={() => setFilter(g)}
            >
              {g}
            </button>
          ))}
        </div>
        <p className="label" style={{ color: "var(--muted-l)" }} aria-live="polite">
          Showing {list.length} of {brands.length}
        </p>
      </div>

      <div className="social-grid">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((b) => (
            <motion.article
              key={b.slug}
              layout
              className={`social-card ${filter === "All" && b.featured ? "is-featured" : ""}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
            >
              <div className="sc-top">
                <span className="sc-mono" aria-hidden="true">
                  {b.monogram}
                </span>
                <div className="sc-fol">
                  <b>{b.followersLabel}</b>
                  <span>followers</span>
                </div>
              </div>

              <div className="sc-body">
                <h3 className="sc-brand">{b.brand}</h3>
                <p className="sc-handle">
                  {b.handle} · {b.industry}
                </p>
                <p className="sc-about">{b.about}</p>
                {b.outcome ? <p className="sc-outcome">{b.outcome}</p> : null}
              </div>

              <div className="sc-foot">
                <ul className="sc-scope" aria-label="Scope of work">
                  {b.scope.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <a
                  className="sc-link"
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${b.brand} on Instagram (opens in a new tab)`}
                >
                  View Instagram profile
                  <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
