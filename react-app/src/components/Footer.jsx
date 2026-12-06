import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a className="brand" href="/#accueil">
            <span className="seal seal-logo" aria-hidden="true">
              <img src="/assets/img/moradeke-badirou-logo.png" alt="" width="48" height="48" />
            </span>
            <span className="brand-text">
              <span className="brand-name">Moradéké Badirou</span>
              <span className="brand-role">Avocate — Barreau de Paris</span>
            </span>
          </a>
          <p>
            Nationalité française, naturalisation et droit des étrangers. Chaque dossier suivi
            personnellement.
          </p>
        </div>

        <div className="footer-col">
          <p className="fiche-label">Nationalité</p>
          <ul>
            <li><Link to="/nationalite">Les voies d’accès</Link></li>
            <li><Link to="/diagnostic">Diagnostic gratuit</Link></li>
            <li><a href="/#titres-sejour">Titres de séjour</a></li>
            <li><a href="/#contact">Prendre rendez-vous</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <p className="fiche-label">Le cabinet</p>
          <ul>
            <li><a href="/#competences">Domaines d’intervention</a></li>
            <li><a href="/#faq">Questions fréquentes</a></li>
            <li><a href="https://www.tiktok.com/@maitre.badirou" target="_blank" rel="noreferrer">TikTok</a></li>
            <li><a href="https://www.linkedin.com/in/nadia-badirou/" target="_blank" rel="noreferrer">LinkedIn</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <p className="fiche-label">Coordonnées</p>
          <ul className="footer-contact">
            <li>2 Rue Mariotte, 75017 Paris</li>
            <li><a href="tel:0671429695">06 71 42 96 95</a></li>
            <li><a href="mailto:moradeke.badirou@avocat.fr">moradeke.badirou@avocat.fr</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <div className="footer-legal-copy">
            <p>&copy; {year} Maître Moradéké Badirou — Avocate au Barreau de Paris.</p>
            <p className="footer-disclaimer">
              Les informations présentées sur ce site sont fournies à titre indicatif et ne
              constituent pas une consultation juridique.
            </p>
          </div>
          <span className="footer-legal-links">
            <Link to="/mentions-legales">Mentions légales</Link>
            <Link to="/confidentialite">Politique de confidentialité</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
