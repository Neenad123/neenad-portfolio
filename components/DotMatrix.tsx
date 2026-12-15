const COLS = 14;
const ROWS = 8;

/**
 * Abstract 112-dot "creator network" matrix for the 300+ influencers band.
 * Every dot is anonymous on purpose — no invented faces or handles.
 */
export default function DotMatrix() {
  const dots = Array.from({ length: COLS * ROWS }, (_, i) => {
    const row = Math.floor(i / COLS);
    const col = i % COLS;
    const delay = -(((col * 0.27 + row * 0.52) % 3.8).toFixed(2));
    const ring = (i * 7 + row) % 13 === 0;
    return { delay, ring };
  });

  return (
    <div className="dot-matrix" aria-hidden="true">
      {dots.map((d, i) => (
        <i
          key={i}
          className={d.ring ? "is-ring" : undefined}
          style={{ animationDelay: `${d.delay}s` }}
        />
      ))}
    </div>
  );
}
