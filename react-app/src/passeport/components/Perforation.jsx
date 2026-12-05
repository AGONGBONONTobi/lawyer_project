/** Rangée de trous (ø 6 px, pas 22 px) : liseré décoratif de livret. */
export default function Perforation({ vertical = false, className = "" }) {
  return <div className={`pa-perf${vertical ? " pa-perf--v" : ""} ${className}`} aria-hidden="true" />;
}
