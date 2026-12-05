import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { envoyerAvecEmailJS } from "../../lib/emailjs";
import { EMAIL, TEL_AFFICHE } from "../lib/nav";
import Button from "./Button";

const SUJETS = ["Nationalité", "Titre de séjour", "OQTF", "Employeur", "Autre"];
const PHONE_RE = /^[+0-9\s.-]{8,20}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [sujet, setSujet] = useState("Nationalité");
  const [message, setMessage] = useState("");
  const [erreurs, setErreurs] = useState({});
  const [etat, setEtat] = useState("repos"); // repos | envoi | ok | ko

  useEffect(() => {
    const on = (e) => {
      if (e.detail?.sujet) setSujet(e.detail.sujet);
      if (e.detail?.message) setMessage((m) => m || e.detail.message);
    };
    window.addEventListener("ciel:sujet", on);
    return () => window.removeEventListener("ciel:sujet", on);
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    const f = e.target.elements;
    const nom = f.nom.value.trim();
    const email = f.email.value.trim();
    const telephone = f.telephone.value.trim();
    const msg = message.trim();
    const err = {};
    if (!nom) err.nom = "Erreur\u00A0: indiquez votre nom.";
    if (!email || !EMAIL_RE.test(email)) err.email = "Erreur\u00A0: indiquez une adresse e-mail valide.";
    if (telephone && !PHONE_RE.test(telephone)) err.telephone = "Erreur\u00A0: le numéro de téléphone n’est pas valide.";
    if (!msg) err.message = "Erreur\u00A0: écrivez votre message.";
    if (!f.consent.checked) err.consent = "Erreur\u00A0: le consentement est nécessaire pour envoyer votre demande.";
    setErreurs(err);
    if (Object.keys(err).length) return;
    setEtat("envoi");
    try {
      await envoyerAvecEmailJS({ nom, email, telephone, sujet, message: msg });
      setEtat("ok");
      e.target.reset();
      setMessage("");
    } catch {
      setEtat("ko");
    }
  }

  const champ = (id, label, props = {}) => (
    <div className="cl-champ">
      <label htmlFor={`cl-${id}`}>{label}</label>
      <input
        id={`cl-${id}`}
        name={id}
        aria-invalid={erreurs[id] ? "true" : undefined}
        aria-describedby={erreurs[id] ? `cl-${id}-err` : undefined}
        {...props}
      />
      {erreurs[id] && (
        <p className="cl-erreur" id={`cl-${id}-err`}>
          {erreurs[id]}
        </p>
      )}
    </div>
  );

  return (
    <form className="cl-form" onSubmit={onSubmit} noValidate>
      {champ("nom", "Nom", { type: "text", autoComplete: "name", required: true })}
      {champ("email", "Adresse e-mail", { type: "email", autoComplete: "email", required: true })}
      {champ("telephone", "Téléphone (facultatif)", { type: "tel", autoComplete: "tel" })}
      <div className="cl-champ">
        <label htmlFor="cl-sujet">Sujet</label>
        <select id="cl-sujet" name="sujet" value={sujet} onChange={(e) => setSujet(e.target.value)}>
          {SUJETS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div className="cl-champ">
        <label htmlFor="cl-message">Message</label>
        <textarea
          id="cl-message"
          name="message"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={erreurs.message ? "true" : undefined}
          aria-describedby={erreurs.message ? "cl-message-err" : undefined}
        />
        {erreurs.message && (
          <p className="cl-erreur" id="cl-message-err">
            {erreurs.message}
          </p>
        )}
      </div>
      <div className="cl-champ">
        <label className="cl-consent" htmlFor="cl-consent">
          <input id="cl-consent" name="consent" type="checkbox" aria-describedby={erreurs.consent ? "cl-consent-err" : undefined} />
          <span>
            J’accepte que le cabinet utilise ces informations pour répondre à ma demande (
            <Link to="/confidentialite" className="cl-lien">
              politique de confidentialité
            </Link>
            ).
          </span>
        </label>
        {erreurs.consent && (
          <p className="cl-erreur" id="cl-consent-err">
            {erreurs.consent}
          </p>
        )}
      </div>
      <Button
        variant="jaune"
        type="submit"
        disabled={etat === "envoi"}
        className="cl-btn--bloc"
      >
        {etat === "envoi" ? "Envoi en cours…" : "Envoyer ma demande"}
      </Button>
      <div aria-live="polite">
        {etat === "ok" && <p className="cl-statut cl-statut--ok">Message envoyé. Le cabinet vous répondra par e-mail ou par téléphone.</p>}
        {etat === "ko" && (
          <p className="cl-statut cl-statut--ko">
            Votre message n’a pas pu être envoyé. Écrivez à {EMAIL} ou appelez le {TEL_AFFICHE}.
          </p>
        )}
      </div>
    </form>
  );
}
