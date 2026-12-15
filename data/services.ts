export type Service = {
  id: string;
  num: string;
  title: string;
  short: string;
  description: string;
  deliverables: string[];
  icon: string;
  /** Optional slug of a case file that proves this service */
  proof?: { label: string; slug?: string };
};

export const services: Service[] = [
  {
    id: "performance-marketing",
    num: "01",
    title: "Performance Marketing",
    short: "Campaign strategy, execution and reporting built around one number: return.",
    description:
      "Campaign strategy, execution, optimization, and performance reporting focused on measurable business outcomes.",
    deliverables: [
      "Channel and budget plan",
      "Full-funnel campaign architecture",
      "Weekly performance reviews",
      "Monthly reporting against business KPIs",
    ],
    icon: "ChartNoAxesCombined",
    proof: { label: "Marshalls Wallcoverings — ₹20.3L in 4 months", slug: "marshalls-wallcoverings" },
  },
  {
    id: "meta-ads",
    num: "02",
    title: "Meta Ads Management",
    short: "Facebook and Instagram advertising, structured to learn fast and scale profitably.",
    description:
      "Facebook and Instagram advertising, campaign architecture, audience research, retargeting, creative testing, and scaling.",
    deliverables: [
      "Account and campaign architecture",
      "Audience research and first-party audiences",
      "Retargeting and catalogue campaigns",
      "Creative testing roadmap",
    ],
    icon: "Megaphone",
    proof: { label: "Marshalls Wallcoverings — 41.7M impressions at ₹48.77 CPM", slug: "marshalls-wallcoverings" },
  },
  {
    id: "lead-generation",
    num: "03",
    title: "Lead Generation",
    short: "Forms, offers and follow-up designed around cost per qualified lead.",
    description:
      "Building lead generation funnels, developing high-converting creatives, configuring instant forms, optimizing CPL, and improving lead quality.",
    deliverables: [
      "Instant-form and landing-page setup",
      "Offer and creative testing",
      "CPL targets by campaign and city",
      "Lead-quality feedback loop",
    ],
    icon: "Magnet",
    proof: { label: "Bharat Furnitures — 1,647 leads at ₹48.29", slug: "bharat-furnitures" },
  },
  {
    id: "social-media-marketing",
    num: "04",
    title: "Social Media Marketing",
    short: "A point of view, a publishing rhythm, and a reason to follow.",
    description:
      "Developing social media strategies that improve brand awareness, audience engagement, visibility, and business growth.",
    deliverables: [
      "Channel strategy and positioning",
      "Monthly content themes",
      "Engagement and community plan",
      "Growth reporting",
    ],
    icon: "Share2",
  },
  {
    id: "social-media-management",
    num: "05",
    title: "Social Media Management",
    short: "Calendars, publishing, community and reporting — handled end to end.",
    description:
      "Content calendars, platform management, community engagement, content strategy, and monthly reporting.",
    deliverables: [
      "Monthly content calendar",
      "Publishing and scheduling",
      "Community and DM management",
      "Monthly performance report",
    ],
    icon: "CalendarDays",
  },
  {
    id: "creative-strategy",
    num: "06",
    title: "Graphic Design & Creative Strategy",
    short: "Ad creative that earns attention and asks for the click.",
    description:
      "Developing performance-oriented ad creatives, promotional designs, static advertisements, carousels, and social media graphics.",
    deliverables: [
      "Offer-led ad concepts",
      "Static ads, carousels and banners",
      "Creative testing matrix",
      "Design briefs for the production team",
    ],
    icon: "PenTool",
  },
  {
    id: "influencer-marketing",
    num: "07",
    title: "Influencer Marketing",
    short: "Creator partnerships chosen for audience fit, not follower count alone.",
    description:
      "Influencer identification, campaign planning, creator coordination, promotional strategy, and campaign performance analysis — 300+ creators worked with across global and local markets.",
    deliverables: [
      "Creator shortlisting and outreach",
      "Campaign briefs and timelines",
      "Coordination and approvals",
      "Performance analysis",
    ],
    icon: "Users",
    proof: { label: "300+ influencers worked with — global & local" },
  },
  {
    id: "ecommerce-growth",
    num: "08",
    title: "Ecommerce Growth Marketing",
    short: "Full-funnel acquisition, retargeting and conversion work for online stores.",
    description:
      "Full-funnel ecommerce strategies, customer acquisition, retargeting, conversion optimization, and revenue-focused campaign management.",
    deliverables: [
      "Prospecting, catalogue and retargeting structure",
      "Product-level ROAS read",
      "Funnel drop-off analysis",
      "Conversion optimisation actions",
    ],
    icon: "ShoppingBag",
    proof: { label: "Knilot — 1.46× ROAS, 7.10× on one product ad set", slug: "knilot" },
  },
  {
    id: "ai-automation",
    num: "09",
    title: "AI-Powered Marketing Automation",
    short: "Less admin, faster reporting, fewer repetitive tasks.",
    description:
      "Building automation workflows to simplify marketing operations, campaign processes, reporting, and repetitive tasks.",
    deliverables: [
      "Workflow mapping",
      "Automated reporting pipelines",
      "Lead routing and CRM hand-offs",
      "AI-assisted content and analysis",
    ],
    icon: "Workflow",
  },
];

