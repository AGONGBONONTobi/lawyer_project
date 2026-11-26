import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, CheckCircle2, Plus } from "lucide-react";
import { TIMING, revealProps } from "../lib/motion";
import { TextMaskReveal } from "./motion/MotionPrimitives";

const BILAN_POINTS = [
  "Analyse de vos actes d’état civil et justificatifs",
  "Vérification des 8 voies du Code civil (Art. 18 à 24-2)",
  "Devis écrit préalable remis à l’issue de l’entretien",
];

const SEGMENTS_3X = [
  { step: "1/3 Ouverture", amount: "720 €" },
  { step: "2/3 Constitution", amount: "720 €" },
  { step: "3/3 Dépôt", amount: "720 €" },
];

const RECOURS_ETAPES = ["Analyse de la décision", "Recours préalable (RAPO)", "Requête tribunal"];

function FeeDisclosure({ id, children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`fees2-disclosure ${open ? "is-open" : ""}`}>
      <button
        type="button"
        className="fees2-disclosure-btn"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        <span>Ce qui est inclus</span>
        <span className="fees2-disclosure-plus" aria-hidden="true">
          <Plus size={15} strokeWidth={2.3} />
        </span>
      </button>
      <div id={id} className="fees2-disclosure-panel" aria-hidden={!open}>
        <div className="fees2-disclosure-inner">{children}</div>
      </div>
    </div>
  );
}

export default function Honoraires({ sectionRef }) {
  const reduceMotion = Boolean(useReducedMotion());

  const cardMotion = (index) => ({
    ...revealProps(reduceMotion, {
      delay: index * TIMING.stagger,
      duration: TIMING.item,
    }),
    whileHover: reduceMotion ? undefined : { y: -4 },
  });

  return (
    <section className="kuem-section" id="honoraires" ref={sectionRef}>
      <div className="fees2-shell">
        <motion.div className="fees2-head" {...revealProps(reduceMotion)}>
          <div>
            <span className="fees2-label">03 · HONORAIRES</span>
            <TextMaskReveal as="h2" className="fees2-title">
              3 prix clairs, annoncés à l’avance.
            </TextMaskReveal>
            <p className="fees2-sub">Le Bilan est déduit à 100 % du forfait.</p>
          </div>
          <span className="fees2-francisation">+ 360 € TTC Francisation (300 € HT)</span>
        </motion.div>

        <div className="fees2-grid">
          <motion.article className="fees2-card is-master" {...cardMotion(0)}>
            <span className="fees2-card-label">POINT D’ENTRÉE</span>
            <p className="fees2-price">
              150 € <span>TTC</span>
            </p>
            <h3 className="fees2-card-title">Bilan nationalité (1h)</h3>
            <p className="fees2-card-desc">1 heure pour tout clarifier.</p>
            <a href="#contact" className="kuem-cta-pill is-sun fees2-cta">
              Réserver mon Bilan <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <FeeDisclosure id="fees-panel-bilan">
              <ul className="kuem-fee-checklist">
                {BILAN_POINTS.map((pt) => (
                  <li key={pt}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </FeeDisclosure>
          </motion.article>

          <motion.article className="fees2-card" {...cardMotion(1)}>
            <span className="fees2-card-label">NATURALISATION</span>
            <p className="fees2-price">
              2 160 € <span>TTC</span>
              <span className="fees2-ht">1 800 € HT</span>
            </p>
            <h3 className="fees2-card-title">Forfait naturalisation</h3>
            <p className="fees2-card-desc">
              Constitution complète, dépôt, suivi &amp; préparation d’entretien.
            </p>
            <p className="fees2-schedule">ou 3 × 720 € TTC, sans frais</p>
            <a href="#contact" className="kuem-cta-pill is-dark-pill fees2-cta">
              Préparer mon dossier <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <FeeDisclosure id="fees-panel-nat">
              <div className="kuem-fee-segments" role="group" aria-label="Échéancier en 3 fois sans frais">
                {SEGMENTS_3X.map((seg) => (
                  <div key={seg.step} className="kuem-fee-segment">
                    <span>{seg.step}</span>
                    <strong>{seg.amount} TTC</strong>
                  </div>
                ))}
              </div>
            </FeeDisclosure>
          </motion.article>

          <motion.article className="fees2-card" {...cardMotion(2)}>
            <span className="fees2-card-label">CONTENTIEUX</span>
            <p className="fees2-price">
              Dès 1 800 € <span>TTC</span>
              <span className="fees2-ht">1 500 € HT</span>
            </p>
            <h3 className="fees2-card-title">Recours refus / ajournement</h3>
            <p className="fees2-card-desc">
              Ajournement, irrecevabilité, refus de naturalisation ou de CNF.
            </p>
            <a href="#contact" className="kuem-cta-pill is-dark-pill fees2-cta">
              Faire examiner ma décision <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <FeeDisclosure id="fees-panel-recours">
              <div className="kuem-fee-recours-pills" role="group" aria-label="Étapes du recours">
                {RECOURS_ETAPES.map((e) => (
                  <span key={e}>{e}</span>
                ))}
              </div>
            </FeeDisclosure>
          </motion.article>
        </div>

        <p className="kuem-rin-footnote">
          Convention d’honoraires écrite préalable (RIN) · CNF, réintégration et déclarations sur
          devis après Bilan · Hors frais administratifs &amp; traductions · Aucun résultat garanti.
        </p>
      </div>
    </section>
  );
}
