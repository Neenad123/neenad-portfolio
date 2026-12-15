import type { CaseStudy } from "./types";

export const rcp: CaseStudy = {
  slug: "rcp-infratech",
  index: "06",
  brand: "RCP Infratech × VIP",
  industry: "Real estate · Villas, township & commercial",
  period: "1 Sep 2025 – 30 Jul 2026",
  account: "Meta Ads Manager · 'RCP Infratech x VIP'",
  theme: "Real estate lead generation",
  tags: ["Meta Ads", "Real estate", "Lead generation", "Offers"],
  thesis: "91 campaigns. 732 leads across the eight biggest. ₹57.30 for a shop enquiry, ₹69.65 for a ₹25-lakh offer.",
  summary:
    "A year of real estate lead generation across villas, the VIP City / VIP Familia township and commercial shops — where the offer, not the audience, set the cost per lead.",
  objective:
    "Generate site-visit and enquiry leads for villas, township phases and commercial shops across the RCP Infratech × VIP portfolio.",
  challenge:
    "Real estate is a slow, high-ticket decision with many project-level offers. The account had to run lead campaigns for very different products at once — a ₹25-lakh offer, villas, shops and township phases — without losing track of which offer actually paid for the media.",
  strategy: [
    "One campaign per project and offer: Villa-3 BHK, C3 Shop, VIP City, VIP Familia and the '25 Lakh Offer'.",
    "Treat the offer as the creative variable — price-led hooks versus lifestyle-led villa hooks — and let cost per lead decide.",
    "Use lead forms as the single objective so every campaign stayed comparable.",
  ],
  execution: [
    "Ran the visible campaigns with daily budgets between ₹100 and ₹300, with ad-set budgets on others.",
    "Used CBO on the Raipur 'First 15 Customers' campaign for VIP Familia.",
    "Tracked 91 campaigns across the window on a single lead-cost dashboard.",
  ],
  optimization: [
    "Found the cheapest leads in price-led offers: 'C3 - SHOP' at ₹57.30 (81 leads) and 'NV | 25 Lack Offer' at ₹69.65 (92 leads).",
    "Compared those with villa campaigns at ₹177.35–₹197.41 per lead — workable, but roughly three times the cost of a shop enquiry.",
    "Let each campaign run long enough to read a real cost per lead instead of judging on week-one noise.",
  ],
  metrics: [
    { value: "₹4,64,232.75", label: "Ad spend", note: "91 campaigns" },
    { value: "732", label: "Leads · top 8 campaigns", note: "Sum of the visible rows" },
    { value: "₹57.30", label: "Best cost per lead", note: "C3 Shop · 81 leads" },
    { value: "1,659,206", label: "People reached", note: "7,207,447 impressions · frequency 4.34" },
  ],
  results: {
    caption: "Eight largest lead campaigns, sorted by cost per lead",
    columns: ["Campaign", "Leads (Form)", "Cost / lead", "Spend", "Reach", "Impressions"],
    rows: [
      ["C3 - SHOP | LG | RCP Infra | 6 Nov 2025", "81", "₹57.30", "₹4,641.53", "198,570", "384,389"],
      ["NV | 25 Lack Offer | RCP Infra. | 6 Nov 2025", "92", "₹69.65", "₹6,406.08", "16,312", "39,192"],
      ["All in 1 | LG | VIP City | 17 Dec 2025", "77", "₹127.74", "₹9,836.24", "24,214", "71,068"],
      ["First 15 Customers | VIP Familia | CBO | LG | Raipur | 13 Jun 2026", "99", "₹156.04", "₹15,448.03", "161,993", "361,914"],
      ["Villa - 3 BHK C2 | LG | RCP | 4 Feb 2026", "98", "₹177.35", "₹17,380.37", "34,162", "89,392"],
      ["Villa-3BHK | LG | RCP | 14 Mar 2026", "80", "₹182.99", "₹14,639.50", "21,415", "67,538"],
      ["All in 1 C3 | LG | VIP City | 12 Feb 2026", "105", "₹195.59", "₹20,536.74", "23,496", "77,134"],
      ["All in 1 C3 | LG | VIP City | 13 Feb 2026", "100", "₹197.41", "₹19,740.91", "22,676", "67,621"],
      ["Total — 91 campaigns", "—", "—", "₹4,64,232.75", "1,659,206", "7,207,447"],
    ],
    footnote:
      "Total row as shown: ₹4,64,232.75 spent · 1,659,206 reach · 7,207,447 impressions · CTR 1.03% · frequency 4.34. Ads Manager does not sum lead results in the total row, so 732 is the addition of the eight visible campaigns.",
  },
  screenshots: [
    {
      src: "/case-studies/rcp-infratech-campaigns.jpg",
      alt: "Meta Ads Manager campaign table for RCP Infratech x VIP, 1 Sep 2025 to 30 Jul 2026, showing real estate lead campaigns",
      caption: "Meta Ads Manager, 1 Sep 2025 – 30 Jul 2026: 91 campaigns, ₹4,64,232.75 spent, 7,207,447 impressions.",
      width: 1600,
      height: 695,
    },
  ],
  takeaway:
    "In real estate, buyers respond to the offer before they respond to the project. A ₹25-lakh offer and a commercial shop enquiry cost ₹57–₹70 to generate; a villa enquiry costs ₹180+. That gap should decide where the next rupee of budget goes — not the sales team's wishlist.",
  sourceNote:
    "Meta Ads Manager screenshot supplied by the account manager (Jul 2026), reproduced unedited on this page.",
};
