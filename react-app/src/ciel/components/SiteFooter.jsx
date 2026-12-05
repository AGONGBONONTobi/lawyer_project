import { Link } from "react-router-dom";
import Wordmark from "./Wordmark";
import { EMAIL, TEL_AFFICHE, TEL_HREF } from "../lib/nav";

const COLONNES = [
  {
    titre: "Nationalité",
    liens: [
      { l: "Les huit voies", h: "#voies" },
      { l: "Diagnostic gratuit", to: "/diagnostic" },
      { l: "Bilan nationalité", h: "#honoraires" },
      { l: "Page détaillée", to: "/nationalite" },
    ],
  },
  {
    titre: "Séjour et urgence",
    liens: [
      { l: "Titres de séjour", h: "#sejour" },
      { l: "Urgence OQTF", h: "#oqtf" },
      { l: "Employeurs et DRH", h: "#employeurs" },
    ],
  },
  {
    titre: "Informations",
    liens: [
      { l: "Honoraires", h: "#honoraires" },
      { l: "FAQ", h: "#faq" },
      { l: "Mentions légales", to: "/mentions-legales" },
      { l: "Confidentialité", to: "/confidentialite" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="cl-pied">
      <div className="cl-wide">
        <div className="cl-pied-grille">
          <div>
            <Wordmark blanc />
            <address>
              <p>Avocate au Barreau de Paris</p>
              <p>2 rue Mariotte, 75017 Paris</p>
              <p>
                <a href={TEL_HREF}>{TEL_AFFICHE}</a>
              </p>
              <p>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </p>
              <p>
                Français, <span lang="en">English</span>, <span lang="it">Italiano</span>
              </p>
            </address>
          </div>
          {COLONNES.map((c) => (
            <nav key={c.titre} aria-label={c.titre}>
              <h2>{c.titre}</h2>
              <ul className="cl-pied-liens">
                {c.liens.map((x) => (
                  <li key={x.l}>{x.to ? <Link to={x.to}>{x.l}</Link> : <a href={x.h}>{x.l}</a>}</li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="cl-pied-fin">
          © {new Date().getFullYear()} · Maître Moradéké Badirou · conventions d’honoraires écrites (RIN) · aucune garantie de résultat
        </p>
      </div>
    </footer>
  );
}
