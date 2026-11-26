import { useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { CalendarDays, Clock, Mail, MapPin, MessageSquare, Phone, Send } from "lucide-react";
import Reservation from "./Reservation";

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

// ── Configuration EmailJS ─────────────────────────────────────────────────────
// Identifiants EmailJS (avec valeurs par défaut pour fonctionner immédiatement en prod).
const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  || "service_3zcdv5d";
const EMAILJS_FALLBACK_SERVICE_ID = "service_j4t067u";
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_xenqup4";
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  || "3yD_3mK4P-9lXu5mf";
const DESTINATAIRE        = "moradeke.badirou@avocat.fr";

/**
 * Envoie un email via l'API REST officielle d'EmailJS.
 * Adapte automatiquement les variables au template EmailJS ({{to_name}}, {{from_name}}, {{message}}, {{reply_to}}).
 */
async function envoyerRequeteEmailJS(serviceId, templateParams) {
  const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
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

const CONTACT_TABS = [
  { id: "bilan", label: "Réserver un Bilan (1h)", Icon: CalendarDays },
  { id: "demande", label: "Autre demande", Icon: MessageSquare },
];

export default function Contact({ sectionRef }) {
  const [activeTab, setActiveTab] = useState("bilan");
  const [status, setStatus] = useState({ text: "", kind: "" });
  const [isLoading, setIsLoading] = useState(false);
  const tabRefs = useRef([]);
  const reduceMotion = useReducedMotion();

  function handleTabKeyDown(idx, event) {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const dir = event.key === "ArrowRight" ? 1 : -1;
      const next = (idx + dir + CONTACT_TABS.length) % CONTACT_TABS.length;
      setActiveTab(CONTACT_TABS[next].id);
      tabRefs.current[next]?.focus();
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;

    const nom       = form.elements["name"].value.trim();
    const email     = form.elements["email"].value.trim();
    const telephone = form.elements["phone"].value.trim();
    const sujet     = form.elements["subject"].value;
    const message   = form.elements["message"].value.trim();

    // Validation expressions régulières
    // Nom : lettres (y compris accents), espaces, tirets, apostrophes
    const nameRegex = /^[a-zA-ZÀ-ÿ\s\-']+$/;
    // Téléphone : chiffres, plus, espaces, points, tirets (8 à 20 caractères max)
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
    <section className="kuem-section" id="contact" ref={sectionRef}>
      <div className="kuem-hero-shell">
        <div className="kuem-section-head">
          <div>
            <span className="kuem-eyebrow">06 · PRENDRE RENDEZ-VOUS</span>
            <h2 className="kuem-title">Réservez votre créneau en direct.</h2>
          </div>

          <span className="kuem-pill-badge is-outline">
            AGENDA EN LIGNE · 2 RUE MARIOTTE, 75017 PARIS &amp; VISIO
          </span>
        </div>

        <div className="kuem-contact-grid">
          <div className="kuem-contact-info">
            <div className="kuem-contact-pass-card">
              <div className="kuem-contact-pass-media">
                <img
                  src="/assets/img/cabinet-paris17-salon.jpg"
                  alt="Salon d’accueil du cabinet à Paris 17e — 2 Rue Mariotte"
                  loading="lazy"
                />
              </div>
              <div className="kuem-contact-pass-body">
                <div className="kuem-contact-pass-price">
                  <span>BILAN NATIONALITÉ (1H)</span>
                  <strong>150 € TTC</strong>
                </div>
                <p>Intégralement déduit du forfait si vous confiez le dossier au cabinet.</p>
              </div>
            </div>

            <dl className="kuem-contact-ledger">
              <div className="kuem-ledger-row">
                <dt>
                  <MapPin size={15} aria-hidden="true" /> Adresse
                </dt>
                <dd>2 Rue Mariotte, 75017 Paris</dd>
              </div>
              <div className="kuem-ledger-row">
                <dt>
                  <Phone size={15} aria-hidden="true" /> Téléphone
                </dt>
                <dd>
                  <a href="tel:0671429695">06 71 42 96 95</a>
                </dd>
              </div>
              <div className="kuem-ledger-row">
                <dt>
                  <Mail size={15} aria-hidden="true" /> Email
                </dt>
                <dd>
                  <a href="mailto:moradeke.badirou@avocat.fr">moradeke.badirou@avocat.fr</a>
                </dd>
              </div>
              <div className="kuem-ledger-row">
                <dt>
                  <Clock size={15} aria-hidden="true" /> Horaires
                </dt>
                <dd>
                  <details className="hours">
                    <summary>
                      <span className="hours-summary-label">Lundi – Vendredi</span>
                      <span className="hours-summary-value">9h – 19h</span>
                    </summary>
                    <span className="hours-table">
                      <span>Lundi</span><span>9h – 19h</span>
                      <span>Mardi</span><span>9h – 19h</span>
                      <span>Mercredi</span><span>9h – 19h</span>
                      <span>Jeudi</span><span>9h – 19h</span>
                      <span>Vendredi</span><span>9h – 19h</span>
                    </span>
                  </details>
                  <span className="hours-table hours-weekend">
                    <span>Samedi – Dimanche</span><span>Fermé</span>
                  </span>
                </dd>
              </div>
            </dl>
          </div>

          <div className="kuem-contact-agenda-card">
            <div className="kuem-agenda-ribbon">
              <span>PASSEPORT DE RENDEZ-VOUS</span>
              <span>CABINET PARIS 17E OU VISIO</span>
            </div>

            {/* Switcher à 2 onglets animés (layoutId) */}
            <div
              className="kuem-contact-tabs"
              role="tablist"
              aria-label="Choisir le mode de contact"
            >
              {CONTACT_TABS.map((tab, idx) => {
                const isSelected = activeTab === tab.id;
                const TabIcon = tab.Icon;
                return (
                  <button
                    key={tab.id}
                    id={`contact-tab-${tab.id}`}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(idx, e)}
                    className={`kuem-contact-tab ${isSelected ? "is-selected" : ""}`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId={reduceMotion ? undefined : "kuem-contact-tab-bg"}
                        className="kuem-contact-tab-bg"
                        aria-hidden="true"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                      />
                    )}
                    <span className="kuem-contact-tab-label">
                      <TabIcon size={15} aria-hidden="true" />
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {activeTab === "bilan" ? (
                <motion.div
                  key="bilan"
                  role="tabpanel"
                  id="contact-panel-bilan"
                  aria-labelledby="contact-tab-bilan"
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={
                    reduceMotion ? { duration: 0 } : { duration: 0.22, ease: SMOOTH_EASE }
                  }
                >
                  <Reservation />
                </motion.div>
              ) : (
                <motion.div
                  key="demande"
                  role="tabpanel"
                  id="contact-panel-demande"
                  aria-labelledby="contact-tab-demande"
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={
                    reduceMotion ? { duration: 0 } : { duration: 0.22, ease: SMOOTH_EASE }
                  }
                >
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
                      <select id="subject" name="subject" defaultValue="Autre demande">
                        <option>Naturalisation ou certificat de nationalité</option>
                        <option>Ajournement ou refus</option>
                        <option>Recrutement d’un diplômé étranger</option>
                        <option>Droit commercial</option>
                        <option>Droit de la famille</option>
                        <option>Droit des étrangers</option>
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
                    <button
                      type="submit"
                      className="kuem-cta-pill is-dark-pill kuem-submit-full"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <span>Envoi en cours...</span>
                      ) : (
                        <>
                          <Send size={16} aria-hidden="true" />
                          Envoyer ma demande
                        </>
                      )}
                    </button>
                    <p className={`form-status ${status.kind}`} role="status" aria-live="polite">
                      {status.text}
                    </p>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
