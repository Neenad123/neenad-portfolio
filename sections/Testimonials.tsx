import SectionHead from "@/components/SectionHead";
import { showTestimonials, testimonials } from "@/data/testimonials";

/**
 * Hidden while data/testimonials.ts is empty. Add real, attributable feedback there
 * (quote, name, role, optional source link) and the section appears.
 */
export default function Testimonials() {
  if (!showTestimonials) return null;

  return (
    <section className="sec ink" id="testimonials" aria-label="Client feedback">
      <div className="wrap">
        <SectionHead
          num="—"
          label="Client feedback"
          title={
            <>
              What clients <em>actually said.</em>
            </>
          }
          lede="Only genuine, attributable feedback is published here — shared with permission."
        />
        <div className="exp-grid">
          {testimonials.map((t) => (
            <figure className="exp-card" key={`${t.name}-${t.quote.slice(0, 16)}`}>
              <blockquote
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(1.4rem, 2.2vw, 2rem)",
                  lineHeight: 1.3,
                  margin: 0,
                }}
              >
                “{t.quote}”
              </blockquote>
              <figcaption
                style={{
                  marginTop: "1.2rem",
                  fontFamily: "var(--font-mono)",
                  fontSize: 10.5,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--muted-d)",
                }}
              >
                {t.name} — {t.role}
                {t.source ? (
                  <>
                    {" · "}
                    <a href={t.source} target="_blank" rel="noopener noreferrer" style={{ color: "var(--signal)" }}>
                      Source
                    </a>
                  </>
                ) : null}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
