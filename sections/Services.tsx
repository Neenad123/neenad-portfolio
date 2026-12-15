import ServiceExplorer from "@/components/ServiceExplorer";

export default function Services() {
  return (
    <section className="sec paper" id="services" aria-label="Services">
      <div className="wrap">
        <div className="svc-layout">
          <aside className="svc-aside">
            <p className="label">
              <span className="num">03</span>
              <span className="bar" aria-hidden="true" />
              <span>Services</span>
            </p>
            <h2 className="h2" style={{ marginTop: "1.4rem" }}>
              Nine ways to move the <em>number.</em>
            </h2>
            <p className="lede muted">
              Strategy, media, creative and reporting working on the same target — usually cost per
              acquisition or cost per qualified lead. Read the case files for the proof behind each
              one.
            </p>
            <p className="svc-tip">Select a service to open it</p>
          </aside>

          <ServiceExplorer />
        </div>
      </div>
    </section>
  );
}
