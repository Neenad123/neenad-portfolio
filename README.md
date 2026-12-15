# Neenad Zulkanthiwar — Performance Marketing Portfolio

Premium editorial portfolio for Neenad Zulkanthiwar: Senior Digital Marketing Manager, Performance Marketing Specialist and AI-Driven Marketing Strategist (Nagpur, India).

**Live:** https://neenad-portfolio.vercel.app · **Repo:** https://github.com/Neenad123/neenad-portfolio

Every performance figure on this site is transcribed from a real Meta Ads Manager screenshot that is published unedited inside the matching case file. Nothing is modelled, extrapolated or invented.

---

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, TypeScript, Turbopack) |
| UI | React 19 |
| Styling | Tailwind CSS v4 + hand-written design system in `app/globals.css` |
| Motion | Framer Motion (scroll reveals, counters, lightbox, mobile menu) |
| Icons | Lucide |
| Fonts | Self-hosted via Fontsource: Instrument Serif, Inter Tight, JetBrains Mono |
| Images | `next/image` with local optimisation (sharp) |
| OG image | Generated at build time by `app/opengraph-image.tsx` (next/og) |
| Contact API | `app/api/contact/route.ts` (Node runtime, honeypot, validation, optional webhook) |
| Deployment | Vercel (Git push → build), GitHub `Neenad123/neenad-portfolio` |

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run typecheck  # tsc --noEmit
```

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: Hero, Trust marquee, Performance snapshot + account ledger, About + experience, Services (interactive), Selected work explorer, Social portfolio (filterable), Expertise, Process, Contact |
| `/work` | All seven case files as an editorial grid |
| `/work/[slug]` | Full case file: objective, challenge, strategy, execution, optimisation, results table, screenshot gallery with lightbox, takeaway, next case |
| `/opengraph-image` | Build-time 1200×630 social card |
| `/api/contact` | POST endpoint for the contact form |

## Where to edit content

Everything editable lives in data files — no component surgery required.

| File | Controls |
| --- | --- |
| `data/site.ts` | Name, role, email, phone, WhatsApp, availability, hero copy, about paragraphs, capabilities, career timeline, nav, social links |
| `data/services.ts` | 9 services (title, description, deliverables, icon, optional proof link), expertise groups, 5 process steps |
| `data/stats.ts` | Hero chart data, snapshot counters, account ledger rows + totals |
| `data/social.ts` | 11 social portfolio entries (followers snapshot, industry, scope, outcome, Instagram URL) |
| `case-studies/*.ts` | One file per case file (all copy, metrics, results table, screenshots, takeaway, source note) |
| `data/testimonials.ts` | Hidden until populated |
| `data/creatives.ts` | Hidden until populated |

### Common edits

- **Profile photo:** save a portrait (4:5, ~1200×1500) as `public/images/neenad.jpg`. The monogram plate on the About section is replaced automatically.
- **LinkedIn / Instagram:** add the URLs to `socials` in `data/site.ts`. Entries with an empty `href` are skipped everywhere (hero, contact, footer) so there are no dead links.
- **Testimonials:** add genuine, attributable entries (`quote`, `name`, `role`, optional `source`) to `data/testimonials.ts`. The section is hidden while the array is empty and appears automatically once it has entries.
- **Creative gallery:** drop images into `public/creatives/`, list them in `data/creatives.ts` (`src`, `title`, `category`, `brand`, `width`, `height`). The section stays hidden while the list is empty; when populated it renders a filterable masonry with the same lightbox.
- **New case file:** copy a file in `case-studies/`, save screenshots into `public/case-studies/`, register the export in `case-studies/index.ts`, and (if it has a visible total row) add a ledger row + counter totals in `data/stats.ts`.

## Contact form

The form validates in the browser (name, email, phone, service, requirements, honeypot) and posts JSON to `/api/contact`.

1. **Server-side delivery (recommended):** create a webhook (Formspree, Make, Zapier, your own CRM/email API) and set these environment variables in Vercel (Project → Settings → Environment Variables):

   | Variable | Purpose |
   | --- | --- |
   | `CONTACT_WEBHOOK_URL` | Receives `{ source, submittedAt, name, company, email, phone, service, requirements }` as JSON POST |
   | `CONTACT_WEBHOOK_SECRET` | Optional — sent as `Authorization: Bearer <secret>` |

2. **No webhook configured:** the API responds `503 { reason: "not_configured" }` and the browser opens the visitor's email app with the brief pre-filled (`mailto:zneenad@gmail.com`), showing clear instructions. Nothing is silently dropped and the form never claims a false success.
3. **WhatsApp:** a second button opens `wa.me/918421563956` with the brief pre-filled from the filled fields.

## How the numbers were verified

| Account (as labelled in Ads Manager) | Screenshot | Total spend | Impressions | Notes |
| --- | --- | --- | --- | --- |
| Karan Sharma — campaigns titled "Marshalls" | `marshalls-campaigns.jpg`, `marshalls-total.jpg` | ₹20,31,983.60 | 41,661,292 | 1 Apr – 30 Jul 2026, 212 campaigns |
| Bharat Furnitures | `bharat-furnitures-campaigns.jpg` | ₹3,97,915.51 | 4,098,484 | 1 Aug 2025 – 30 Jul 2026, 41 campaigns |
| Knilot Shopdeck | `knilot-overview.jpg`, `knilot-funnel.jpg` | ₹65,751.33 | 19,789 | 9 website purchases per first view; ₹95,945.26 purchase value; 1.46× ROAS |
| Mount Litera School | `mount-litera-campaigns.jpg` | ₹2,67,243.03 | 56,946,774 | 1 Feb 2025 – 30 Jul 2026, 61 campaigns |
| Bajaj PEB (via Ravi BM) | `bajaj-peb-campaigns.jpg` | ₹1,04,290.55 | 1,002,908 | 1 Dec 2025 – 30 Jul 2026, 21 campaigns |
| RCP Infratech x VIP | `rcp-infratech-campaigns.jpg` | ₹4,64,232.75 | 7,207,447 | 1 Sep 2025 – 30 Jul 2026, 91 campaigns |
| Goyal Mohta BM Ads | `goyal-mohta-campaigns.png` | not displayed | 737,695 (7 visible campaigns) | 1 May – 21 Sep 2026; excluded from aggregate totals |

Aggregates (`₹33,31,416.77` spend, `110,936,694` impressions) are the sum of the six accounts whose total row is visible. Some accounts advertise the same brand/holding group, so the aggregate is a sum of account totals, not a statement of unique brand spend.

Known source quirks left visible on purpose:

- Knilot's second screenshot labels 12 "purchases" against 9 "website purchases" in the first view; both figures are left as shown and explained in the case footnote.
- Ads Manager does not sum mixed result types, so campaign-level lead totals ("3,926 leads", "502 leads", "732 leads", "187 leads") are arithmetic additions of the visible rows and are labelled as such.
- Goyal Mohta's total row is cut off in the capture; its case file reports only the seven visible campaigns and is excluded from the aggregate.

## Design system (quick reference)

- Palette: ink `#0a0b0d`, paper `#f2efe7`, signal lime `#d7f94b`; hairlines at 8–17% opacity. No purple gradients, no glassmorphism, no rounded card stacks.
- Type: Instrument Serif for display/editorial headings (with italic used as the accent voice), Inter Tight for UI/body, JetBrains Mono for labels and numerals.
- Rhythm: alternating ink/paper bands with oversized section numerals, a typographic marquee of client names (no invented logos), a ledger-style data table and a dashboard panel built from real CPL values.
- Motion: scroll reveals, count-up metrics, marquee, hero bar chart hover, line-drawn lightbox, page intro curtain (once per session). Everything respects `prefers-reduced-motion`.
- Accessibility: skip link, semantic landmarks, focus-visible outlines, aria state on tabs/filters/accordions, keyboard support for lightbox (Esc/←/→) and case tabs (↑↓←→), 4.5:1+ contrast for body copy, 44px mobile menu targets.

## Deploy

```bash
git push origin main
```

Vercel project is linked to `Neenad123/neenad-portfolio`; every push to `main` builds and deploys to production. No build-time environment variables are required; add `CONTACT_WEBHOOK_URL` (and optional `CONTACT_WEBHOOK_SECRET`) to enable server-side form delivery.

## Folder map

```
app/                  routes, layout, globals.css, api/contact, opengraph-image, sitemap, robots, icon
components/           Nav, Footer, Intro, ScrollProgress, Reveal, Counter, HeroChart, Marquee,
                      SectionHead, ScreenshotGallery (+ Lightbox portal), ServiceExplorer,
                      WorkExplorer, SocialDirectory, ProcessSteps, ContactForm, CaseCard
sections/             Hero, Trust, Snapshot, About, Services, Work, Social, Expertise, Process,
                      Testimonials (hidden), Creatives (hidden), Contact
case-studies/         types.ts + seven case files + index.ts
data/                 site.ts, services.ts, stats.ts, social.ts, testimonials.ts, creatives.ts
public/case-studies/  unedited Ads Manager screenshots
public/images/        add neenad.jpg here
public/social-media/  (reserved for social creatives)
public/creatives/     add creative gallery images here
public/references/    (reserved for design references)
```
