import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";
import { site } from "@/data/site";

export default function About() {
  // Drop a portrait at public/images/neenad.jpg and it replaces the monogram plate automatically.
  const hasPortrait = fs.existsSync(
    path.join(process.cwd(), "public", "images", "neenad.jpg")
  );

  return (
    <section className="sec ink" id="about" aria-label="About">
      <div className="wrap">
        <SectionHead
          num="02"
          label="About"
          title={
            <>
              Creative instinct. <em>Mathematical</em> accountability.
            </>
          }
        />

        <div className="about-grid">
          <Reveal>
            <div>
              <div className="plate-stage">
                <div className="plate">
                {hasPortrait ? (
                  <Image
                    src="/images/neenad.jpg"
                    alt={`Portrait of ${site.name}`}
                    fill
                    sizes="(max-width: 1023px) 360px, 440px"
                    style={{ objectFit: "cover", objectPosition: "50% 22%" }}
                    priority={false}
                  />
                ) : (
                  <span className="plate-mono" aria-hidden="true">
                    {site.initials}
                  </span>
                )}
                <div className="plate-tag">
                  <span>{site.initials}</span>
                  <span>Nagpur, IN</span>
                </div>
                </div>
              </div>
              <div className="plate-cap">
                <span>{site.name}</span>
                <span>3.7 yrs · Performance &amp; social</span>
              </div>
              <p className="plate-now">
                <span className="dot" aria-hidden="true" />
                Currently — Digital Marketing Executive, Shells Advertising
              </p>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <div className="about-copy">
                {site.about.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="cap-grid">
                {site.about.capabilities.map((c) => (
                  <div className="cap" key={c.n}>
                    <span className="n">{c.n}</span>
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <div className="tl-wrap">
          <div className="tl-top">
            <h3 className="h3">Experience so far</h3>
            <p className="label" style={{ color: "var(--muted-d)" }}>
              Mar 2023 → present · agency side
            </p>
          </div>

          {site.timeline.map((job, i) => (
            <Reveal key={job.role + job.period} delay={i * 0.04}>
              <div className="tl-row">
                <div className="tl-when">
                  <span>{job.period}</span>
                  {"current" in job && job.current ? (
                    <span className="tl-now">
                      <span className="dot" aria-hidden="true" />
                      Current
                    </span>
                  ) : null}
                </div>
                <div className="tl-role">
                  <h3>{job.role}</h3>
                  <p>{job.company}</p>
                </div>
                <div>
                  {job.points.length ? (
                    <ul className="tl-points">
                      {job.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="muted" style={{ fontSize: "0.95rem" }}>
                      Where the systems thinking came from — before moving into marketing full
                      time in 2023.
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
