import type { Metadata } from "next";
import Link from "next/link";
import CaseCard from "@/components/CaseCard";
import { caseStudies, caseTotals } from "@/case-studies";
import { ledgerTotals } from "@/data/stats";

export const metadata: Metadata = {
  title: "Case files",
  description:
    "Seven Meta Ads Manager case files — spend, impressions, leads and ROAS transcribed from unedited screenshots. D2C ecommerce, real estate, retail, education and B2B.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <header className="case-hero" id="top">
        <div className="wrap" style={{ paddingBottom: "clamp(2.2rem, 5vw, 4.4rem)" }}>
          <p className="case-crumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Work</span>
          </p>
          <h1 className="case-title" style={{ maxWidth: "16ch" }}>
            Seven accounts. <em style={{ color: "var(--signal)" }}>Unedited</em> receipts.
          </h1>
          <p className="case-thesis">
            Meta Ads Manager totals, transcribed exactly as the screen shows them. Every case file
            below holds the screenshot its numbers came from — open one, enlarge it and read it
            yourself.
          </p>
          <div className="case-meta">
            <span>
              <b>{caseTotals.cases}</b> case files
            </span>
            <span>
              <b>{caseTotals.screenshots}</b> unedited screenshots
            </span>
            <span>
              <b>{ledgerTotals.spendLabel}</b> verified spend
            </span>
            <span>
              <b>110.9M+</b> impressions
            </span>
          </div>
        </div>
      </header>

      <section className="sec ink" aria-label="All case files" style={{ paddingTop: "clamp(2.4rem, 5vw, 4.2rem)" }}>
        <div className="wrap">
          <div className="cases-grid">
            {caseStudies.map((c) => (
              <CaseCard key={c.slug} c={c} />
            ))}
          </div>
          <p className="snap-note" style={{ marginTop: "1.6rem", color: "var(--muted-d)" }}>
            Goyal Mohta Developers&apos; account total is not displayed in its screenshot, so that
            case file reports only the seven visible campaign rows and is excluded from the
            aggregate spend and impressions above. All other figures are the total rows shown in
            Meta Ads Manager.
          </p>
        </div>
      </section>
    </>
  );
}
