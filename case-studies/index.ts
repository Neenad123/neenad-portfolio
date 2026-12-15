import { marshalls } from "./marshalls";
import { bharat } from "./bharat";
import { knilot } from "./knilot";
import { mountLitera } from "./mount-litera";
import { bajaj } from "./bajaj";
import { rcp } from "./rcp";
import { goyalMohta } from "./goyal-mohta";
import type { CaseStudy } from "./types";

export type { CaseStudy } from "./types";

export const caseStudies: CaseStudy[] = [
  marshalls,
  bharat,
  knilot,
  mountLitera,
  bajaj,
  rcp,
  goyalMohta,
];

export const getCaseStudy = (slug: string): CaseStudy | undefined =>
  caseStudies.find((c) => c.slug === slug);

export const getNextCaseStudy = (slug: string): CaseStudy => {
  const i = caseStudies.findIndex((c) => c.slug === slug);
  return caseStudies[(i + 1) % caseStudies.length];
};

/** The cases shown in the interactive explorer on the home page */
export const featuredCases: CaseStudy[] = caseStudies.slice(0, 7);

export const caseTotals = {
  cases: caseStudies.length,
  screenshots: caseStudies.reduce((n, c) => n + c.screenshots.length, 0),
};
