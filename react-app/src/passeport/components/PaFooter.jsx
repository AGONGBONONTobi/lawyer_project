import { Link } from "react-router-dom";
import LinkText from "./LinkText";

export default function PaFooter() {
  return (
    <footer className="pa-footer" data-pa-theme="dark">
      <div className="pa-footer-grid">
        <div>
          <p className="pa-footer-name">Maître Moradéké Badirou</p>
          <p>Avocate au Barreau de Paris</p>
          <p>Nationalité française, naturalisation et droit des étrangers. Chaque dossier suivi personnellement.</p>
        </div>
        <nav aria-label="Pied de page">
          <h2 className="pa-footer-h">Nationalité</h2>
          <ul>
            <li><Link to="/nationalite">Les voies d’accès</Link></li>
            <li><Link to="/diagnostic">Diagnostic gratuit</Link></li>
            <li><LinkText href="#honoraires" className="pa-plain">Honoraires</LinkText></li>
            <li><LinkText href="#contact" className="pa-plain">Contact</LinkText></li>
          </ul>
        </nav>
        <div>
          <h2 className="pa-footer-h">Suivre le cabinet</h2>
          <ul>
            <li>
              <a href="https://www.tiktok.com/@maitre.badirou" target="_blank" rel="noreferrer">
                TikTok<span className="pa-sr-only"> (nouvelle fenêtre)</span>
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/nadia-badirou/" target="_blank" rel="noreferrer">
                LinkedIn<span className="pa-sr-only"> (nouvelle fenêtre)</span>
              </a>
            </li>
            <li><LinkText href="#oqtf" className="pa-plain">Séjour &amp; OQTF</LinkText></li>
          </ul>
        </div>
        <div>
          <h2 className="pa-footer-h">Coordonnées</h2>
          <ul>
            <li><span className="pa-footer-line">2 Rue Mariotte, 75017 Paris</span></li>
            <li><a href="tel:0671429695">06 71 42 96 95</a></li>
            <li><a href="mailto:moradeke.badirou@avocat.fr">moradeke.badirou@avocat.fr</a></li>
            <li><span className="pa-footer-line">Consultations en français, anglais, italien</span></li>
          </ul>
        </div>
      </div>
      <div className="pa-footer-legal">
        <p>© {new Date().getFullYear()} Maître Moradéké Badirou — Avocate au Barreau de Paris.</p>
        <p>
          Les informations présentées sur ce site sont fournies à titre indicatif et ne constituent pas une
          consultation juridique.
        </p>
        <p>
          <Link to="/mentions-legales">Mentions légales</Link>
          <span aria-hidden="true"> · </span>
          <Link to="/confidentialite">Politique de confidentialité</Link>
        </p>
      </div>
    </footer>
  );
}
