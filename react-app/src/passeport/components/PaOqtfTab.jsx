/** Onglet d'appel OQTF : présent dès le premier rendu, sur toute la Home. */
export default function PaOqtfTab() {
  return (
    <a
      className="pa-oqtf-tab"
      href="tel:0671429695"
      aria-label="Urgence OQTF : appeler Maître Badirou au 06 71 42 96 95"
    >
      <span className="pa-oqtf-q">OQTF ?</span>
      <span className="pa-oqtf-call">
        <span>Appeler Maître Badirou</span>
        <span className="pa-oqtf-sep" aria-hidden="true">{" : "}</span>
        <span>06 71 42 96 95</span>
      </span>
    </a>
  );
}