export type ExpertiseGroup = {
  key: string;
  title: string;
  note: string;
  items: string[];
};

export const expertise: ExpertiseGroup[] = [
  {
    key: "A",
    title: "Paid Advertising",
    note: "Where most of the money moves.",
    items: [
      "Meta Ads Manager",
      "Facebook & Instagram Ads",
      "Google Ads",
      "Campaign Structure",
      "Audience Research",
      "Retargeting",
      "Creative Testing",
      "Budget Optimization",
      "Conversion Tracking",
    ],
  },
  {
    key: "B",
    title: "Analytics & Optimization",
    note: "Reading what actually happened.",
    items: [
      "Google Analytics 4",
      "Google Tag Manager",
      "Microsoft Clarity",
      "Shopify Analytics",
      "Conversion Rate Optimization",
      "Funnel Analysis",
      "Performance Reporting",
      "Excel / Sheets",
    ],
  },
  {
    key: "C",
    title: "Creative & Social Media",
    note: "The part that makes people stop.",
    items: [
      "Social Media Strategy",
      "Content Planning",
      "Creative Direction",
      "Graphic Design (Canva)",
      "Influencer Campaigns",
      "Brand Communication",
      "Notion",
    ],
  },
  {
    key: "D",
    title: "Automation & AI",
    note: "Removing the work that shouldn't need a human.",
    items: [
      "AI-Assisted Marketing Workflows",
      "Campaign Automation",
      "Workflow Development",
      "Marketing Process Optimization",
      "AI-Driven Reporting",
      "Pabbly & CRM Connections",
    ],
  },
];

export type ProcessStep = {
  num: string;
  title: string;
  text: string;
  outputs: string[];
};

export const processSteps: ProcessStep[] = [
  {
    num: "01",
    title: "Understand",
    text: "Understand the client's business, audience, objectives, and existing marketing performance.",
    outputs: ["Business model & margin", "Current numbers", "Definition of a qualified lead or sale"],
  },
  {
    num: "02",
    title: "Research",
    text: "Analyze competitors, customer behavior, market opportunities, and campaign data.",
    outputs: ["Competitor offers", "Audience pains & language", "Account & funnel audit"],
  },
  {
    num: "03",
    title: "Strategize",
    text: "Develop a marketing strategy, campaign structure, creative direction, and execution roadmap.",
    outputs: ["Channel & budget split", "Campaign map", "Creative angles & testing plan"],
  },
  {
    num: "04",
    title: "Execute & Optimize",
    text: "Launch campaigns, monitor performance, test creatives, and optimize based on data.",
    outputs: ["Launched campaigns", "Daily monitoring", "Weekly test read-outs"],
  },
  {
    num: "05",
    title: "Scale",
    text: "Identify profitable opportunities, improve efficiency, and scale successful strategies.",
    outputs: ["Budget scaling rules", "New markets or products", "Reporting cadence"],
  },
];
