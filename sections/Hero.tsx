import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { site, whatsappHref } from "@/data/site";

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

          <p className="hero-byline">
            <b>{site.name}</b>
            <i aria-hidden="true" />
            <span>Senior Digital Marketing Manager · Performance Marketing Specialist</span>
          </p>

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

        <div className="hero-visual">
          <div className="hero-poster">
            <span className="hero-poster-back" aria-hidden="true" />
            <div className="hero-poster-img">
              <Image
                src="/images/neenad.jpg"
                alt="Portrait of Neenad Zulkanthiwar, performance marketing specialist"
                fill
                priority
                sizes="(max-width: 1023px) 70vw, 430px"
                style={{ objectFit: "cover", objectPosition: "50% 22%" }}
              />
            </div>
          </div>

          <div className="hero-orbit" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path
                  id="orbit-path"
                  d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
                />
              </defs>
              <text>
                <textPath href="#orbit-path">
                  PERFORMANCE MARKETING · 300+ CREATORS ·
                </textPath>
              </text>
            </svg>
            <span className="hero-orbit-core">
              <ArrowUpRight size={18} strokeWidth={1.9} aria-hidden="true" />
            </span>
          </div>

          <div className="hero-sticker">
            <b>300+</b>
            <span>influencers worked with — global &amp; local</span>
          </div>

          <div className="hero-caption">
            <span>{site.name}</span>
            <span>Nagpur, India · 2026</span>
          </div>
        </div>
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
