import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, Mail, MapPin, Phone, Send, Video } from "lucide-react";
import CalendlyEmbed from "./CalendlyEmbed";
import { revealProps } from "../lib/motion";
import { TextMaskReveal } from "./motion/MotionPrimitives";

// ── Configuration EmailJS ─────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_3zcdv5d";
const EMAILJS_FALLBACK_SERVICE_ID = "service_j4t067u";
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_xenqup4";
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "3yD_3mK4P-9lXu5mf";
const DESTINATAIRE = "moradeke.badirou@avocat.fr";
const CALENDLY_OK = Boolean((import.meta.env.VITE_CALENDLY_URL || "").trim());

const RDV_INFOS = [
  { Icone: Phone, titre: "Par téléphone", texte: "06 71 42 96 95", href: "tel:0671429695" },
  { Icone: Mail, titre: "Par e-mail", texte: DESTINATAIRE, href: `mailto:${DESTINATAIRE}` },
  { Icone: MapPin, titre: "Au cabinet", texte: "2 rue Mariotte, 75017 Paris" },
  { Icone: Video, titre: "En visio", texte: "Rendez-vous en ligne, en français, anglais ou italien" },
];

async function envoyerRequeteEmailJS(serviceId, templateParams) {
  const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: EMAILJS_TEMPLATE_ID,
      user_id: EMAILJS_PUBLIC_KEY,
      template_params: templateParams,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(errText || `Erreur EmailJS (${res.status})`);
  }
}

async function envoyerAvecEmailJS({ nom, email, telephone, sujet, message }) {
  const templateParams = {
    to_name: "Maître Badirou",
    from_name: nom,
    name: nom,
    email: email,
    from_email: email,
    reply_to: email,
    phone: telephone || "Non renseigné",
    subject: sujet,
    message: message,
    to_email: DESTINATAIRE,
  };

  try {
    await envoyerRequeteEmailJS(EMAILJS_SERVICE_ID, templateParams);
  } catch (firstErr) {
    if (EMAILJS_SERVICE_ID !== EMAILJS_FALLBACK_SERVICE_ID) {
      await envoyerRequeteEmailJS(EMAILJS_FALLBACK_SERVICE_ID, templateParams);
    } else {
      throw firstErr;
    }
  }
}

export default function Contact({ sectionRef }) {
  const [status, setStatus] = useState({ text: "", kind: "" });
  const [isLoading, setIsLoading] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());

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
      setStatus({
        text: "Merci de renseigner votre nom, votre email et votre message.",
        kind: "is-error",
      });
      return;
    }

    if (!nameRegex.test(nom)) {
      setStatus({
        text: "Le nom ne doit contenir que des lettres, des espaces ou des tirets.",
        kind: "is-error",
      });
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
    <section className="kuem-section mpe-section-white" id="contact" ref={sectionRef}>
      <div className="kuem-hero-shell">
        <motion.div className="kuem-section-head v3-contact-head" {...revealProps(reduceMotion)}>
          <div>
            <span className="kuem-eyebrow">PRENDRE RENDEZ-VOUS</span>
            <TextMaskReveal as="h2" className="kuem-title">
              Prendre rendez-vous.
            </TextMaskReveal>
          </div>

          <a href="#agenda" className="mpe-btn-polene-primary">
            Choisir un créneau <ArrowDown size={15} style={{ marginLeft: 8 }} aria-hidden="true" />
          </a>
        </motion.div>

        <div className="v3-contact-grid">
          <motion.div
            id="agenda"
            className="v3-contact-anchor"
            {...revealProps(reduceMotion, { delay: 0.06, y: 24 })}
          >
            {CALENDLY_OK ? (
              <div className="v3-calendly-card">
                <h3>Choisissez un créneau</h3>
                <CalendlyEmbed />
                <p className="v3-calendly-note">
                  Rendez-vous au cabinet (2 rue Mariotte, 75017 Paris) ou en visioconférence.
                </p>
              </div>
            ) : (
              <div className="v3-calendly-card v3-calendly-card--repli">
                <h3>Choisissez un créneau</h3>
                <p className="v3-calendly-intro">
                  Appelez le cabinet ou écrivez-nous : Maître Moradéké Badirou vous propose un
                  créneau adapté, au cabinet à Paris 17e ou en visioconférence.
                </p>
                <ul className="v3-rdv-infos">
                  {RDV_INFOS.map(({ Icone, titre, texte, href }, idx) => (
                    <motion.li
                      key={titre}
                      {...revealProps(reduceMotion, { delay: 0.08 + idx * 0.06, y: 14 })}
                      whileHover={reduceMotion ? undefined : { y: -2 }}
                    >
                      <span className="v3-rdv-icone" aria-hidden="true">
                        <Icone size={19} />
                      </span>
                      <span>
                        <span className="v3-rdv-titre">{titre}</span>
                        {href ? (
                          <a className="v3-rdv-texte" href={href}>
                            {texte}
                          </a>
                        ) : (
                          <span className="v3-rdv-texte">{texte}</span>
                        )}
                      </span>
                    </motion.li>
                  ))}
                </ul>
                <a href="tel:0671429695" className="mpe-btn-polene-primary">
                  <Phone size={15} style={{ marginRight: 8 }} aria-hidden="true" />
                  <span>Appeler le 06 71 42 96 95</span>
                </a>
              </div>
            )}
          </motion.div>

          <motion.div
            className="v3-form-card"
            {...revealProps(reduceMotion, { delay: 0.14, y: 24 })}
          >
            <h3>Écrire au cabinet</h3>
            <form className="contact-form kuem-contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <label htmlFor="name">Nom complet</label>
                <input type="text" id="name" name="name" required autoComplete="name" />
              </div>
              <div className="form-row form-row-split">
                <div>
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" required autoComplete="email" />
                </div>
                <div>
                  <label htmlFor="phone">Téléphone</label>
                  <input type="tel" id="phone" name="phone" autoComplete="tel" />
                </div>
              </div>
              <div className="form-row">
                <label htmlFor="subject">Sujet</label>
                <select id="subject" name="subject" defaultValue="Nationalité française (naturalisation, CNF…)">
                  <option>Nationalité française (naturalisation, CNF…)</option>
                  <option>Titre de séjour</option>
                  <option>Ajournement ou refus</option>
                  <option>Droit des étrangers</option>
                  <option>Droit de la famille</option>
                  <option>Autre demande</option>
                </select>
              </div>
              <div className="form-row">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="5" required></textarea>
              </div>
              <p className="form-note">
                En envoyant ce formulaire, votre demande sera directement transmise à Maître
                Badirou.
              </p>
              <p className="form-note">
                Vos données servent uniquement à traiter votre demande et ne sont jamais cédées.
                Sans suite, elles sont supprimées dans un délai maximal de 3 ans. En savoir plus :{" "}
                <a href="/confidentialite">politique de confidentialité</a>.
              </p>
              <button
                type="submit"
                className="mpe-btn-polene-primary v3-submit-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span>Envoi en cours...</span>
                ) : (
                  <>
                    <Send size={15} style={{ marginRight: 8 }} aria-hidden="true" />
                    Envoyer ma demande
                  </>
                )}
              </button>
              <p className={`form-status ${status.kind}`} role="status" aria-live="polite">
                {status.text}
              </p>
            </form>

            <address className="v3-coordonnees">
              <span>2 rue Mariotte, 75017 Paris</span>
              <a href="tel:0671429695">06 71 42 96 95</a>
              <a href={`mailto:${DESTINATAIRE}`}>{DESTINATAIRE}</a>
            </address>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
