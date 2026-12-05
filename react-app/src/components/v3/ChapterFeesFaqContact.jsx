import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, CalendarDays, Mail, MapPin, MessageSquare, Phone, Plus, Send } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MOTION_EASE } from "../../lib/motion";
import CalendlyEmbed from "../CalendlyEmbed";
import { NumberTicker } from "../ui/chic-21st";

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_3zcdv5d";
const EMAILJS_FALLBACK_SERVICE_ID = "service_j4t067u";
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_xenqup4";
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "3yD_3mK4P-9lXu5mf";
const DESTINATAIRE = "moradeke.badirou@avocat.fr";

async function sendEmailJS(payload) {
  const send = async (serviceId) => {
    const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: EMAILJS_TEMPLATE_ID,
        user_id: EMAILJS_PUBLIC_KEY,
        template_params: {
          to_name: "Maître Badirou",
          from_name: payload.nom,
          name: payload.nom,
          email: payload.email,
          from_email: payload.email,
          reply_to: payload.email,
          phone: payload.telephone || "Non renseigné",
          subject: payload.sujet,
          message: payload.message,
          to_email: DESTINATAIRE,
        },
      }),
    });
    if (!res.ok) throw new Error(`Erreur EmailJS (${res.status})`);
  };
  try {
    await send(EMAILJS_SERVICE_ID);
  } catch (err) {
    if (EMAILJS_SERVICE_ID !== EMAILJS_FALLBACK_SERVICE_ID) {
      await send(EMAILJS_FALLBACK_SERVICE_ID);
    } else {
      throw err;
    }
  }
}

const FAQ_DATA = [
  {
    cat: "sejour",
    q: "J’ai reçu une OQTF : que faire maintenant ?",
    a: "Photographiez l’arrêté complet (recto/verso et heure de remise) et appelez le 06 71 42 96 95 sans attendre. Selon votre cas, le délai est de 48h, 7 jours ou 1 mois.",
  },
  {
    cat: "sejour",
    q: "Mon titre expire et la préfecture ne répond pas ?",
    a: "Dépôt ANEF, rupture de récépissé ou silence prolongé : le cabinet intervient par mise en demeure ou recours devant le tribunal administratif.",
  },
  {
    cat: "nationalite",
    q: "Quel niveau de français faut-il en 2026 ?",
    a: "Depuis le 1er janvier 2026 : niveau B2 requis pour la naturalisation, la réintégration par décret et le mariage (hors dispenses légales), ainsi que l’examen civique pour les décrets.",
  },
  {
    cat: "nationalite",
    q: "Demande ajournée ou refusée : quel délai ?",
    a: "Un recours administratif préalable obligatoire (RAPO) est à adresser au ministre dans les 2 mois suivant la notification.",
  },
  {
    cat: "cout",
    q: "Comment fonctionnent les 150 € TTC déduits ?",
    a: "Le Bilan initial (1h · 150 € TTC) est intégralement déduit du forfait naturalisation (2 160 € TTC → 2 010 € TTC, payable en 3× sans frais). Convention écrite préalable (RIN).",
  },
  {
    cat: "cout",
    q: "Rendez-vous au cabinet ou en visioconférence ?",
    a: "Au choix : 2 Rue Mariotte (Paris 17e) ou en visioconférence, en français, anglais ou italien.",
  },
];

const FAQ_TABS = [
  { id: "all", label: "Toutes" },
  { id: "sejour", label: "Séjour & OQTF" },
  { id: "nationalite", label: "Nationalité" },
  { id: "cout", label: "Coût & Visio" },
];

/**
 * Chapitre V — Honoraires Interactifs & Questions Fréquentes
 * Chapitre VI — Studio de Rendez-vous (Calendly / Message) & Footer Minimaliste
 */
