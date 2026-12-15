import { ArrowDown, ArrowUpRight } from "lucide-react";
import HeroChart from "@/components/HeroChart";
import { site, whatsappHref } from "@/data/site";
import { ledgerTotals } from "@/data/stats";

export default function Hero() {
  const socials = site.socials.filter((s) => s.href);

  return (
    <section className="hero" id="top" aria-label="Introduction">
      <div className="wrap hero-grid">
        <div className="hero-main">
          <div className="hero-eyebrow">
            <span className="pill">
              <span className="dot" aria-hidden="true" />
              {site.availability}
            </span>
            <span>{site.location}</span>
          </div>

          <h1 className="hero-h1">
            Turning
            <br />
            marketing into
            <br />
            <em>measurable</em>
            <br />
            growth.
          </h1>

          <p className="hero-sub">{site.hero.subtitle}</p>

          <div className="hero-ctas">
            <a href="#work" className="btn btn-signal">
              {site.hero.primaryCta.label}
              <ArrowDown size={16} strokeWidth={1.8} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-ghost">
              {site.hero.secondaryCta.label}
              <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-meta">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.phoneHref}>{site.phoneDisplay}</a>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <aside className="hero-panel" aria-label="Verified performance ledger">
          <div className="hero-panel-top">
            <span>Ledger 01 · Meta Ads Manager</span>
            <span className="hist">
              <span className="dot" style={{ animation: "none", boxShadow: "none" }} aria-hidden="true" />
              Verified
            </span>
          </div>

          <div className="hero-big">₹33.3L+</div>
          <p className="hero-panel-cap">
            tracked ad spend across {ledgerTotals.accountsWithTotals} accounts — read from Ads Manager
            total rows, not estimated.
          </p>

          <HeroChart />

          <div className="hero-panel-list">
            <div>
              <span>Impressions delivered</span>
              <span>110.9M+</span>
            </div>
            <div>
              <span>Ad accounts in the case files</span>
              <span>07</span>
            </div>
            <div>
              <span>Best cost per lead</span>
              <span>₹48.29</span>
            </div>
          </div>

          <a href="#snapshot" className="hero-panel-link">
            See the proof
            <ArrowDown size={13} aria-hidden="true" />
          </a>
        </aside>
      </div>

      <div className="wrap">
        <div className="hero-foot">
          <a href="#snapshot" className="scroll-cue" aria-label="Scroll to the performance snapshot">
            <i aria-hidden="true" />
            Scroll
          </a>
          <span className="hero-foot-meta">
            Creative strategy · Performance marketing · Measurable growth
          </span>
          <span>{site.coordinates}</span>
        </div>
      </div>
    </section>
  );
}
