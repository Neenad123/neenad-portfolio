"use client";

import { useMemo, useState } from "react";
import SectionHead from "@/components/SectionHead";
import ScreenshotGallery from "@/components/ScreenshotGallery";
import { CREATIVE_CATEGORIES, creatives, showCreatives } from "@/data/creatives";

/**
 * Hidden while data/creatives.ts is empty. Drop files into /public/creatives,
 * list them in data/creatives.ts and the gallery appears with category filters.
 */
export default function Creatives() {
  const [cat, setCat] = useState<string>("All");
  const categories = useMemo(
    () => ["All", ...CREATIVE_CATEGORIES.filter((c) => creatives.some((x) => x.category === c))],
    []
  );
  const list = cat === "All" ? creatives : creatives.filter((c) => c.category === cat);

  if (!showCreatives) return null;

  return (
    <section className="sec paper" id="creatives" aria-label="Creative showcase">
      <div className="wrap">
        <SectionHead
          num="—"
          label="Creative showcase"
          title={
            <>
              Ads and design, <em>in the wild.</em>
            </>
          }
          lede="Performance ad creatives, social designs and campaign graphics. Click any piece to open it full size."
        />

        <div className="filter-bar" role="group" aria-label="Filter creatives by category" style={{ marginBottom: "1.6rem" }}>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className={`filter ${cat === c ? "is-active" : ""}`}
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <ScreenshotGallery
          masonry
          shots={list.map((c) => ({
            src: c.src,
            alt: c.title,
            caption: `${c.category}${c.brand ? ` · ${c.brand}` : ""} — ${c.title}`,
            width: c.width,
            height: c.height,
          }))}
        />
      </div>
    </section>
  );
}
