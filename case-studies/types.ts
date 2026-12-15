export type Metric = { value: string; label: string; note?: string };

export type ResultTable = {
  caption: string;
  columns: string[];
  rows: string[][];
  footnote?: string;
};

export type CaseScreenshot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type CaseStudy = {
  slug: string;
  index: string;
  brand: string;
  industry: string;
  period: string;
  account: string;
  theme: string;
  tags: string[];
  /** One-line headline used on cards and previews */
  thesis: string;
  /** Two or three lines used in the home-page preview */
  summary: string;
  objective: string;
  challenge: string;
  strategy: string[];
  execution: string[];
  optimization: string[];
  metrics: Metric[];
  results: ResultTable;
  screenshots: CaseScreenshot[];
  takeaway: string;
  sourceNote: string;
};
