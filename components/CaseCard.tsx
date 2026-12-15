import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/case-studies/types";

export default function CaseCard({ c }: { c: CaseStudy }) {
  const m = c.metrics;
  return (
    <article className="case-card">
      <Link
        href={`/work/${c.slug}`}
        className="case-card-shot"
        aria-label={`Open the ${c.brand} case file`}
      >
        <Image
          src={c.screenshots[0].src}
          alt={c.screenshots[0].alt}
          fill
          sizes="(max-width: 860px) 100vw, 50vw"
          style={{ objectFit: "cover", objectPosition: "left top" }}
        />
      </Link>

      <div className="case-card-meta">
        <span>
          {c.index} — {c.theme}
        </span>
        <span>{c.period}</span>
      </div>

      <h2>
        <Link href={`/work/${c.slug}`}>{c.brand}</Link>
      </h2>
      <p>{c.thesis}</p>

      <div className="case-card-foot">
        <div className="stat-mini">
          <div className="v">{m[0].value}</div>
          <div className="l">{m[0].label}</div>
        </div>
        <div className="stat-mini">
          <div className="v">{m[1].value}</div>
          <div className="l">{m[1].label}</div>
        </div>
        <Link href={`/work/${c.slug}`} className="arrow-link">
          Open case file
          <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
