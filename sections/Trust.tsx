import Marquee from "@/components/Marquee";

const names = [
  "Marshalls Wallcoverings",
  "Bharat Furnitures",
  "Goyal Mohta Developers",
  "Knilot",
  "Mount Litera Zee School",
  "Bajaj Steel Industries",
  "RCP Infratech",
  "Zinq",
  "Momentum Classes",
  "Darzata",
  "WOWMD",
  "Heal Within Homoeopathy",
];

export default function Trust() {
  return (
    <section className="trust paper" aria-label="Brands worked with">
      <div className="wrap trust-head">
        <p className="label">
          <span className="num">00</span>
          <span className="bar" aria-hidden="true" />
          <span>Brands on the roster</span>
        </p>
        <p className="med" style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted-l)" }}>
          {names.length} brands · Nagpur &amp; beyond
        </p>
      </div>
      <Marquee items={names} label="Brands I have worked with" />
    </section>
  );
}
