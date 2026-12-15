import { ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { site, whatsappHref } from "@/data/site";

export default function Contact() {
  const socials = site.socials.filter((s) => s.href);

  return (
    <section className="sec ink" id="contact" aria-label="Contact">
      <div className="wrap contact-grid">
        <div>
          <p className="label">
            <span className="num">09</span>
            <span className="bar" aria-hidden="true" />
            <span>Contact</span>
          </p>
          <h2 className="contact-h">
            Have a business to grow? <em>Let&apos;s talk strategy.</em>
          </h2>
          <p className="lede contact-sub">
            Whether you&apos;re looking to scale your ecommerce business, generate qualified leads,
            improve advertising performance, or build a stronger digital presence, let&apos;s
            explore what&apos;s possible.
          </p>

          <div className="channels">
            <div className="channel">
              <span className="k">Email</span>
              <a href={`mailto:${site.email}`} className="v channel-link">
                {site.email}
                <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
            <div className="channel">
              <span className="k">WhatsApp</span>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="v channel-link"
              >
                Message me directly
                <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
            <div className="channel">
              <span className="k">Phone</span>
              <a href={site.phoneHref} className="v channel-link">
                {site.phoneDisplay}
              </a>
            </div>
            <div className="channel">
              <span className="k">Based in</span>
              <span className="v">
                {site.location} · {site.timezone}
              </span>
            </div>
            {socials.map((s) => (
              <div className="channel" key={s.label}>
                <span className="k">{s.label}</span>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v channel-link"
                >
                  Open profile
                  <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>

          <p className="contact-avail">
            <span className="dot" aria-hidden="true" />
            {site.availability}
          </p>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
