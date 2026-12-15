import type { CaseStudy } from "./types";

export const marshalls: CaseStudy = {
  slug: "marshalls-wallcoverings",
  index: "01",
  brand: "Marshalls Wallcoverings",
  industry: "Wallcoverings & interiors",
  period: "1 Apr – 30 Jul 2026",
  account: "Meta Ads Manager · campaigns titled 'Marshalls'",
  theme: "Awareness · Messaging · Lead forms",
  tags: ["Meta Ads", "Lead generation", "Awareness", "Ecommerce catalogue"],
  thesis: "₹20.3 lakh in four months. 41.7 million impressions. 385 messaging conversations at ₹69.64 each.",
  summary:
    "How 212 live campaigns for a 50-year-old wallcoverings brand split reach, conversations and lead forms — and kept every one of them accountable.",
  objective:
    "Fill the sales pipeline with qualified enquiries — messaging conversations and lead-form submissions — for a legacy wallcoverings brand, while keeping the cost of reach low enough to stay present all season.",
  challenge:
    "Wallcoverings are a considered, visual purchase: people browse rooms and collections long before they message a brand. With 212 campaigns live in a four-month window, budget fragments quickly across offers, audiences and intent levels. The job was to hold reach efficient at national scale and route intent into conversations and lead forms at a cost the business could repeat.",
  strategy: [
    "Run reach and response as two separate systems: low-CPM value campaigns ('79% Value', '50% Extra') to sustain awareness, and response campaigns for messages, lead forms and catalogue sales.",
    "Lead with the brand's promotional hooks — 50% Extra, 79% Value — so the creative carried a reason to act, not just a room image.",
    "Keep messaging conversations and lead forms as distinct result types, so cost per enquiry could be judged at its real intent level.",
    "Add a catalogue / sales campaign as a lower-funnel layer for people already comparing products.",
  ],
  execution: [
    "Ran campaign-level daily budgets of ₹300–₹450 on the response campaigns, with ad-set budgets on the remaining variants.",
    "Separated messaging conversations from form fills so high-intent buyers had a low-friction path and higher-intent buyers had a structured one.",
    "Reviewed results by campaign on a single dashboard: reach, impressions, frequency and cost per result side by side, with the account total checked against spend.",
  ],
  optimization: [
    "Compared cost per result across intent routes: ₹69.64 for a messaging conversation, ₹84.54 for the cheapest lead form, rising to ₹186.64 on the most specific form — and kept each route sized to its economics.",
    "Watched cost per 1,000 people reached (₹2.77 and ₹2.73 on the two large awareness pushes, ₹4.56 on the 79% Value push) to keep reach buys efficient.",
    "Held frequency at 2.15 across 19.36 million people — 41.66 million impressions without over-exposing the same audience.",
  ],
  metrics: [
    { value: "₹20,31,983.60", label: "Ad spend", note: "1 Apr – 30 Jul 2026" },
    { value: "41,661,292", label: "Impressions", note: "₹48.77 CPM" },
    { value: "385", label: "Messaging conversations", note: "₹69.64 per conversation" },
    { value: "212", label: "Campaigns", note: "19,356,194 people reached" },
  ],
  results: {
    caption: "Top campaigns by result volume — exactly as shown in Ads Manager",
    columns: ["Campaign", "Result", "Count", "Cost / result", "Spend"],
    rows: [
      ["LW-C1 | WA | Marshalls | 10 Feb 2026", "Messaging conversations", "385", "₹69.64", "₹26,811.62"],
      ["Feb C3 | CBO | LG | Marshalls | 13 Feb 2026", "Leads (Form)", "282", "₹84.54", "₹23,840.08"],
      ["LW C2 | LG | Marshalls India | 11 Feb 2026", "Leads (Form)", "142", "₹98.89", "₹14,042.84"],
      ["LW C3 | LG | Marshalls India | 12 Feb 2026", "Leads (Form)", "110", "₹137.92", "₹15,171.50"],
      ["LW C3 | LG | Marshalls India | 14 Feb 2026", "Leads (Form)", "58", "₹186.64", "₹10,824.89"],
      ["Catalogue | Sales | MI | 19 Feb 2026", "Website purchases", "2", "₹4,055.35", "₹8,110.70"],
      ["Account total — 212 campaigns", "—", "—", "—", "₹20,31,983.60"],
    ],
    footnote:
      "The total row also shows 19,356,194 reach, frequency 2.15 and ₹48.77 per 1,000 impressions. Figures are transcribed from the screenshots below without adjustment. The account label in Ads Manager reads 'Karan Sharma'; the campaigns inside are Marshalls'.",
  },
  screenshots: [
    {
      src: "/case-studies/marshalls-campaigns.jpg",
      alt: "Meta Ads Manager campaign table for Marshalls, 1 Apr to 30 Jul 2026, showing messaging conversations and lead form results",
      caption: "Campaign view: results and cost per result by campaign, 1 Apr – 30 Jul 2026.",
      width: 1600,
      height: 690,
    },
    {
      src: "/case-studies/marshalls-total.jpg",
      alt: "Meta Ads Manager total spend highlighted at ₹20,31,983.60 with 41,661,292 impressions and ₹48.77 CPM",
      caption: "Total spend highlighted at ₹20,31,983.60; 212 campaigns; 41,661,292 impressions at ₹48.77 CPM.",
      width: 1112,
      height: 572,
    },
  ],
  takeaway:
    "At scale, reach efficiency and cost of intent are two different levers. A brand can buy 41.7 million impressions at a ₹48.77 CPM and still open a messaging conversation for ₹69.64 — if awareness, messages and lead forms live in separate campaigns with separate budgets.",
  sourceNote:
    "Meta Ads Manager screenshots supplied by the account manager (Jul 2026), reproduced unedited on this page.",
};
