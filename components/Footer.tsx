import Link from "next/link";
import { site, whatsappHref } from "@/data/site";
import { services } from "@/data/services";

const year = 2026;

export default function Footer() {
  const socials = site.socials.filter((s) => s.href);

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="nav-mark" aria-hidden="true">
              {site.initials}
            </span>
            <p>
              Performance marketing, ecommerce growth and lead generation for brands that want
              numbers they can defend.
            </p>
            <p style={{ marginTop: "0.9rem", color: "var(--muted-d)", fontFamily: "var(--font-mono)", fontSize: "10.5px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
              {site.location}
            </p>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            {site.nav.map((item) => (
              <Link key={item.id} href={`/${item.href}`}>
                {item.label}
              </Link>
            ))}
            <Link href="/work">All case files</Link>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            {services.slice(0, 5).map((s) => (
              <Link key={s.id} href="/#services">{s.title}</Link>
            ))}
          </div>

          <div className="footer-col">
            <h4>Direct</h4>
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
            <p style={{ color: "var(--muted-d)" }}>{site.timezone}</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {site.name}. All rights reserved.
          </span>
          <span>
            <a href="#top">Back to top ↑</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
