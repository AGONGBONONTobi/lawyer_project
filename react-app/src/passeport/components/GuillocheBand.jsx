/** Bande de guillochis SVG statique (haut de page uniquement), retournable verticalement. */
export default function GuillocheBand({ flip = false, full = false, className = "" }) {
  return (
    <div
      className={`pa-band${flip ? " is-flip" : ""}${full ? " is-full" : ""} ${className}`}
      aria-hidden="true"
    />
  );
}
