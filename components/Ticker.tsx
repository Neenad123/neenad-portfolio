type Props = {
  items: string[];
};

/** Full-bleed lime kinetic ribbon that separates the hero from the paper sections. */
export default function Ticker({ items }: Props) {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {[0, 1].map((copy) => (
          <div key={copy} className={`ticker-group ${copy === 1 ? "ticker-dup" : ""}`}>
            {items.map((t, i) => (
              <span className="ticker-item" key={`${copy}-${i}`}>
                {t}
                <span className="t-star">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
