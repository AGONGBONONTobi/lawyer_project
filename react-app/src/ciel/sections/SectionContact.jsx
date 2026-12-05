import ContactCalendly from "../components/ContactCalendly";
import ContactForm from "../components/ContactForm";
import TitleBand from "../components/TitleBand";
import { EMAIL, TEL_AFFICHE, TEL_HREF } from "../lib/nav";

export default function SectionContact() {
  return (
    <section id="contact" aria-labelledby="titre-contact">
      <TitleBand teinte="jaune" id="titre-contact" titre="Prendre rendez-vous" bouton="Choisir un créneau" href="#agenda" />
      <div className="cl-wide">
        <div className="cl-contact">
          <div id="agenda" className="cl-anchor">
            <ContactCalendly />
          </div>
          <div className="cl-form-bloc">
            <h3>Écrire au cabinet</h3>
            <ContactForm />
            <address className="cl-coordonnees">
              <span>2 rue Mariotte, 75017 Paris</span>
              <a href={TEL_HREF} className="cl-lien">
                Appeler le {TEL_AFFICHE}
              </a>
              <a href={`mailto:${EMAIL}`} className="cl-lien">
                {EMAIL}
              </a>
            </address>
          </div>
        </div>
      </div>
    </section>
  );
}
