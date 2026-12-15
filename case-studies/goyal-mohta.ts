import type { CaseStudy } from "./types";

export const goyalMohta: CaseStudy = {
  slug: "goyal-mohta-developers",
  index: "07",
  brand: "Goyal Mohta Developers",
  industry: "Real estate · Premium residences",
  period: "1 May – 21 Sep 2026",
  account: "Meta Ads Manager · 'Goyal Mohta BM Ads'",
  theme: "Real estate lead generation",
  tags: ["Meta Ads", "Real estate", "Lead generation", "Offer testing"],
  thesis: "₹67.20 for a lead in June. ₹755.50 for the same project in July. The offer — not the audience — was the variable.",
  summary:
    "Two residential products — 3 & 4 BHK flats and the Citara project — across seven visible campaigns. Every figure here is visible in the screenshot; the account total is not displayed.",
  objective:
    "Generate qualified site-visit leads for two premium residential projects: 3 & 4 BHK flats and the Citara project.",
  challenge:
    "Premium flats do not sell on impulse, and cost per lead can swing from ₹67 to ₹755 for the same project in consecutive months depending on the offer. The account has to be read campaign by campaign, not on a monthly average.",
  strategy: [
    "Separate campaigns for each product and offer window: 'GM | LG | 3 & 4 BHK Flats' and multiple 'Citara | LG' campaigns.",
    "Test different entry points to the same project across May–July 2026 rather than running one always-on campaign.",
    "Keep lead forms as the objective so every test spoke the same language.",
  ],
  execution: [
    "Ran seven visible campaigns across the window with daily budgets from ₹100 to ₹500.",
    "Kept the 30 July Citara campaign active while earlier tests were paused — an account mid-optimisation at the time of the screenshot.",
    "Tracked impressions separately from leads to see how much reach sat behind each result.",
  ],
  optimization: [
    "Spotted the outlier: 'Citara | LG | GM | 19 June 2026' produced 18 leads at ₹67.20 — against ₹749.42 and ₹755.50 for two July Citara pushes.",
    "Read the 3 & 4 BHK flagship: 53 leads at ₹319.08 on ₹16,911.39, the highest-volume campaign in the visible set.",
    "Paused the weaker variants — five of the seven rows show 'Off' — rather than letting them keep spending.",
  ],
  metrics: [
    { value: "₹92,286.90", label: "Spend · 7 campaigns shown", note: "Of 15 campaigns in the window" },
    { value: "187", label: "Leads · 7 campaigns shown", note: "Sum of the visible rows" },
    { value: "₹67.20", label: "Best cost per lead", note: "Citara · 19 June 2026" },
    { value: "737,695", label: "Impressions · 7 shown", note: "Visible campaign rows only" },
  ],
  results: {
    caption: "The seven visible campaigns — every row is legible in the screenshot below",
    columns: ["Campaign", "Leads (Form)", "Cost / lead", "Spend", "Impressions", "Delivery"],
    rows: [
      ["GM | LG | 3 & 4 BHK Flats | 11 May 2026", "53", "₹319.08", "₹16,911.39", "171,511", "Off"],
      ["Citara | LG | GM | 30 July 2026", "35", "₹755.50", "₹26,442.50", "96,260", "Active"],
      ["Citara | LG | GM | 9 July 2026", "34", "₹749.42", "₹25,480.39", "182,165", "Off"],
      ["Citara | LG | GM | 19 June 2026", "18", "₹67.20", "₹1,209.68", "78,838", "Off"],
      ["Citara | LG | GM | 18 May 2026", "18", "₹371.07", "₹6,679.21", "79,334", "Off"],
      ["GM | LG | 3 & 4 BHK Flats | 9 May 2026", "15", "₹698.78", "₹10,481.74", "103,162", "Ad sets inactive"],
      ["Citara | LG | 3VCI | 16 June 2026", "14", "₹363.00", "₹5,081.99", "26,425", "Off"],
      ["Sum of the 7 visible campaigns", "187", "—", "₹92,286.90", "737,695", "—"],
    ],
    footnote:
      "The screenshot shows 'Results from 15 campaigns' but no total row. The sums above are arithmetic addition of the seven visible campaign rows only — they are not an account total, and the other eight campaigns are not included. Daily budgets shown in Ads Manager: ₹100–₹500.",
  },
  screenshots: [
    {
      src: "/case-studies/goyal-mohta-campaigns.png",
      alt: "Meta Ads Manager campaign table for Goyal Mohta developers, 1 May to 21 September 2026, showing Citara and 3 and 4 BHK lead campaigns",
      caption: "Meta Ads Manager, 1 May – 21 Sep 2026: 15 campaigns in the window; 7 visible with 187 leads at a best cost of ₹67.20.",
      width: 1917,
      height: 922,
    },
  ],
  takeaway:
    "When the same project delivers leads at ₹67 and ₹755 in consecutive months, the audience is rarely the first thing to change. Offer framing and timing move cost per lead more than any audience tweak — test the message before you rebuild the targeting.",
  sourceNote:
    "Meta Ads Manager screenshot supplied by the account manager (Sep 2026), reproduced unedited on this page. The account total row is not visible in the capture.",
};
