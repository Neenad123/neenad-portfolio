type Props = {
  items: string[];
  label: string;
};

/** Typographic client marquee — brand names only, no invented logos. */
export default function Marquee({ items, label }: Props) {
  return (
    <div className="marquee" role="list" aria-label={label}>
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className={`marquee-group ${copy === 1 ? "marquee-dup" : ""}`}
            aria-hidden={copy === 1 ? true : undefined}
          >
            {items.map((name, i) => (
              <span className="marquee-item" role="listitem" key={`${copy}-${name}`}>
                {name}
                <span className="star" aria-hidden="true">
                  ✦
                </span>
                {i === items.length - 1 ? null : null}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
