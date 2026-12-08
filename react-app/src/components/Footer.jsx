import { Link } from "react-router-dom";
import { useI18n } from "../lib/i18n";
import { useCoordonnees } from "../lib/ContenuContext";

export default function Footer() {
  const year = new Date().getFullYear();
  const { t, openCookieSettings } = useI18n();
  const f = t.footer;
  const coord = useCoordonnees();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a className="brand" href="/#accueil">
            <span className="seal seal-logo" aria-hidden="true">
              <img src="/assets/img/moradeke-badirou-logo.png" alt="" width="48" height="32" />
            </span>
            <span className="brand-text">
              <span className="brand-name">Moradéké Badirou</span>
              <span className="brand-role">{f.role}</span>
            </span>
          </a>
          <p>{f.tagline}</p>
        </div>

        <div className="footer-col">
          <p className="fiche-label">{f.col1}</p>
          <ul>
            <li><Link to="/nationalite">{f.voies}</Link></li>
            <li><Link to="/diagnostic">{f.diag}</Link></li>
            <li><a href="/#titres-sejour">{f.sejour}</a></li>
            <li><a href="/#contact">{f.rdv}</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <p className="fiche-label">{f.col2}</p>
          <ul>
            <li><a href="/#competences">{f.domaines}</a></li>
            <li><a href="/#faq">{f.faq}</a></li>
            <li><a href="https://www.tiktok.com/@maitre.badirou" target="_blank" rel="noreferrer">TikTok</a></li>
            <li><a href="https://www.linkedin.com/in/nadia-badirou/" target="_blank" rel="noreferrer">LinkedIn</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <p className="fiche-label">{f.col3}</p>
          <ul className="footer-contact">
            <li>{coord.adresse}</li>
            <li><a href={coord.telHref}>{coord.telephone}</a></li>
            <li><a href={coord.mailHref}>{coord.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <div className="footer-legal-copy">
            <p>&copy; {year} Maître Moradéké Badirou, {f.role}.</p>
            <p className="footer-disclaimer">{f.disclaimer}</p>
          </div>
          <span className="footer-legal-links">
            <Link to="/mentions-legales">{f.mentions}</Link>
            <Link to="/confidentialite">{f.privacy}</Link>
            <button type="button" className="footer-cookie-btn" onClick={openCookieSettings}>
              {f.cookies}
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
}
