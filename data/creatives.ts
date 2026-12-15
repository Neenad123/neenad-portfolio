/**
 * Creative & graphic design showcase.
 *
 * No creative files were supplied for this build, so the section stays hidden
 * instead of showing placeholder art. To switch it on:
 *   1. drop images into /public/creatives/ (4:5 or 1:1 works best)
 *   2. list them below with a category from CREATIVE_CATEGORIES
 *   3. set showCreatives = true
 */

export const CREATIVE_CATEGORIES = [
  "Performance Ad Creatives",
  "Social Media Designs",
  "Ecommerce Campaign Creatives",
  "Promotional Campaigns",
  "Branding & Marketing Communication",
] as const;

export type Creative = {
  src: string;
  title: string;
  category: (typeof CREATIVE_CATEGORIES)[number];
  brand?: string;
  width: number;
  height: number;
};

export const creatives: Creative[] = [];
export const showCreatives = creatives.length > 0;
