import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="nf ink" id="top">
      <div className="wrap">
        <p className="label">
          <span className="num">404</span>
          <span className="bar" aria-hidden="true" />
          <span>Page not found</span>
        </p>
        <div className="nf-code">404</div>
        <h1 className="h2" style={{ marginTop: "1rem", maxWidth: "16ch" }}>
          This campaign went <em>off-platform.</em>
        </h1>
        <p className="lede muted" style={{ marginTop: "1rem", maxWidth: "46ch" }}>
          The page you were looking for doesn&apos;t exist or has moved. The case files are a good
          place to pick the thread back up.
        </p>
        <div className="hero-ctas">
          <Link href="/" className="btn btn-signal">
            <ArrowLeft size={15} aria-hidden="true" />
            Back to home
          </Link>
          <Link href="/work" className="btn btn-ghost">
            View case files
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