export default function ChapterFeesFaqContact({ feesRef, contactRef }) {
  const [bilanDeduit, setBilanDeduit] = useState(false);
  const [faqCat, setFaqCat] = useState("all");
  const [openFaq, setOpenFaq] = useState(0);
  const [contactTab, setContactTab] = useState("bilan");
  const [status, setStatus] = useState({ text: "", kind: "" });
  const [loading, setLoading] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());

  const natTotal = bilanDeduit ? 2010 : 2160;
  const natSeg = bilanDeduit ? 670 : 720;
  const filteredFaq = faqCat === "all" ? FAQ_DATA : FAQ_DATA.filter((f) => f.cat === faqCat);
  const year = new Date().getFullYear();

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const nom = form.elements["name"].value.trim();
    const email = form.elements["email"].value.trim();
    const telephone = form.elements["phone"].value.trim();
    const sujet = form.elements["subject"].value;
    const message = form.elements["message"].value.trim();

    if (!nom || !email || !message) {
      setStatus({ text: "Merci de renseigner votre nom, email et message.", kind: "is-error" });
      return;
    }
    setLoading(true);
    setStatus({ text: "Envoi en cours...", kind: "" });
    try {
      await sendEmailJS({ nom, email, telephone, sujet, message });
      setStatus({ text: "Votre message a bien été envoyé. Merci !", kind: "is-success" });
      form.reset();
    } catch {
      setStatus({
        text: "Erreur lors de l’envoi. Contactez directement le 06 71 42 96 95 ou moradeke.badirou@avocat.fr.",
        kind: "is-error",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* ====================================================================
          CHAPITRE V — HONORAIRES & FAQ (TRANSPARENCE UNIFIÉE)
         ==================================================================== */}
      <section
        className="bs-chapter bs-fees-faq"
        id="honoraires"
        ref={feesRef}
        aria-labelledby="bs-fees-title"
      >
        <span id="faq" className="bs-anchor" aria-hidden="true" />
        <span id="faq-sejour" className="bs-anchor" aria-hidden="true" />

        <div className="bs-fees-head">
          <div>
            <span className="bs-eyebrow">CHAPITRE V · TRANSPARENCE</span>
            <h2 className="bs-h2" id="bs-fees-title">
              Honoraires annoncés à l’avance.
            </h2>
          </div>

          <div className="bs-sim-box">
            <button
              type="button"
              role="switch"
              aria-checked={bilanDeduit}
              onClick={() => setBilanDeduit((v) => !v)}
              className={`bs-switch ${bilanDeduit ? "is-on" : ""}`}
              aria-label="Simuler avec le bilan de 150 € déjà effectué"
            >
              <span className="bs-switch-thumb" />
            </button>
            <div>
              <strong>Bilan 150 € déjà effectué ?</strong>
              <span>{bilanDeduit ? "−150 € déduits du forfait" : "Calculez votre reste à régler"}</span>
            </div>
          </div>
        </div>

        <div className="bs-fees-cols">
          <article className="bs-fee-col">
            <span className="bs-fee-kicker">01 · PREMIER RENDEZ-VOUS</span>
            <p className="bs-fee-num">
              <NumberTicker value={150} /> € <span>TTC</span>
            </p>
            <h3>Bilan nationalité (1h)</h3>
            <p>Étude complète de vos actes, des 8 voies et remise d’un devis écrit préalable.</p>
            <a href="#contact" className="bs-btn-ink">
              Réserver mon Bilan <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </article>

          <article className="bs-fee-col is-featured">
            <div className="bs-fee-kicker-row">
              <span className="bs-fee-kicker">02 · NATURALISATION</span>
              {bilanDeduit && <span className="bs-deduit-badge">−150 € déduits</span>}
            </div>
            <p className="bs-fee-num">
              <NumberTicker value={natTotal} /> € <span>TTC</span>
            </p>
            <h3>Forfait complet</h3>
            <p>
              Constitution, dépôt, suivi préfecture et préparation entretien.{" "}
              <strong>Ou 3 × {natSeg} € TTC sans frais.</strong> (+ 360 € TTC Francisation).
            </p>
            <a href="#contact" className="bs-quiet-link">
              Préparer mon dossier <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </article>

          <article className="bs-fee-col">
            <span className="bs-fee-kicker">03 · CONTENTIEUX</span>
            <p className="bs-fee-num">
              Dès <NumberTicker value={1800} /> € <span>TTC</span>
            </p>
            <h3>Recours refus ou ajournement</h3>
            <p>Analyse de la décision, recours préalable (RAPO) et requête au tribunal administratif.</p>
            <a href="#contact" className="bs-quiet-link">
              Examiner ma décision <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </article>
        </div>

        <p className="bs-rin">
          Convention d’honoraires écrite préalable (RIN) · Hors débours et traductions · Aucun
          résultat garanti.
        </p>

        {/* FAQ intégrée, ultra-scannable */}
        <div className="bs-faq-wrap">
          <div className="bs-faq-head">
            <h3>Questions fréquentes</h3>
            <div className="bs-faq-tabs" role="tablist" aria-label="Filtrer la FAQ">
              {FAQ_TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={faqCat === t.id}
                  onClick={() => {
                    setFaqCat(t.id);
                    setOpenFaq(0);
                  }}
                  className={`bs-faq-tab ${faqCat === t.id ? "is-active" : ""}`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bs-faq-list">
            {filteredFaq.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className={`bs-faq-item ${isOpen ? "is-open" : ""}`}>
                  <button
                    type="button"
                    className="bs-faq-q"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <Plus size={16} aria-hidden="true" />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="bs-faq-a"
                        initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: MOTION_EASE }}
                      >
                        <p>{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          CHAPITRE VI — STUDIO RENDEZ-VOUS & FOOTER ARCHITECTURAL
         ==================================================================== */}
      <section
        className="bs-chapter bs-contact"
        id="contact"
        ref={contactRef}
        aria-labelledby="bs-contact-title"
      >
        <div className="bs-contact-grid">
          <div className="bs-contact-left">
            <span className="bs-eyebrow">CHAPITRE VI · PRENDRE RENDEZ-VOUS</span>
            <h2 className="bs-h2" id="bs-contact-title">
              Réservez votre créneau en direct.
            </h2>

            <figure className="bs-salon-photo">
              <img
                src="/assets/img/cabinet-paris17-salon.jpg"
                alt="Salon du cabinet de Maître Moradéké Badirou, 2 rue Mariotte à Paris 17e"
                width="1200"
                height="800"
                loading="lazy"
              />
            </figure>

            <dl className="bs-coords">
              <div>
                <dt><MapPin size={14} aria-hidden="true" /> Cabinet</dt>
                <dd>2 Rue Mariotte, 75017 Paris · &amp; Visioconférence</dd>
              </div>
              <div>
                <dt><Phone size={14} aria-hidden="true" /> Téléphone</dt>
                <dd><a href="tel:0671429695">06 71 42 96 95</a></dd>
              </div>
              <div>
                <dt><Mail size={14} aria-hidden="true" /> Email</dt>
                <dd><a href="mailto:moradeke.badirou@avocat.fr">moradeke.badirou@avocat.fr</a></dd>
              </div>
            </dl>
          </div>

          <div className="bs-contact-right">
            <div className="bs-contact-switch" role="tablist" aria-label="Mode de prise de contact">
              <button
                type="button"
                role="tab"
                aria-selected={contactTab === "bilan"}
                onClick={() => setContactTab("bilan")}
                className={contactTab === "bilan" ? "is-active" : ""}
              >
                <CalendarDays size={15} aria-hidden="true" /> Agenda en ligne (Bilan 1h)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={contactTab === "message"}
                onClick={() => setContactTab("message")}
                className={contactTab === "message" ? "is-active" : ""}
              >
                <MessageSquare size={15} aria-hidden="true" /> Envoyer un message
              </button>
            </div>

            {contactTab === "bilan" ? (
              <div className="bs-calendly-box">
                <CalendlyEmbed />
              </div>
            ) : (
              <form className="bs-form" onSubmit={handleSubmit} noValidate>
                <div className="bs-form-row">
                  <label htmlFor="bs-name">Nom complet</label>
                  <input id="bs-name" name="name" type="text" required autoComplete="name" />
                </div>
                <div className="bs-form-split">
                  <div className="bs-form-row">
                    <label htmlFor="bs-email">Email</label>
                    <input id="bs-email" name="email" type="email" required autoComplete="email" />
                  </div>
                  <div className="bs-form-row">
                    <label htmlFor="bs-phone">Téléphone</label>
                    <input id="bs-phone" name="phone" type="tel" autoComplete="tel" />
                  </div>
                </div>
                <div className="bs-form-row">
                  <label htmlFor="bs-subject">Sujet</label>
                  <select id="bs-subject" name="subject" defaultValue="Naturalisation ou certificat de nationalité">
                    <option>Naturalisation ou certificat de nationalité</option>
                    <option>Urgence OQTF / Titre de séjour</option>
                    <option>Ajournement ou refus</option>
                    <option>Recrutement d’un diplômé étranger (DRH)</option>
                    <option>Autre demande</option>
                  </select>
                </div>
                <div className="bs-form-row">
                  <label htmlFor="bs-msg">Votre situation</label>
                  <textarea id="bs-msg" name="message" rows="4" required />
                </div>
                <button type="submit" className="bs-btn-ink" disabled={loading}>
                  <Send size={14} aria-hidden="true" />
                  {loading ? "Envoi en cours..." : "Envoyer ma demande"}
                </button>
                {status.text && (
                  <p className={`bs-form-status ${status.kind}`} role="status">
                    {status.text}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer architectural minimaliste */}
      <footer className="bs-footer">
        <div className="bs-footer-top">
          <span>&copy; {year} Maître Moradéké Badirou — Avocate au Barreau de Paris</span>
          <div className="bs-footer-links">
            <Link to="/nationalite">Les 8 voies</Link>
            <Link to="/diagnostic">Diagnostic 3 min</Link>
            <a href="https://www.linkedin.com/in/nadia-badirou/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://www.tiktok.com/@maitre.badirou" target="_blank" rel="noreferrer">TikTok</a>
            <Link to="/mentions-legales">Mentions légales</Link>
            <Link to="/confidentialite">Confidentialité</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
