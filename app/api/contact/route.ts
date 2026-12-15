import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Payload = {
  name?: unknown;
  company?: unknown;
  email?: unknown;
  phone?: unknown;
  service?: unknown;
  requirements?: unknown;
  website?: unknown;
};

const str = (v: unknown, max = 4000) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, reason: "bad_json" }, { status: 400 });
  }

  // Honeypot: bots fill every field. Pretend success, store nothing.
  if (str(body.website)) {
    return NextResponse.json({ ok: true });
  }

  const lead = {
    name: str(body.name, 120),
    company: str(body.company, 160),
    email: str(body.email, 200),
    phone: str(body.phone, 40),
    service: str(body.service, 160),
    requirements: str(body.requirements, 4000),
  };

  const errors: Record<string, string> = {};
  if (lead.name.length < 2) errors.name = "Name is required.";
  if (!EMAIL.test(lead.email)) errors.email = "A valid email is required.";
  if (!lead.service) errors.service = "Service is required.";
  if (lead.requirements.length < 10) errors.requirements = "Please describe the project.";
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, reason: "validation", errors }, { status: 400 });
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    // No delivery destination configured — the browser falls back to a pre-filled email.
    return NextResponse.json({ ok: false, reason: "not_configured" }, { status: 503 });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.CONTACT_WEBHOOK_SECRET
          ? { Authorization: `Bearer ${process.env.CONTACT_WEBHOOK_SECRET}` }
          : {}),
      },
      body: JSON.stringify({
        source: "neenad-portfolio",
        submittedAt: new Date().toISOString(),
        ...lead,
      }),
      signal: AbortSignal.timeout(9000),
    });
    if (!res.ok) throw new Error(`webhook ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, reason: "delivery_failed" }, { status: 502 });
  }
}
