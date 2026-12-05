/** Chiffres défilants (colonne 0-9 par chiffre, stagger 40 ms). Décoratif : aria-hidden. */
export default function PriceRoll({ value, animate = true }) {
  const chars = String(value).split("");
  return (
    <span className="pa-roll" aria-hidden="true">
      {chars.map((c, i) => {
        if (!/\d/.test(c)) return <span key={i} className="pa-roll-gap">{" "}</span>;
        return (
          <span key={i} className="pa-roll-col">
            <span
              className="pa-roll-strip"
              style={{ "--d": Number(c), transitionDelay: animate ? `${i * 40}ms` : "0ms" }}
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <span key={n}>{n}</span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
