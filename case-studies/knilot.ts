import type { CaseStudy } from "./types";

export const knilot: CaseStudy = {
  slug: "knilot",
  index: "03",
  brand: "Knilot",
  industry: "Home furnishings · D2C ecommerce",
  period: "Jan – Jun 2026",
  account: "Meta Ads Manager · 'Knilot Shopdeck'",
  theme: "Ecommerce · Sales · Retargeting",
  tags: ["Meta Ads", "Ecommerce", "Retargeting", "ROAS"],
  thesis: "₹65,751 in ad spend returned ₹95,945 in tracked purchases — 1.46× ROAS, with one product ad set at 7.10×.",
  summary:
    "A D2C soft-furnishings store split into three clear jobs — retargeting, new-customer acquisition and a single-product push — with the funnel measured down to landing-page views.",
  objective:
    "Generate online purchases for a sustainable soft-furnishings brand, and find out which products and audiences could carry the account beyond break-even.",
  challenge:
    "An early-stage D2C store with a small pixel and modest purchase volume. Every rupee had two jobs: bring back people who had already browsed, and find new buyers across a catalogue wide enough to distract a first-time visitor. The account needed a structure that made the winner obvious.",
  strategy: [
    "Split the account into three clear jobs: retargeting with add-to-cart intent, a new-sales campaign testing fresh creative variants, and a single-product 'Chair Pads' sales campaign.",
    "Run retargeting under campaign budget optimisation (CBO) so Meta could weight spend toward the warmest audiences.",
    "Measure past the click — CTR, CPC, landing-page views, purchase value and ROAS — not just cost per purchase.",
  ],
  execution: [
    "Launched the retargeting campaign on 28 May 2026 and the new-sales campaign with multiple creative variants.",
    "Kept the 'Chair Pads | C2 - Sales' campaign live from 1 May 2026 as the product-led sales bet.",
    "Tracked 20 campaigns in the window, with spend concentrated in the three campaigns that were switched on.",
  ],
  optimization: [
    "Read the funnel: 563 link clicks produced 448 landing-page views (79.6%), at a blended CPC of ₹116.79.",
    "Compared ROAS by ad set: Chair Pads 7.10× on ₹5,972.67, retargeting 0.87× on ₹28,528.78 and the new-sales test 0.92× on ₹31,449.88 — the product-specific bet earned the next rupee.",
    "Judged the account on purchase value (₹95,945.26) against spend rather than clicks; blended ROAS landed at 1.46×.",
  ],
  metrics: [
    { value: "₹65,751.33", label: "Ad spend", note: "20 campaigns" },
    { value: "₹95,945.26", label: "Purchase value", note: "Tracked in the pixel" },
    { value: "1.46×", label: "Blended ROAS", note: "Value ÷ spend" },
    { value: "7.10×", label: "Best ad set ROAS", note: "Chair Pads · ₹5,972.67 spend" },
  ],
  results: {
    caption: "Three active ad sets — purchases, spend and ROAS from the first view; clicks and values from the second",
    columns: ["Ad set", "Website purchases", "Spend", "ROAS", "Clicks → landing views", "Purchase value"],
    rows: [
      ["CBO | Retargeting | Knilot | ATC | 28/05/2026", "3", "₹28,528.78", "0.87×", "135 → 101", "₹24,596.02"],
      ["New Sales campaign | New creative variants", "4", "₹31,449.88", "0.92×", "346 → 285", "₹28,943.98"],
      ["Chair Pads | C2 – Sales | Knilot | 1st May 2026", "2", "₹5,972.67", "7.10×", "82 → 62", "₹42,405.26"],
      ["Account total — 20 campaigns", "9", "₹65,751.33", "1.46×", "563 → 448", "₹95,945.26"],
    ],
    footnote:
      "Two screenshots of the same account are reproduced below. The first reports 9 'website purchases' and ROAS by ad set; the second adds clicks, CTR (2.85% blended), landing-page views and purchase conversion value. Meta's second view labels 12 'purchases' against the first view's 9 'website purchases'; both are left exactly as shown.",
  },
  screenshots: [
    {
      src: "/case-studies/knilot-overview.jpg",
      alt: "Meta Ads Manager ad set table for Knilot showing website purchases, spend, reach, impressions and ROAS",
      caption: "Purchase view: 9 website purchases, ₹65,751.33 spend, 1.46× ROAS across 20 campaigns.",
      width: 1600,
      height: 689,
    },
    {
      src: "/case-studies/knilot-funnel.jpg",
      alt: "Meta Ads Manager purchase metrics view for Knilot showing clicks, CTR, landing page views and purchase conversion value",
      caption: "Funnel view: 563 clicks, 2.85% CTR, 448 landing-page views, ₹95,945.26 purchase value.",
      width: 1600,
      height: 697,
    },
  ],
  takeaway:
    "With small budgets, structure beats scale. Three campaigns with three different jobs made the answer legible: retargeting recovered demand, the product bet paid for the account, and the broad prospecting test showed exactly what needed to change before it got more money.",
  sourceNote:
    "Meta Ads Manager screenshots from the 'Knilot Shopdeck' account, supplied by the account manager, reproduced unedited on this page.",
};
