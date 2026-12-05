import Perforation from "../components/Perforation";
import LinkText from "../components/LinkText";
import { useReveal } from "../lib/useReveal";

/** Page 01 — Deux dossiers : Nationalité (Papier) et Séjour (Registre). */
export default function PageDossiers({ pageRef, enveloped }) {
  const [revealRef, seen] = useReveal({ threshold: 0.25 });
  return (
    <div ref={revealRef}>
    <section
      id="dossiers"
      className={`pa-page pa-dos${enveloped ? " is-enveloped" : " pa-reveal-clip"}${seen ? " is-in" : ""}`}
      data-pa-page="1"
      data-pa-theme="light"
      aria-label="Deux dossiers : nationalité et séjour"
      ref={pageRef}
    >
      <div className="pa-dos-half pa-dos-left">
        <h2 className="pa-word">Nationalité</h2>
        <p className="pa-lead">Huit voies prévues par le Code civil. Voyons laquelle est la vôtre.</p>
        <LinkText href="#voies">Voir les 8 voies →</LinkText>
      </div>
      <Perforation vertical className="pa-dos-perf" />
      <div className="pa-dos-half pa-dos-right">
        <h2 className="pa-word">Séjour</h2>
        <p className="pa-lead">Renouvellement, vie familiale, salarié et Passeport Talent, carte de résident 10 ans.</p>
        <LinkText href="#sejour">Voir les titres de séjour →</LinkText>
      </div>
      <div className="pa-dos-foot">
        <LinkText to="/diagnostic">Faire le diagnostic gratuit · 12 questions, 3 minutes</LinkText>
        <LinkText href="#contact">Réserver le Bilan nationalité — 150 € TTC</LinkText>
      </div>
    </section>
    </div>
  );
}
