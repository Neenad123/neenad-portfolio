import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHead from "@/components/SectionHead";
import WorkExplorer, { type WorkItem } from "@/components/WorkExplorer";
import { caseStudies } from "@/case-studies";

export default function Work() {
  const items: WorkItem[] = caseStudies.map((c) => ({
    slug: c.slug,
    index: c.index,
    brand: c.brand,
    industry: c.industry,
    period: c.period,
    thesis: c.thesis,
    summary: c.summary,
    image: c.screenshots[0].src,
    imageAlt: c.screenshots[0].alt,
    metrics: c.metrics.map((m) => ({ value: m.value, label: m.label })),
  }));

  return (
    <section className="sec ink" id="work" aria-label="Selected work">
      <div className="wrap">
        <SectionHead
          num="04"
          label="Selected work"
          title={
            <>
              Case files, <em>with receipts.</em>
            </>
          }
          lede="Seven Meta ad accounts, 2025–2026. Each file tells the same story the dashboard does: the objective, how the account was structured, and what the totals actually said. Screenshots are unedited."
        />

        <WorkExplorer items={items} />

        <div className="work-all">
          <p className="lede muted" style={{ maxWidth: "46ch" }}>
            Every case file embeds the Ads Manager screenshot its numbers were transcribed from.
            Open one, enlarge it, and check the figures yourself.
          </p>
          <Link href="/work" className="btn btn-ghost btn-sm">
            View all case files
            <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
