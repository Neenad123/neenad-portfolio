/**
 * Central personal + contact data.
 * Update anything here and every section, the footer and metadata pick it up.
 */

export const site = {
  name: "Neenad Zulkanthiwar",
  firstName: "Neenad",
  initials: "NZ",
  role: "Senior Digital Marketing Manager · Performance Marketing Specialist",
  positioning: [
    "Senior Digital Marketing Manager",
    "Performance Marketing Specialist",
    "AI-Driven Marketing Strategist",
  ],
  url: "https://neenad-portfolio.vercel.app",
  email: "zneenad@gmail.com",
  phone: "8421563956",
  phoneDisplay: "+91 84215 63956",
  phoneHref: "tel:+918421563956",
  whatsappNumber: "918421563956",
  whatsappMessage:
    "Hi Neenad, I found your portfolio and would like to talk about growing my business through digital marketing.",
  location: "Nagpur, Maharashtra · India",
  coordinates: "21.1458° N, 79.0882° E",
  timezone: "IST · UTC +5:30",
  availability: "Booking new projects — Jan 2027",
  availabilityNote: "Open to select freelance mandates and senior performance marketing roles.",
  hero: {
    titleLines: ["Turning", "marketing into", "measurable", "growth."],
    // Rendered as: Turning marketing into *measurable* growth.
    subtitle:
      "I help businesses grow through performance-driven marketing strategies, high-converting advertising campaigns, compelling creatives, and data-backed decision-making.",
    primaryCta: { label: "View my work", href: "#work" },
    secondaryCta: { label: "Let's work together", href: "#contact" },
  },
  about: {
    paragraphs: [
      "I'm a digital marketing professional focused on building strategies that connect creative execution with measurable business outcomes.",
      "My experience spans performance marketing, ecommerce growth, lead generation, social media management, and brand development — across 20+ active Meta and Google accounts in India, the US and the UK, and creator campaigns with 300+ influencers globally and locally.",
      "I believe successful marketing isn't just about generating impressions, clicks, or leads. It's about understanding the customer journey, identifying growth opportunities, improving conversion rates, and making every marketing investment more accountable.",
    ],
    capabilities: [
      {
        n: "01",
        title: "Strategic thinking",
        text: "Understanding business goals and translating them into marketing strategies.",
      },
      {
        n: "02",
        title: "Performance execution",
        text: "Building, managing, testing, and optimizing campaigns across Meta and Google.",
      },
      {
        n: "03",
        title: "Data-driven growth",
        text: "Using analytics and performance insights to make better marketing decisions.",
      },
    ],
  },
  timeline: [
    {
      period: "Apr 2026 — Present",
      role: "Digital Marketing Executive",
      company: "Shells Advertising Pvt Ltd",
      points: [
        "Manages a portfolio of 20+ active Meta and Google advertising accounts across India and the US.",
        "Oversees monthly ad budgets exceeding $1M with daily performance tracking and budget control.",
        "Streamlined onboarding and proposal workflows; builds long-term client relationships through proactive reporting and strategic recommendations.",
      ],
      current: true,
    },
    {
      period: "Nov 2023 — Apr 2026",
      role: "Social Media Executive",
      company: "Centurysoft Pvt Ltd",
      points: [
        "Managed and mentored a team of 6+ social media executives.",
        "Planned, launched and optimised full-funnel Meta campaigns for D2C and ecommerce brands across the US and UK, with monthly ad budgets of $10k+.",
        "Built first-party Custom Audiences and Lookalikes, and ran A/B tests on creatives, copy and placements against CTR, CPC, CPA and ROAS.",
      ],
    },
    {
      period: "Mar 2023 — Oct 2023",
      role: "Social Media Manager",
      company: "Darzata",
      points: [
        "Grew Instagram followers 100% in three months through influencer partnerships and targeted growth strategies.",
        "Coordinated 15+ influencers and built monthly content calendars; engagement rose 25%.",
        "Implemented structured KPI reporting for engagement, follower growth and lead generation.",
      ],
    },
    {
      period: "2017 — 2021",
      role: "B.Tech, Mechanical Engineering",
      company: "GH Raisoni College of Engineering, Nagpur",
      points: [],
    },
  ],
  /** Add LinkedIn / Instagram URLs here and they appear in the hero links, contact block and footer. */
  socials: [
    { label: "LinkedIn", href: "" },
    { label: "Instagram", href: "" },
  ],
  nav: [
    { label: "Work", href: "#work", id: "work" },
    { label: "Services", href: "#services", id: "services" },
    { label: "About", href: "#about", id: "about" },
    { label: "Expertise", href: "#expertise", id: "expertise" },
    { label: "Process", href: "#process", id: "process" },
    { label: "Contact", href: "#contact", id: "contact" },
  ],
} as const;

export const whatsappHref = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  site.whatsappMessage
)}`;
