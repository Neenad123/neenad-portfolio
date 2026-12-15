/**
 * Social media portfolio — the client brands whose Instagram profiles are linked below.
 * Follower / post numbers are snapshots captured in December 2026 and can be refreshed here.
 * Scope describes the services offered to the brand; account ownership stays with the brand.
 */

export type SocialBrand = {
  slug: string;
  brand: string;
  monogram: string;
  handle: string;
  url: string;
  industry: string;
  group: string;
  followers: number;
  followersLabel: string;
  posts: number;
  about: string;
  scope: string[];
  outcome?: string;
  featured?: boolean;
};

export const socialGroups = [
  "All",
  "Retail & ecommerce",
  "Real estate",
  "Education",
  "Hospitality",
  "Healthcare",
  "Industry",
];

export const socialBrands: SocialBrand[] = [
  {
    slug: "marshallswallcoverings",
    brand: "Marshalls Wallcoverings",
    monogram: "M",
    handle: "@marshallswallcoverings",
    url: "https://www.instagram.com/marshallswallcoverings",
    industry: "Wallcoverings & interiors",
    group: "Retail & ecommerce",
    followers: 59700,
    followersLabel: "59.7K",
    posts: 1760,
    about: "50 years of transforming spaces — India's No.1 wallcoverings brand, bespoke wallpapers (marshallsindia.com).",
    scope: ["Paid social (Meta)", "Lead generation & messaging", "Creative strategy"],
    featured: true,
  },
  {
    slug: "knilot",
    brand: "Knilot",
    monogram: "K",
    handle: "@knilot",
    url: "https://www.instagram.com/knilot",
    industry: "Home furnishings · D2C",
    group: "Retail & ecommerce",
    followers: 727,
    followersLabel: "727",
    posts: 261,
    about: "Sustainable soft furnishings — chair pads, tableware, cushions and more. 20 years of business (knilot.com).",
    scope: ["Ecommerce paid social", "Retargeting & sales campaigns", "Creative testing"],
  },
  {
    slug: "bharatfurnitures",
    brand: "Bharat Furnitures",
    monogram: "B",
    handle: "@bharatfurnitures.1947",
    url: "https://www.instagram.com/bharatfurnitures.1947",
    industry: "Furniture retail · Since 1947",
    group: "Retail & ecommerce",
    followers: 1851,
    followersLabel: "1,851",
    posts: 328,
    about: "Leading furniture store — home, office and modular kitchens. Sadar & Wardha Road, Nagpur.",
    scope: ["Paid social (Meta)", "Lead generation", "Campaign strategy"],
  },
  {
    slug: "darzata",
    brand: "Darzata",
    monogram: "D",
    handle: "@darzata",
    url: "https://www.instagram.com/darzata",
    industry: "Natural skincare · D2C",
    group: "Retail & ecommerce",
    followers: 834,
    followersLabel: "834",
    posts: 136,
    about: "100% natural, zero-waste, cruelty-free skincare (darzata.com).",
    scope: ["Social media management", "Influencer marketing", "Content strategy"],
    outcome:
      "As Social Media Manager (Mar – Oct 2023): Instagram followers grew 100% in three months, 15+ influencers coordinated, engagement up 25%.",
  },
  {
    slug: "wowmd",
    brand: "WOWMD",
    monogram: "W",
    handle: "@wowmdofficial",
    url: "https://www.instagram.com/wowmdofficial",
    industry: "Wellness supplements · Ecommerce",
    group: "Retail & ecommerce",
    followers: 1870,
    followersLabel: "1,870",
    posts: 968,
    about: "Clinician-reviewed natural supplements for everyday wellness — gut health, metabolism and energy.",
    scope: ["Social media marketing", "Content strategy", "Creative direction"],
  },
  {
    slug: "goyalmohtadevelopers",
    brand: "Goyal Mohta Developers",
    monogram: "GM",
    handle: "@goyalmohtadevelopers",
    url: "https://www.instagram.com/goyalmohtadevelopers",
    industry: "Real estate development",
    group: "Real estate",
    followers: 504,
    followersLabel: "504",
    posts: 137,
    about: "Residential developer — luxury, comfort and prime location.",
    scope: ["Paid social (Meta)", "Lead generation", "Real estate campaigns"],
  },
  {
    slug: "mlzs_besa",
    brand: "Mount Litera Zee School, Besa",
    monogram: "ML",
    handle: "@mlzs_besa",
    url: "https://www.instagram.com/mlzs_besa",
    industry: "K-12 school · Besa, Nagpur",
    group: "Education",
    followers: 2200,
    followersLabel: "2.2K",
    posts: 1176,
    about: "Admissions, learning and campus life at Mount Litera Zee School, Besa (mountliterabesa.edu.in).",
    scope: ["Paid social (Meta)", "Admissions lead generation", "Awareness & content"],
  },
  {
    slug: "momentumnagpur",
    brand: "Momentum Classes",
    monogram: "M",
    handle: "@momentumnagpur",
    url: "https://www.instagram.com/momentumnagpur",
    industry: "Coaching · IIT-JEE / NEET / NDA / MHT-CET",
    group: "Education",
    followers: 849,
    followersLabel: "849",
    posts: 1352,
    about: "Trusted by Nagpur since 2002 — entrance-exam coaching and admissions (momentumdigital.in).",
    scope: ["Social media marketing", "Content strategy", "Admission campaigns"],
  },
  {
    slug: "zinqnagpur",
    brand: "Zinq",
    monogram: "Z",
    handle: "@zinqnagpur",
    url: "https://www.instagram.com/zinqnagpur",
    industry: "Restaurant · Ramdaspeth, Nagpur",
    group: "Hospitality",
    followers: 2445,
    followersLabel: "2.4K",
    posts: 135,
    about: "Modern twist, timeless taste — lunch, dinner and pours at Pushkar One, Canal Road.",
    scope: ["Social media strategy", "Content planning", "Community engagement"],
  },
  {
    slug: "heal_within_homeopathy",
    brand: "Heal Within Homoeopathy",
    monogram: "HW",
    handle: "@heal_within_homeopathy",
    url: "https://www.instagram.com/heal_within_homeopathy",
    industry: "Homeopathy clinic",
    group: "Healthcare",
    followers: 403,
    followersLabel: "403",
    posts: 503,
    about: "Dr. Kamlesh Kakde — 17+ years of holistic healing with advanced homeopathy and natural aesthetics.",
    scope: ["Social media marketing", "Content planning", "Community engagement"],
  },
  {
    slug: "bajajsteelindustries",
    brand: "Bajaj Steel Industries Ltd",
    monogram: "BS",
    handle: "@bajajsteelindustries.ltd",
    url: "https://www.instagram.com/bajajsteelindustries.ltd",
    industry: "Steel & pre-engineered buildings",
    group: "Industry",
    followers: 662,
    followersLabel: "662",
    posts: 481,
    about: "Industrial manufacturing group — steel and pre-engineered building solutions.",
    scope: ["Paid social (Meta)", "B2B lead generation", "Campaign strategy"],
  },
];

export const socialTotals = {
  brands: socialBrands.length,
  followers: socialBrands.reduce((sum, b) => sum + b.followers, 0),
  followersLabel: "72K+",
  captured: "December 2026",
};
