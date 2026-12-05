/** Folio fixe « 0N / 07 » (décoratif, masqué sous 768 px). */
export default function PaFolio({ page, theme }) {
  return (
    <div className="pa-folio" data-pa-theme={theme} aria-hidden="true">
      {String(page).padStart(2, "0")} / 07
    </div>
  );
}
