import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHead from "@/components/SectionHead";
import Counter from "@/components/Counter";
import HeroChart from "@/components/HeroChart";
import Reveal from "@/components/Reveal";
import {
  ledgerRows,
  ledgerTotals,
  snapshotMetrics,
} from "@/data/stats";

export default function Snapshot() {
  const maxSpend = Math.max(...ledgerRows.map((r) => r.spend ?? 0));

  return (
    <section className="sec paper" id="snapshot" aria-label="Performance snapshot">
      <div className="wrap">
        <SectionHead
          num="01"
          label="Performance snapshot"
          title={
            <>
              Proof, <em>not promises.</em>
            </>
          }
          lede="Every total on this page is read from the Meta Ads Manager account it belongs to. The original screenshots are published unedited inside each case file — check the arithmetic yourself."
        />

        <Reveal>
          <div className="stats-grid">
            {snapshotMetrics.map((m) => (
              <div className="stat" key={m.label}>
                <div className="stat-v">
                  <Counter
                    value={m.value}
                    prefix={m.prefix}
                    suffix={m.suffix}
                    decimals={m.decimals}
                  />
                </div>
                <div className="stat-l">{m.label}</div>
                <div className="stat-n">{m.note}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="signal">
          <div className="signal-copy">
            <p className="label">
              <span className="num">↳</span>
              <span className="bar" aria-hidden="true" />
              <span>Reading the spread</span>
            </p>
            <h3 className="signal-title">
              A cost-per-lead range is a <em>funding map</em>, not a failure.
            </h3>
            <p className="signal-text">
              Nine Bharat Furnitures campaigns, one year, one objective. The sofa campaign returned
              1,647 leads at ₹48.29; three dining campaigns sat between ₹102 and ₹142. Same
              account, same algorithm — the gap is the offer and the creative.
            </p>
            <div className="signal-facts">
              <div>
                <b>9</b>
                <span>campaigns</span>
              </div>
              <div>
                <b>3,926</b>
                <span>leads</span>
              </div>
              <div>
                <b>₹48.29</b>
                <span>best CPL</span>
              </div>
              <div>
                <b>₹148.35</b>
                <span>highest CPL</span>
              </div>
            </div>
          </div>
          <div className="signal-card">
            <HeroChart />
          </div>
        </div>

        <div className="ledger-head">
          <h3 className="ledger-title">The accounts, at a glance</h3>
          <span className="label" style={{ color: "var(--muted-l)" }}>
            12 brands · as shown in Ads Manager
          </span>
        </div>

        {/* Desktop / tablet table */}
        <div className="ledger-wrap">
          <table className="ledger">
            <caption className="sr-only" style={{ position: "absolute", left: "-9999px" }}>
              Verified ad accounts with spend, impressions and headline results
            </caption>
            <thead>
              <tr>
                <th scope="col">Account</th>
                <th scope="col">Spend</th>
                <th scope="col">Impressions</th>
                <th scope="col">Headline signal</th>
                <th scope="col">
                  <span style={{ position: "absolute", left: "-9999px" }}>Case file</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {ledgerRows.map((r) => (
                <tr key={r.slug}>
                  <td>
                    <Link href={`/work/${r.slug}`} className="acc">
                      {r.brand}
                    </Link>
                    <span className="per">{r.period}</span>
                  </td>
                  <td>
                    <div className="spend">{r.spendLabel}</div>
                    {r.spend !== null ? (
                      <div className="bar" aria-hidden="true">
                        <span style={{ width: `${Math.max(4, (r.spend / maxSpend) * 100)}%` }} />
                      </div>
                    ) : null}
                  </td>
                  <td>{r.impressionsLabel}</td>
                  <td className="sig">{r.signal}</td>
                  <td style={{ width: 46 }}>
                    <Link
                      href={`/work/${r.slug}`}
                      className="go"
                      aria-label={`Open the ${r.brand} case file`}
                    >
                      <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td>
                  <span className="total-label">
                    Total — {ledgerTotals.accountsWithTotals} accounts with visible totals
                  </span>
                </td>
                <td>{ledgerTotals.spendLabel}</td>
                <td>{ledgerTotals.impressionsLabel}</td>
                <td className="sig">
                  Goyal Mohta&apos;s total row isn&apos;t displayed, so its visible rows sit outside
                  this sum.
                </td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="ledger-cards">
          {ledgerRows.map((r) => (
            <div className="lcard" key={r.slug}>
              <div className="lcard-top">
                <Link href={`/work/${r.slug}`} className="lcard-brand">
                  {r.brand}
                </Link>
                <Link
                  href={`/work/${r.slug}`}
                  className="go"
                  style={{ display: "inline-grid", placeItems: "center", width: 34, height: 34, border: "1px solid var(--line-l)", flex: "none" }}
                  aria-label={`Open the ${r.brand} case file`}
                >
                  <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                </Link>
              </div>
              <div className="lcard-meta">
                <div>
                  <span>Spend</span>
                  {r.spendLabel}
                </div>
                <div>
                  <span>Impressions</span>
                  {r.impressionsLabel}
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <span>Headline signal</span>
                  {r.signal}
                </div>
              </div>
            </div>
          ))}
          <div className="lcard" style={{ borderBottom: 0 }}>
            <div className="lcard-top">
              <span className="total-label" style={{ fontFamily: "var(--font-serif)", fontSize: "1.3rem" }}>
                Total — 6 accounts with visible totals
              </span>
            </div>
            <div className="lcard-meta">
              <div>
                <span>Spend</span>
                {ledgerTotals.spendLabel}
              </div>
              <div>
                <span>Impressions</span>
                {ledgerTotals.impressionsLabel}
              </div>
            </div>
          </div>
        </div>

        <p className="snap-note">
          * Goyal Mohta&apos;s screenshot shows &ldquo;Results from 15 campaigns&rdquo; but no total
          row; the 737,695 impressions are the sum of its seven visible campaign rows and are
          excluded from the totals above. Aggregates add six accounts&apos; total rows from Meta Ads
          Manager (Feb 2025 – Jul 2026 windows, as shown per row) and will double-count any period
          in which two accounts advertised the same brand. &ldquo;Verified ad spend&rdquo; means
          the total row in the account screenshot — nothing here is modelled or extrapolated.
        </p>
      </div>
    </section>
  );
}
