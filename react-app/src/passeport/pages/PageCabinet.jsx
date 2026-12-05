import BookFrame from "../components/BookFrame";
import LinkText from "../components/LinkText";

// Contenu repris de components/Presentation.jsx (arbitrage : présentation du cabinet avant le pied de page).
const FAITS = [
  ["Barreau", "Barreau de Paris · CAPA 2022 · Serment février 2024"],
  ["Formation", "EMLYON Business School · Master 2 Droit européen (Cergy)"],
  ["Langues", "Français, anglais et italien"],
  ["Cabinet", "2 Rue Mariotte, 75017 Paris · Au cabinet ou en visioconférence"],
];

/** Bloc « Le cabinet » : court, même grammaire (filets 1 px, Atkinson, aucune ombre). */
export default function PageCabinet() {
  return (
    <section className="pa-page pa-cab" data-pa-page="6" data-pa-theme="light" aria-labelledby="pa-cab-h">
      <div className="pa-cab-grid">
        <div>
          <h2 id="pa-cab-h" className="pa-h3">Le cabinet</h2>
          <p className="pa-lead">
            Diplômée de l’EMLYON et d’un Master 2 en droit européen (Cergy), Maître Moradéké Badirou a prêté serment
            au Barreau de Paris en février 2024. Elle suit personnellement chaque dossier, en français, en anglais ou
            en italien, rue Mariotte (Paris 17e) ou en visioconférence.
          </p>
          <dl className="pa-facts">
            {FAITS.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <LinkText href="#contact">Réserver mon Bilan · 150 € TTC →</LinkText>
        </div>
        <BookFrame caption="Le cabinet, 2 rue Mariotte, Paris 17e" className="pa-cab-photo">
          <img
            className="pa-photo"
            src="/assets/img/cabinet-paris17-salon.jpg"
            alt="Salon lumineux du cabinet de Maître Moradéké Badirou, 2 rue Mariotte à Paris 17e"
            width="1600"
            height="1067"
            loading="lazy"
            decoding="async"
          />
        </BookFrame>
      </div>
    </section>
  );
}
