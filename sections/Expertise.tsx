import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";
import { expertise } from "@/data/services";

export default function Expertise() {
  return (
    <section className="sec ink" id="expertise" aria-label="Expertise">
      <div className="wrap">
        <SectionHead
          num="06"
          label="Strategy &amp; stack"
          title={
            <>
              The stack behind the <em>numbers.</em>
            </>
          }
          lede="Hands-on every day in Meta Ads Manager and Google Ads; fluent in the analytics, creative and automation tools around them. No percentage bars — the account either shows it or it doesn't."
        />

        <div className="exp-grid">
          {expertise.map((g, i) => (
            <Reveal key={g.key} delay={i * 0.05}>
              <div className="exp-card" style={{ height: "100%" }}>
                <span className="exp-key">{g.key}</span>
                <h3>{g.title}</h3>
                <p className="exp-note">{g.note}</p>
                <ul className="exp-list">
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="exp-foot">
          Tools change; the loop doesn't: pick the constraint, build the structure, read the data,
          move the money. Currently spending most of my week inside 20+ live Meta and Google
          accounts at Shells Advertising.
        </p>
      </div>
    </section>
  );
}
