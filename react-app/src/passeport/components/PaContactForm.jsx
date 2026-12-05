import { useState } from "react";
import { envoyerAvecEmailJS } from "../../lib/emailjs";

const SUJETS = [
  "Naturalisation ou certificat de nationalité",
  "Ajournement ou refus",
  "Recrutement d’un diplômé étranger",
  "Droit commercial",
  "Droit de la famille",
  "Droit des étrangers",
  "Autre demande",
];

/** Formulaire « Autre demande » : validations, messages et envoi EmailJS repris de Contact.jsx. */
export default function PaContactForm() {
  const [status, setStatus] = useState({ text: "", kind: "" });
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const nom = form.elements["name"].value.trim();
    const email = form.elements["email"].value.trim();
    const telephone = form.elements["phone"].value.trim();
    const sujet = form.elements["subject"].value;
    const message = form.elements["message"].value.trim();
    const nameRegex = /^[a-zA-ZÀ-ÿ\s\-']+$/;
    const phoneRegex = /^[+0-9\s.-]{8,20}$/;

    if (!nom || !email || !message) {
      setStatus({ text: "Merci de renseigner votre nom, votre email et votre message.", kind: "is-error" });
      return;
    }
    if (!nameRegex.test(nom)) {
      setStatus({ text: "Le nom ne doit contenir que des lettres, des espaces ou des tirets.", kind: "is-error" });
      return;
    }
    if (telephone && !phoneRegex.test(telephone)) {
      setStatus({ text: "Le numéro de téléphone n'est pas valide.", kind: "is-error" });
      return;
    }
    setIsLoading(true);
    setStatus({ text: "Envoi en cours...", kind: "" });
    try {
      await envoyerAvecEmailJS({ nom, email, telephone, sujet, message });
      setStatus({ text: "Votre message a bien été envoyé. Merci !", kind: "is-success" });
      form.reset();
    } catch (err) {
      setStatus({
        text: "Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous contacter directement par téléphone ou email.",
        kind: "is-error",
      });
      console.error("EmailJS Error:", err);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form className="pa-form" onSubmit={handleSubmit} noValidate>
      <div className="pa-field">
        <label htmlFor="pa-name">Nom complet</label>
        <input type="text" id="pa-name" name="name" required autoComplete="name" />
      </div>
      <div className="pa-field-split">
        <div className="pa-field">
          <label htmlFor="pa-email">Email</label>
          <input type="email" id="pa-email" name="email" required autoComplete="email" />
        </div>
        <div className="pa-field">
          <label htmlFor="pa-phone">Téléphone</label>
          <input type="tel" id="pa-phone" name="phone" autoComplete="tel" />
        </div>
      </div>
      <div className="pa-field">
        <label htmlFor="pa-subject">Sujet</label>
        <select id="pa-subject" name="subject" defaultValue="Autre demande">
          {SUJETS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="pa-field">
        <label htmlFor="pa-message">Message</label>
        <textarea id="pa-message" name="message" rows="5" required />
      </div>
      <p className="pa-note">En envoyant ce formulaire, votre demande sera directement transmise à Maître Badirou.</p>
      <p className="pa-note">
        Vos données servent uniquement à traiter votre demande et ne sont jamais cédées. Sans suite, elles sont
        supprimées dans un délai maximal de 3 ans. En savoir plus : <a href="/confidentialite">politique de confidentialité</a>.
      </p>
      <button type="submit" className="pa-submit" disabled={isLoading}>
        {isLoading ? "Envoi en cours..." : "Envoyer ma demande"}
      </button>
      <p className={`pa-status ${status.kind}`} role="status" aria-live="polite">
        {status.kind === "is-error" ? <strong>Erreur : </strong> : null}
        {status.text}
      </p>
    </form>
  );
}
