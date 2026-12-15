"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { site, whatsappHref } from "@/data/site";

export default function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Active section indicator (home page only)
  useEffect(() => {
    if (!isHome) {
      setActive("");
      return;
    }
    const ids = site.nav.map((n) => n.id);
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.1, 0.3] }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const linkFor = useCallback(
    (hash: string) => (isHome ? hash : `/${hash}`),
    [isHome]
  );

  return (
    <>
      <header
        className={`nav ${scrolled || !isHome ? "is-scrolled" : ""}`}
        aria-label="Primary"
      >
        <div className="wrap nav-inner">
          <Link href="/" className="nav-brand" aria-label={`${site.name} — home`}>
            <span className="nav-mark" aria-hidden="true">
              {site.initials}
            </span>
            <span className="nav-name">
              {site.name}
              <small>Performance marketing</small>
            </span>
          </Link>

          <nav className="nav-links" aria-label="Sections">
            {site.nav.map((item) => (
              <a
                key={item.id}
                href={linkFor(item.href)}
                className={`nav-link ${isHome && active === item.id ? "is-active" : ""}`}
                aria-current={isHome && active === item.id ? "true" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a href={linkFor("#contact")} className="btn btn-signal btn-sm">
              Let&apos;s talk
              <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="nav-burger"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="menu-top">
              <span className="label">
                <span className="num">NZ</span>
                <span className="bar" aria-hidden="true" />
                Menu
              </span>
              <button
                type="button"
                className="menu-close"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                autoFocus
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <nav className="menu-links" aria-label="Mobile sections">
              {site.nav.map((item, i) => (
                <a
                  key={item.id}
                  href={linkFor(item.href)}
                  className="menu-link"
                  onClick={() => setOpen(false)}
                >
                  <span className="n">0{i + 1}</span>
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="menu-foot">
              <span>Direct</span>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.phoneHref}>{site.phoneDisplay}</a>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                WhatsApp ↗
              </a>
              <span style={{ marginTop: "0.8rem" }}>{site.location}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
