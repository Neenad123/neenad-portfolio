import DotMatrix from "@/components/DotMatrix";

export default function Creators() {
  return (
    <section className="creators" id="creators" aria-label="Influencer network">
      <div className="wrap cr-grid">
        <div>
          <p className="label">
            <span className="num">04</span>
            <span className="bar" aria-hidden="true" />
            <span>Influencer network</span>
          </p>

          <p className="cr-big">
            300<span>+</span>
          </p>

          <h2 className="cr-title">
            creators worked with — <em>globally</em> and locally.
          </h2>

          <p className="cr-copy">
            Three hundred plus influencers across global and local markets — from creator sourcing
            and briefs to coordination and performance read-outs. At Darzata I coordinated 15+
            creators and grew Instagram followers 100% in three months.
          </p>
        </div>

        <div className="cr-panel">
          <DotMatrix />
          <ul className="cr-tags">
            <li>
              <b>Reach</b>
              <span>Global &amp; local creator markets</span>
            </li>
            <li>
              <b>At Darzata</b>
              <span>15+ influencers coordinated · 2023</span>
            </li>
            <li>
              <b>Scope</b>
              <span>Sourcing · briefing · coordination · reporting</span>
            </li>
            <li>
              <b>Outcome</b>
              <span>Instagram followers +100% in 3 months</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
