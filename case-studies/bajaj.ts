import type { CaseStudy } from "./types";

export const bajaj: CaseStudy = {
  slug: "bajaj-peb",
  index: "05",
  brand: "Bajaj PEB",
  industry: "Pre-engineered buildings · B2B manufacturing",
  period: "1 Dec 2025 – 30 Jul 2026",
  account: "Meta Ads Manager · 'Bajaj PEB (via Ravi BM)'",
  theme: "B2B lead generation · City campaigns",
  tags: ["Meta Ads", "B2B", "Lead generation", "Lead forms"],
  thesis: "21 city campaigns. 502 leads across the nine campaigns shown. ₹125.75 best cost per lead.",
  summary:
    "B2B lead generation for a PEB manufacturer, planned market by market — separate lead campaigns for Nashik, Malegaon, Chhattisgarh, Aurangabad, Chhindwara and Chennai.",
  objective:
    "Generate dealer, distributor and project enquiries for pre-engineered building solutions in specific tier-2 markets.",
  challenge:
    "PEB is a low-volume, high-intent B2B category where geography decides demand. A single national campaign would average away the only useful signal: which city is worth funding.",
  strategy: [
    "One lead campaign per market — Nashik, Malegaon, Chhattisgarh, Aurangabad, ABO, Chhindwara and Chennai — so cost per lead could be judged city by city.",
    "Separate Hindi-language campaigns ('Hi | LG | Bajaj PEB') for buyers who search in Hindi.",
    "Keep the objective on Leads (Form) throughout, so the algorithm optimised for enquiries, not clicks.",
  ],
  execution: [
    "Ran nine visible campaigns with campaign-level and ad-set budgets, including an explicit ₹200/day campaign on 'Hi | LG | Bajaj PEB | 25 Nov 2025'.",
    "Used city names as the campaign naming convention so daily reviews could compare markets at a glance.",
    "Let each market run as its own test rather than forcing a single national budget split.",
  ],
  optimization: [
    "Backed the efficient markets: Malegaon returned 102 leads at ₹125.75 and Nashik 135 at ₹177.56, while Chhattisgarh's 70 leads cost ₹269.52.",
    "Read the tail honestly: Chennai's four leads cost ₹945.90 and one Hindi variant ₹457.67 — small tests that showed where not to add budget.",
    "Held blended CPM at ₹103.99 across 1,002,908 impressions and 193,226 people reached.",
  ],
  metrics: [
    { value: "₹1,04,290.55", label: "Ad spend", note: "21 campaigns" },
    { value: "502", label: "Leads · 9 campaigns shown", note: "Sum of the visible rows" },
    { value: "₹125.75", label: "Best cost per lead", note: "Malegaon · 102 leads" },
    { value: "1,002,908", label: "Impressions", note: "₹103.99 CPM · 193,226 reach" },
  ],
  results: {
    caption: "Nine city campaigns, sorted by cost per lead",
    columns: ["Campaign", "Leads (Form)", "Cost / lead", "Spend", "Impressions", "Reach"],
    rows: [
      ["Malegaon | LG | Bajaj | 23 Feb 2026", "102", "₹125.75", "₹12,826.71", "227,952", "44,566"],
      ["Hi | LG | Bajaj PEB | 25 Nov 2025", "50", "₹137.73", "₹6,886.56", "25,436", "11,240"],
      ["Nashik | LG | Bajaj | 3 Dec 2025", "135", "₹177.56", "₹23,971.00", "278,361", "55,956"],
      ["ABO | LG | Bajaj PEB | 20 Nov 2025", "45", "₹206.56", "₹9,295.31", "42,899", "20,521"],
      ["Aurangabad | LG | Bajaj | 18 Dec 2025", "45", "₹216.57", "₹9,745.75", "95,066", "22,142"],
      ["Chhattisgarh | LG | Bajaj | 20 Dec 2025", "70", "₹269.52", "₹18,866.11", "125,428", "27,896"],
      ["Chhindwara | LG | Bajaj | 18 Dec 2025", "40", "₹276.60", "₹11,064.00", "171,052", "30,498"],
      ["Hi | LG | Bajaj PEB | 24 Nov 2025", "11", "₹457.67", "₹5,034.41", "16,677", "9,491"],
      ["Chennai | LG | Bajaj | 18 Feb 2026", "4", "₹945.90", "₹3,783.61", "11,953", "5,282"],
      ["Total — 21 campaigns", "—", "—", "₹1,04,290.55", "1,002,908", "193,226"],
    ],
    footnote:
      "Total row as shown: ₹1,04,290.55 spent · 193,226 reach · frequency 5.19 · 1,002,908 impressions · ₹103.99 CPM. Ads Manager does not sum lead results in the total row, so 502 is the addition of the nine visible campaigns.",
  },
  screenshots: [
    {
      src: "/case-studies/bajaj-peb-campaigns.jpg",
      alt: "Meta Ads Manager campaign table for Bajaj PEB, 1 Dec 2025 to 30 Jul 2026, showing city-level lead campaigns",
      caption: "Meta Ads Manager, 1 Dec 2025 – 30 Jul 2026: 21 city campaigns, ₹1,04,290.55 spent, 1,002,908 impressions.",
      width: 1600,
      height: 660,
    },
  ],
  takeaway:
    "In B2B lead generation, the national average is a vanity metric. City-level campaigns turn one flat cost per lead into a funding map — Malegaon at ₹125.75 and Nashik at ₹177.56 are worth more budget than a cheaper national blend would ever suggest.",
  sourceNote:
    "Meta Ads Manager screenshot supplied by the account manager (Jul 2026), reproduced unedited on this page.",
};
