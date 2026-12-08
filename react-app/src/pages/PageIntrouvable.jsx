import { Link } from "react-router-dom";
import LegalLayout from "./LegalLayout";
import PageMeta from "../components/PageMeta";

/** Adresse inconnue : page lisible avec un chemin de retour, exclue des moteurs. */
export default function PageIntrouvable() {
  return (
    <LegalLayout eyebrow="Erreur 404" title="Cette page n’existe pas.">
      <PageMeta
        title="Page introuvable | Maître Moradéké Badirou"
        description="La page demandée n’existe pas ou a été déplacée."
      />
      <meta name="robots" content="noindex" />
      <p>L’adresse saisie ne correspond à aucune page du site. Elle a peut-être été déplacée.</p>
      <ul>
        <li><Link to="/">Revenir à l’accueil</Link></li>
        <li><Link to="/diagnostic">Faire le diagnostic nationalité gratuit</Link></li>
        <li><Link to="/#contact">Prendre rendez-vous</Link></li>
      </ul>
    </LegalLayout>
  );
}
