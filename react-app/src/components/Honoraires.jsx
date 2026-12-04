import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Plus } from "lucide-react";
import { Magnetic, SpotlightCard, TextMaskReveal } from "./motion/MotionPrimitives";
import { GoldHairlineBeam, NumberTicker } from "./ui/chic-21st";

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
          <Plus size={15} strokeWidth={2} />
        </span>
      </button>
      <div id={id} className="fees2-disclosure-panel" aria-hidden={!open}>
        <div className="fees2-disclosure-inner">{children}</div>
      </div>
    </div>
  );
}

export default function Honoraires({ sectionRef }) {
  return (
    <section className="kuem-section mpe-section-white" id="honoraires" ref={sectionRef}>
      <div className="fees2-shell">
        <div className="fees2-head">
          <div>
            <span className="fees2-label">HONORAIRES</span>
            <TextMaskReveal as="h2" className="fees2-title">
              Trois tarifs annoncés à l’avance.
            </TextMaskReveal>
            <p className="fees2-sub">
              Le bilan d’une heure est déduit du forfait si vous confiez le dossier au cabinet.
            </p>
          </div>
          <span className="fees2-francisation">+ 360 € TTC Francisation (300 € HT)</span>
        </div>

        <div className="fees2-grid">
          <SpotlightCard className="fees2-card is-master" delay={0}>
            <GoldHairlineBeam />
            <span className="fees2-card-label">PREMIER RENDEZ-VOUS</span>
            <p className="fees2-price">
              <NumberTicker value={150} /> € <span>TTC</span>
            </p>
            <h3 className="fees2-card-title">Bilan nationalité (1h)</h3>
            <p className="fees2-card-desc">
              Une heure pour examiner votre situation et définir la bonne procédure.
            </p>
            <Magnetic strength={0.14} className="mpe-magnetic-block">
              <a href="#contact" className="kuem-cta-pill is-sun fees2-cta">
                Réserver mon Bilan <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </Magnetic>
            <FeeDisclosure id="fees-panel-bilan">
              <ul className="kuem-fee-checklist">
                {BILAN_POINTS.map((pt) => (
                  <li key={pt}>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </FeeDisclosure>
          </SpotlightCard>

          <SpotlightCard className="fees2-card" delay={0.08}>
            <span className="fees2-card-label">NATURALISATION</span>
            <p className="fees2-price">
              <NumberTicker value={2160} /> € <span>TTC</span>
              <span className="fees2-ht">1 800 € HT</span>
            </p>
            <h3 className="fees2-card-title">Forfait naturalisation</h3>
            <p className="fees2-card-desc">
              Constitution du dossier, dépôt, suivi et préparation à l’entretien.
            </p>
            <p className="fees2-schedule">ou 3 × 720 € TTC, sans frais</p>
            <a href="#contact" className="kuem-cta-pill is-dark-pill fees2-cta">
              Préparer mon dossier <ArrowUpRight size={15} aria-hidden="true" />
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
          </SpotlightCard>

          <SpotlightCard className="fees2-card" delay={0.16}>
            <span className="fees2-card-label">CONTENTIEUX</span>
            <p className="fees2-price">
              Dès <NumberTicker value={1800} /> € <span>TTC</span>
              <span className="fees2-ht">1 500 € HT</span>
            </p>
            <h3 className="fees2-card-title">Recours refus ou ajournement</h3>
            <p className="fees2-card-desc">
              Ajournement, irrecevabilité, refus de naturalisation ou de CNF.
            </p>
            <a href="#contact" className="kuem-cta-pill is-dark-pill fees2-cta">
              Faire examiner ma décision <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <FeeDisclosure id="fees-panel-recours">
              <div className="kuem-fee-recours-pills" role="group" aria-label="Étapes du recours">
                {RECOURS_ETAPES.map((e) => (
                  <span key={e}>{e}</span>
                ))}
              </div>
            </FeeDisclosure>
          </SpotlightCard>
        </div>

        <p className="kuem-rin-footnote">
          Convention d’honoraires écrite préalable (RIN) · CNF, réintégration et déclarations sur
          devis après Bilan · Hors frais administratifs et traductions · Aucun résultat garanti.
        </p>
      </div>
    </section>
  );
}
