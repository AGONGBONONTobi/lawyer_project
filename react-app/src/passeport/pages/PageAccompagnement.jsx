import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import CalendlyEmbed from "../../components/CalendlyEmbed";
import { ETAPES } from "../../lib/nationalite";
import GuillocheBand from "../components/GuillocheBand";
import PaContactForm from "../components/PaContactForm";
import Perforation from "../components/Perforation";
import Stamp from "../components/Stamp";
import { useReveal } from "../lib/useReveal";

const TABS = [
  { id: "bilan", label: "Réserver un Bilan (1h)" },
  { id: "demande", label: "Autre demande" },
];

/** Page 06 — Accompagnement de A à Z (haut Papier), puis contact (bas Encre). */
export default function PageAccompagnement() {
  const [stripRef, stripSeen] = useReveal({ threshold: 0.3 });
  const [contactRef, contactSeen] = useReveal({ threshold: 0.4 });
  const [tab, setTab] = useState("bilan");
  const tabRefs = useRef([]);
  const [hit, setHit] = useState(false);
  useEffect(() => {
    if (!contactSeen) return undefined;
    setHit(true);
    return undefined;
  }, [contactSeen]);

  const onKey = (idx, e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const next = (idx + (e.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length;
      setTab(TABS[next].id);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <>
      <section
        id="accompagnement"
        className="pa-page pa-acc-top"
        data-pa-page="6"
        data-pa-theme="light"
        aria-labelledby="pa-acc-h"
      >
        <GuillocheBand />
        <div className="pa-acc-in">
          <h2 id="pa-acc-h" className="pa-h2">Un accompagnement personnel, de A à Z.</h2>
          <p className="pa-lead">Chaque dossier est suivi directement par Maître Badirou.</p>
        </div>
        <div className={`pa-strip-wrap pa-reveal-strip${stripSeen ? " is-in" : ""}`} ref={stripRef}>
          <Perforation className="pa-perf-top" />
          <ol className="pa-strip">
            {ETAPES.map(([titre, texte], i) => (
              <li key={titre} className="pa-stamp-cell">
                <span className="pa-step-num" aria-hidden="true">{i + 1}</span>
                <h3 className="pa-step-title">{titre}</h3>
                <p>{texte}</p>
              </li>
            ))}
          </ol>
          <Perforation className="pa-perf-bottom" />
        </div>
      </section>

      <section
        className="pa-page pa-contact"
        data-pa-page="6"
        data-pa-theme="dark"
        aria-labelledby="pa-contact-h"
        ref={contactRef}
      >
        {/* L'id #contact est porté par une ancre : les feuilles de style historiques ciblent #contact. */}
        <span id="contact" className="pa-anchor" />
        <div className="pa-contact-grid">
          <div className="pa-contact-info">
            <Stamp variant="ink" size={140} className={`pa-stamp-hit${hit ? " is-in" : ""}`} />
            <h2 id="pa-contact-h" className="pa-h3 pa-contact-name">
              Maître Moradéké Badirou, avocate au Barreau de Paris.
            </h2>
            <p>2 rue Mariotte, 75017 Paris, ou en visioconférence.</p>
            <p>Entretien en français, anglais ou italien.</p>
            <p>
              <a className="pa-tel" href="tel:0671429695">06 71 42 96 95</a>
            </p>
            <p>
              <a className="pa-mail" href="mailto:moradeke.badirou@avocat.fr">moradeke.badirou@avocat.fr</a>
            </p>
            <dl className="pa-hours">
              <div><dt>Lundi – Vendredi :</dt><dd>9h – 19h</dd></div>
              <div><dt>Samedi – Dimanche :</dt><dd>fermé</dd></div>
            </dl>
            <Link to="/diagnostic" className="pa-cta pa-cta--inv">
              <span className="pa-cta-inner">
                <span className="pa-cta-main">Faire le diagnostic gratuit →</span>
                <span className="pa-cta-sub">12 questions · 3 minutes</span>
              </span>
            </Link>
          </div>

          <div className="pa-contact-agenda">
            <p className="pa-lead pa-bilan-note">
              Bilan nationalité (1 h) : 150 € TTC, déduit du forfait si vous confiez le dossier au cabinet.
            </p>
            <div className="pa-tabs" role="tablist" aria-label="Choisir le mode de contact">
              {TABS.map((t, i) => (
                <button
                  key={t.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`pa-tab-${t.id}`}
                  aria-selected={tab === t.id}
                  aria-controls={`pa-panel-${t.id}`}
                  tabIndex={tab === t.id ? 0 : -1}
                  className="pa-tab"
                  onClick={() => setTab(t.id)}
                  onKeyDown={(e) => onKey(i, e)}
                >
                  {t.label}
                </button>
              ))}
            </div>
            {tab === "bilan" ? (
              <div role="tabpanel" id="pa-panel-bilan" aria-labelledby="pa-tab-bilan" className="pa-panel">
                <div className="pa-calendly-host">
                  <CalendlyEmbed />
                </div>
              </div>
            ) : (
              <div role="tabpanel" id="pa-panel-demande" aria-labelledby="pa-tab-demande" className="pa-panel">
                <PaContactForm />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
