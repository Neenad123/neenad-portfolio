/**
 * Performance snapshot — every number here is backed by a screenshot in /public/case-studies.
 * If you add a case file, update the ledger row and (if totals are visible) the counters below.
 */

export const heroChart = {
  caption: "Bharat Furnitures · cost per lead by campaign",
  note: "9 campaigns · 3,926 leads · Decoded from the Ads Manager export in case file 02.",
  bars: [
    { label: "Sofa · Aug '25", short: "Sofa", cpl: 48.29, leads: 1647 },
    { label: "Sofa · May '25", short: "Sofa II", cpl: 55.27, leads: 846 },
    { label: "Carousel", short: "Carousel", cpl: 73.53, leads: 253 },
    { label: "Hindi ML", short: "Hindi", cpl: 101.22, leads: 194 },
    { label: "Dining · Jun '25", short: "Dining", cpl: 102.81, leads: 187 },
    { label: "Bed · Apr '26", short: "Bed", cpl: 115.95, leads: 193 },
    { label: "Dining · Nov '25", short: "Dining II", cpl: 121.97, leads: 287 },
    { label: "Dining · Jan '26", short: "Dining III", cpl: 142.38, leads: 146 },
    { label: "Sofa · Apr '26", short: "Sofa III", cpl: 148.35, leads: 173 },
  ],
};

export type SnapshotMetric = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  note: string;
};

export const snapshotMetrics: SnapshotMetric[] = [
  {
    value: 33.3,
    prefix: "₹",
    suffix: "L+",
    decimals: 1,
    label: "Verified ad spend managed",
    note: "Six accounts · Ads Manager totals",
  },
  {
    value: 110.9,
    suffix: "M+",
    decimals: 1,
    label: "Impressions delivered",
    note: "Same six accounts · unedited screenshots",
  },
  {
    value: 300,
    suffix: "+",
    decimals: 0,
    label: "Influencers worked with",
    note: "Global & local creator campaigns",
  },
  {
    value: 48.29,
    prefix: "₹",
    decimals: 2,
    label: "Best cost per lead",
    note: "Bharat Furnitures · 1,647 leads",
  },
];

export type LedgerRow = {
  brand: string;
  slug: string;
  period: string;
  spend: number | null;
  spendLabel: string;
  impressions: number | null;
  impressionsLabel: string;
  signal: string;
};

export const ledgerRows: LedgerRow[] = [
  {
    brand: "Marshalls Wallcoverings",
    slug: "marshalls-wallcoverings",
    period: "Apr – Jul 2026",
    spend: 2031983.6,
    spendLabel: "₹20,31,983.60",
    impressions: 41661292,
    impressionsLabel: "41,661,292",
    signal: "385 messaging conversations at ₹69.64",
  },
  {
    brand: "RCP Infratech × VIP",
    slug: "rcp-infratech",
    period: "Sep 2025 – Jul 2026",
    spend: 464232.75,
    spendLabel: "₹4,64,232.75",
    impressions: 7207447,
    impressionsLabel: "7,207,447",
    signal: "91 lead campaigns · ₹57.30 best CPL",
  },
  {
    brand: "Bharat Furnitures",
    slug: "bharat-furnitures",
    period: "Aug 2025 – Jul 2026",
    spend: 397915.51,
    spendLabel: "₹3,97,915.51",
    impressions: 4098484,
    impressionsLabel: "4,098,484",
    signal: "1,647 leads from one campaign at ₹48.29",
  },
  {
    brand: "Mount Litera School",
    slug: "mount-litera-school",
    period: "Feb 2025 – Jul 2026",
    spend: 267243.03,
    spendLabel: "₹2,67,243.03",
    impressions: 56946774,
    impressionsLabel: "56,946,774",
    signal: "₹4.69 CPM · 38 admission leads at ₹38.13",
  },
  {
    brand: "Bajaj PEB",
    slug: "bajaj-peb",
    period: "Dec 2025 – Jul 2026",
    spend: 104290.55,
    spendLabel: "₹1,04,290.55",
    impressions: 1002908,
    impressionsLabel: "1,002,908",
    signal: "502 leads across nine city campaigns",
  },
  {
    brand: "Knilot",
    slug: "knilot",
    period: "Jan – Jun 2026",
    spend: 65751.33,
    spendLabel: "₹65,751.33",
    impressions: 19789,
    impressionsLabel: "19,789",
    signal: "₹95,945 purchase value · 1.46× ROAS",
  },
  {
    brand: "Goyal Mohta Developers",
    slug: "goyal-mohta-developers",
    period: "May – Sep 2026",
    spend: null,
    spendLabel: "Total not shown",
    impressions: 737695,
    impressionsLabel: "737,695 *",
    signal: "₹67.20 best CPL · 7 campaigns visible",
  },
];

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
/** Only the six accounts whose Ads Manager total row is visible are summed. */
const closedRows = ledgerRows.filter((r) => r.spend !== null && r.impressions !== null);

export const ledgerTotals = {
  spend: sum(closedRows.map((r) => r.spend as number)),
  spendLabel: "₹33,31,416.77",
  impressions: sum(closedRows.map((r) => r.impressions as number)),
  impressionsLabel: "110,936,694",
  accountsWithTotals: closedRows.length,
};
