"use client";

import { useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { site } from "@/data/site";
import { services } from "@/data/services";

type Fields = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  requirements: string;
  website: string;
};

type Errors = Partial<Record<keyof Fields, string>>;
type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "ok" }
  | { kind: "fallback"; mailto: string }
  | { kind: "error" };

const EMPTY: Fields = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  requirements: "",
  website: "",
};

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim()))
    e.email = "Enter a valid email address.";
  if (f.phone.trim() && f.phone.replace(/\D/g, "").length < 10)
    e.phone = "Enter a 10-digit number, or leave this blank.";
  if (!f.service) e.service = "Pick the service closest to your need.";
  if (f.requirements.trim().length < 10)
    e.requirements = "A sentence or two about the project helps.";
  return e;
}

export default function ContactForm() {
  const [form, setForm] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const set = (key: keyof Fields) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const brief = () =>
    [
      `Name: ${form.name.trim()}`,
      `Company / brand: ${form.company.trim() || "—"}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim() || "—"}`,
      `Service required: ${form.service}`,
      "",
      "Project requirements:",
      form.requirements.trim(),
    ].join("\n");

  const mailtoHref = () => {
    const subject = `Project enquiry — ${form.service}${
      form.company.trim() ? ` · ${form.company.trim()}` : ""
    }`;
    return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief())}`;
  };

  const waHref = () => {
    const text = `Hi Neenad, I'm ${form.name.trim() || "..."}${
      form.company.trim() ? ` from ${form.company.trim()}` : ""
    }. I'm interested in ${form.service || "digital marketing"}. ${form.requirements.trim()}`;
    return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    const keys = Object.keys(found) as (keyof Fields)[];
    if (keys.length) {
      requestAnimationFrame(() => document.getElementById(`cf-${keys[0]}`)?.focus());
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; reason?: string }
        | null;

      if (res.ok && data?.ok) {
        setStatus({ kind: "ok" });
        setForm(EMPTY);
        return;
      }

      if (res.status === 503 && data?.reason === "not_configured") {
        const href = mailtoHref();
        window.location.href = href;
        setStatus({ kind: "fallback", mailto: href });
        return;
      }
      setStatus({ kind: "error" });
    } catch {
      const href = mailtoHref();
      window.location.href = href;
      setStatus({ kind: "fallback", mailto: href });
    }
  };

  const sending = status.kind === "sending";
  const err = (k: keyof Fields) => (errors[k] ? "has-error" : "");

  return (
    <div className="form-card" id="brief">
      <div className="form-head">
        <h3>Start a conversation</h3>
        <span className="label" style={{ color: "var(--muted-d)" }}>
          Brief · 2 min
        </span>
      </div>

      <form onSubmit={onSubmit} noValidate>
        <div className="form-grid">
          <div className={`field ${err("name")}`}>
            <label htmlFor="cf-name">
              Name <i>*</i>
            </label>
            <input
              id="cf-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              value={form.name}
              onChange={set("name")}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "cf-name-err" : undefined}
            />
            {errors.name && (
              <span className="err" id="cf-name-err">
                {errors.name}
              </span>
            )}
          </div>

          <div className={`field ${err("company")}`}>
            <label htmlFor="cf-company">Company / brand</label>
            <input
              id="cf-company"
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Brand or business name"
              value={form.company}
              onChange={set("company")}
            />
          </div>

          <div className={`field ${err("email")}`}>
            <label htmlFor="cf-email">
              Email <i>*</i>
            </label>
            <input
              id="cf-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={form.email}
              onChange={set("email")}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "cf-email-err" : undefined}
            />
            {errors.email && (
              <span className="err" id="cf-email-err">
                {errors.email}
              </span>
            )}
          </div>

          <div className={`field ${err("phone")}`}>
            <label htmlFor="cf-phone">Phone / WhatsApp</label>
            <input
              id="cf-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 00000 00000"
              value={form.phone}
              onChange={set("phone")}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "cf-phone-err" : undefined}
            />
            {errors.phone && (
              <span className="err" id="cf-phone-err">
                {errors.phone}
              </span>
            )}
          </div>

          <div className={`field full ${err("service")}`}>
            <label htmlFor="cf-service">
              Service required <i>*</i>
            </label>
            <select
              id="cf-service"
              name="service"
              value={form.service}
              onChange={set("service")}
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? "cf-service-err" : undefined}
            >
              <option value="">Select the closest fit…</option>
              {services.map((s) => (
                <option key={s.id} value={s.title}>
                  {s.title}
                </option>
              ))}
              <option value="Not sure yet — let's talk">Not sure yet — let&apos;s talk</option>
            </select>
            {errors.service && (
              <span className="err" id="cf-service-err">
                {errors.service}
              </span>
            )}
          </div>

          <div className={`field full ${err("requirements")}`}>
            <label htmlFor="cf-requirements">
              Project requirements <i>*</i>
            </label>
            <textarea
              id="cf-requirements"
              name="requirements"
              placeholder="What are you selling, where are you today, and what does success look like in the next 90 days?"
              value={form.requirements}
              onChange={set("requirements")}
              aria-invalid={Boolean(errors.requirements)}
              aria-describedby={errors.requirements ? "cf-req-err" : undefined}
            />
            {errors.requirements && (
              <span className="err" id="cf-req-err">
                {errors.requirements}
              </span>
            )}
          </div>

          <div className="hp" aria-hidden="true">
            <label htmlFor="cf-website">Website</label>
            <input
              id="cf-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={set("website")}
            />
          </div>
        </div>

        <div className="form-foot">
          <button type="submit" className="btn btn-signal" disabled={sending}>
            {sending ? "Sending…" : "Send inquiry"}
            <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <a
            href={waHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            <MessageCircle size={16} strokeWidth={1.6} aria-hidden="true" />
            Send on WhatsApp
          </a>
          <p className="form-note">
            No lists, no spam — your brief comes straight to me and I reply personally.
          </p>
        </div>

        {status.kind === "ok" && (
          <p className="form-status ok" role="status">
            Thanks — your brief is in my inbox. I&apos;ll reply within one business day, usually
            sooner.
          </p>
        )}
        {status.kind === "fallback" && (
          <p className="form-status warn" role="status">
            One step left: your email app should have opened with this brief ready to send — press
            Send there. If nothing opened,{" "}
            <a href={status.mailto}>open the email draft</a> or write to{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        )}
        {status.kind === "error" && (
          <p className="form-status error" role="alert">
            Something blocked that submission. Your message wasn&apos;t sent — please email{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a> or use WhatsApp above.
          </p>
        )}
      </form>
    </div>
  );
}
