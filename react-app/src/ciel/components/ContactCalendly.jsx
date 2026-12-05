import { Mail, MapPin, Phone, Video } from "lucide-react";
import CalendlyEmbed from "../../components/CalendlyEmbed";
import Button from "./Button";
import { EMAIL, TEL_AFFICHE, TEL_HREF } from "../lib/nav";

const CALENDLY_OK = Boolean((import.meta.env.VITE_CALENDLY_URL || "").trim());

const INFOS = [
  { Icone: Phone, titre: "Par téléphone", texte: TEL_AFFICHE, href: TEL_HREF },
  { Icone: Mail, titre: "Par e-mail", texte: EMAIL, href: `mailto:${EMAIL}` },
  { Icone: MapPin, titre: "Au cabinet", texte: "2 rue Mariotte, 75017 Paris" },
  { Icone: Video, titre: "En visio", texte: "Rendez-vous en ligne, en français, anglais ou italien" },
];

/** Enveloppe de CalendlyEmbed (logique inchangée). Sans URL configurée : carte de contact pleine, sans texte de développement. */
export default function ContactCalendly() {
  if (CALENDLY_OK) {
    return (
      <div className="cl-calendly ciel-calendly">
        <h3>Choisissez un créneau</h3>
        <CalendlyEmbed />
        <p className="cl-mention" style={{ padding: "0 8px 8px" }}>
          Rendez-vous au cabinet (2 rue Mariotte, 75017 Paris) ou en visioconférence.
        </p>
      </div>
    );
  }
  return (
    <div className="cl-calendly cl-calendly--repli ciel-calendly">
      <h3>Fixer un rendez-vous</h3>
      <p className="cl-corps">
        Appelez le cabinet ou écrivez-nous : Maître Badirou vous propose un créneau, au cabinet ou en visio. Le premier rendez-vous est le Bilan nationalité d’une heure, à 150&nbsp;€&nbsp;TTC.
      </p>
      <ul className="cl-rdv-infos">
        {INFOS.map(({ Icone, titre, texte, href }) => (
          <li key={titre}>
            <span className="cl-rdv-icone" aria-hidden="true">
              <Icone size={20} />
            </span>
            <span>
              <span className="cl-rdv-titre">{titre}</span>
              {href ? (
                <a className="cl-rdv-texte" href={href}>
                  {texte}
                </a>
              ) : (
                <span className="cl-rdv-texte">{texte}</span>
              )}
            </span>
          </li>
        ))}
      </ul>
      <Button variant="jaune" href={TEL_HREF} icon={<Phone size={18} aria-hidden="true" />}>
        Appeler le {TEL_AFFICHE}
      </Button>
    </div>
  );
}
