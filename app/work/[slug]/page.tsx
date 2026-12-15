import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import ScreenshotGallery from "@/components/ScreenshotGallery";
import { caseStudies, getCaseStudy, getNextCaseStudy } from "@/case-studies";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return { title: "Case file not found" };
  const first = c.screenshots[0];
  return {
    title: `${c.brand} — ${c.theme}`,
    description: c.thesis,
    alternates: { canonical: `/work/${c.slug}` },
    openGraph: {
      title: `${c.brand} — case file`,
      description: c.thesis,
      url: `/work/${c.slug}`,
      images: [{ url: first.src, width: first.width, height: first.height, alt: first.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${c.brand} — case file`,
      description: c.thesis,
      images: [first.src],
    },
  };
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();

  const next = getNextCaseStudy(c.slug);

  return (
    <article>
      <header className="case-hero" id="top">
        <div className="wrap">
          <nav className="case-crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/work">Work</Link>
            <span>/</span>
            <span>Case {c.index}</span>
          </nav>

          <h1 className="case-title">{c.brand}</h1>
          <p className="case-thesis">{c.thesis}</p>

          <div className="case-meta">
            <span>
              Industry · <b>{c.industry}</b>
            </span>
            <span>
              Window · <b>{c.period}</b>
            </span>
            <span>
              Focus · <b>{c.theme}</b>
            </span>
            <span>
              Source · <b>{c.account}</b>
            </span>
          </div>

          <div className="case-metrics">
            {c.metrics.map((m) => (
              <div className="case-metric" key={m.label}>
                <div className="v">{m.value}</div>
                <div className="l">{m.label}</div>
                {m.note ? <div className="n">{m.note}</div> : null}
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className="case-body paper">
        <div className="wrap">
          <section className="case-block" aria-labelledby="case-brief">
            <div>
              <p className="case-kicker">
                <span className="num">01</span> The brief
              </p>
              <h2 className="case-block-title" id="case-brief">
                Objective &amp; challenge
              </h2>
            </div>
            <div className="case-copy">
              <div className="case-two">
                <div>
                  <h3 className="case-sub">
                    <span className="tag">Objective</span>
                  </h3>
                  <p>{c.objective}</p>
                </div>
                <div>
                  <h3 className="case-sub">
                    <span className="tag">Challenge</span>
                  </h3>
                  <p>{c.challenge}</p>
                </div>
              </div>
            </div>
          </section>

          <section className="case-block" aria-labelledby="case-strategy">
            <div>
              <p className="case-kicker">
                <span className="num">02</span> Strategy
              </p>
              <h2 className="case-block-title" id="case-strategy">
                How the account was built
              </h2>
            </div>
            <div className="case-copy">
              <ol className="num-list">
                {c.strategy.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>
          </section>

          <section className="case-block" aria-labelledby="case-exec">
            <div>
              <p className="case-kicker">
                <span className="num">03</span> Execution &amp; optimisation
              </p>
              <h2 className="case-block-title" id="case-exec">
                What shipped, and what changed
              </h2>
            </div>
            <div className="case-copy">
              <div className="case-two">
                <div>
                  <h3 className="case-sub">
                    <span className="tag">Execution</span>Campaigns out the door
                  </h3>
                  <ul className="dash-list">
                    {c.execution.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="case-sub">
                    <span className="tag">Optimisation</span>The read, and the next move
                  </h3>
                  <ul className="dash-list">
                    {c.optimization.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="case-block" aria-labelledby="case-results">
            <div>
              <p className="case-kicker">
                <span className="num">04</span> Results
              </p>
              <h2 className="case-block-title" id="case-results">
                What the totals said
              </h2>
            </div>
            <div className="case-copy">
              <div className="table-cap">
                <span className="t">{c.results.caption}</span>
                <span className="h">Scroll table sideways to read all columns →</span>
              </div>

              <div className="table-scroll">
                <table className="restable">
                  <thead>
                    <tr>
                      {c.results.columns.map((col) => (
                        <th scope="col" key={col}>
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {c.results.rows.map((row, ri) => (
                      <tr key={`${c.slug}-row-${ri}`}>
                        {row.map((cell, ci) =>
                          ci === 0 ? (
                            <th scope="row" key={ci} style={{ textAlign: "left", fontFamily: "inherit", fontSize: "inherit", letterSpacing: 0, textTransform: "none", color: "inherit", fontWeight: 500, whiteSpace: "normal", padding: "0.85rem 0.9rem" }}>
                              {cell}
                            </th>
                          ) : (
                            <td key={ci}>{cell}</td>
                          )
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {c.results.footnote ? <p className="table-note">{c.results.footnote}</p> : null}

              <h3 className="case-sub" style={{ marginTop: "2.4rem" }}>
                <span className="tag">The receipts</span>Ads Manager screenshots — click any image to enlarge
              </h3>
              <ScreenshotGallery shots={c.screenshots} />
            </div>
          </section>

          <Reveal>
            <div className="takeaway" style={{ marginTop: "1.5rem" }}>
              <span className="k">05 · Takeaway</span>
              <p>{c.takeaway}</p>
            </div>
          </Reveal>

          <p className="source-note">{c.sourceNote}</p>

          <div className="case-next">
            <div>
              <p className="case-kicker">
                <span className="num">Next</span> Case {next.index}
              </p>
              <Link href={`/work/${next.slug}`} className="nbrand" style={{ marginTop: "0.8rem" }}>
                {next.brand}
                <ArrowUpRight size={28} strokeWidth={1.4} aria-hidden="true" />
              </Link>
            </div>
            <Link href="/work" className="arrow-link">
              <ArrowLeft size={14} aria-hidden="true" />
              All case files
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
