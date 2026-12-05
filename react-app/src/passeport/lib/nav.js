// Navigation par ancres de la Home. L'épinglage de la couverture (10.1) impose de dépasser
// la fin du pin pour atteindre la page 01 (#dossiers).
let flipEndGetter = null;
export function registerFlipEnd(fn) {
  flipEndGetter = fn;
}

export function goTo(id) {
  const key = decodeURIComponent(id.replace(/^#/, ""));
  if (key === "accueil") {
    window.scrollTo(0, 0);
    return;
  }
  if (key === "dossiers" && flipEndGetter) {
    const end = flipEndGetter();
    if (typeof end === "number") {
      window.scrollTo(0, end);
      return;
    }
  }
  const alias = { nationalite: "voies", "sejour-oqtf": "oqtf" };
  const el = document.getElementById(alias[key] || key);
  el?.scrollIntoView();
}
