import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MOTION_EASE } from "../lib/motion";
import { Magnetic, TextMaskReveal } from "./motion/MotionPrimitives";
import { GoldHairlineBeam, NumberTicker } from "./ui/chic-21st";

const BILAN_POINTS = [
  "Analyse de vos actes d’état civil et justificatifs",
  "Vérification des 8 voies du Code civil (Art. 18 à 24-2)",
  "Devis écrit préalable remis à l’issue de l’entretien",
];

const SEGMENTS_3X = [
  { step: "1/3 Ouverture", amount: "720 € TTC" },
  { step: "2/3 Constitution", amount: "720 € TTC" },
  { step: "3/3 Dépôt", amount: "720 € TTC" },
];

const RECOURS_ETAPES = ["Analyse de la décision", "Recours préalable (RAPO)", "Requête tribunal"];

function FeeDisclosure({ id, children }) {
  const [open, setOpen] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <div className={`imk-fee-disc ${open ? "is-open" : ""}`}>
      <button
        type="button"
        className="imk-fee-disc-btn"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        <span>Ce qui est inclus</span>
        <Plus size={15} strokeWidth={1.8} className="imk-fee-plus" aria-hidden="true" />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            className="imk-fee-disc-panel"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.24, ease: MOTION_EASE }}
          >
            <div className="imk-fee-disc-inner">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Honoraires — Grand livre tarifaire plat en 3 colonnes sur plateau blanc IMK.
 * Séparé par de fins filets 1px (zéro cartes empilées), NumberTicker + GoldHairlineBeam.
 */
export default function Honoraires({ sectionRef }) {
  return (
    <section className="imk-band" id="honoraires" ref={sectionRef} aria-labelledby="hon-title">
      <div className="imk-plate">
        <div className="imk-section-top">
          <div>
            <span className="imk-eyebrow">HONORAIRES</span>
            <TextMaskReveal as="h2" className="imk-h2" id="hon-title">
              Trois tarifs annoncés à l’avance.
            </TextMaskReveal>
            <p className="imk-subline">
              Le bilan d’une heure est déduit du forfait si vous confiez le dossier au cabinet.
            </p>
          </div>
          <span className="imk-mono-tag">+ 360 € TTC Francisation (300 € HT)</span>
        </div>

        <div className="imk-fees-ledger">
          {/* Colonne 1 : Bilan 1h */}
          <article className="imk-fee-col is-featured">
            <GoldHairlineBeam />
            <span className="imk-fee-kicker">PREMIER RENDEZ-VOUS</span>
            <p className="imk-fee-price">
              <NumberTicker value={150} /> € <span>TTC</span>
            </p>
            <h3 className="imk-fee-name">Bilan nationalité (1h)</h3>
            <p className="imk-fee-desc">
              Une heure pour examiner votre situation et définir la bonne procédure.
            </p>
            <Magnetic strength={0.14} className="mpe-magnetic-block">
              <a href="#contact" className="imk-btn-ink imk-btn-full">
                Réserver mon Bilan <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </Magnetic>
            <FeeDisclosure id="fees-panel-bilan">
              <ul className="imk-fee-checks">
                {BILAN_POINTS.map((pt) => (
                  <li key={pt}>
                    <CheckCircle2 size={14} aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </FeeDisclosure>
          </article>

          {/* Colonne 2 : Forfait Naturalisation */}
          <article className="imk-fee-col">
            <span className="imk-fee-kicker">NATURALISATION</span>
            <p className="imk-fee-price">
              <NumberTicker value={2160} /> € <span>TTC</span>
            </p>
            <span className="imk-fee-ht">1 800 € HT · ou 3 × 720 € TTC sans frais</span>
            <h3 className="imk-fee-name">Forfait naturalisation</h3>
            <p className="imk-fee-desc">
              Constitution du dossier, dépôt, suivi et préparation à l’entretien.
            </p>
            <a href="#contact" className="imk-underline-link imk-fee-link">
              Préparer mon dossier <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <FeeDisclosure id="fees-panel-nat">
              <ul className="imk-fee-rows">
                {SEGMENTS_3X.map((seg) => (
                  <li key={seg.step}>
                    <span>{seg.step}</span>
                    <strong>{seg.amount}</strong>
                  </li>
                ))}
              </ul>
            </FeeDisclosure>
          </article>

          {/* Colonne 3 : Contentieux */}
          <article className="imk-fee-col">
            <span className="imk-fee-kicker">CONTENTIEUX</span>
            <p className="imk-fee-price">
              Dès <NumberTicker value={1800} /> € <span>TTC</span>
            </p>
            <span className="imk-fee-ht">1 500 € HT · sur devis après lecture de la décision</span>
            <h3 className="imk-fee-name">Recours refus ou ajournement</h3>
            <p className="imk-fee-desc">
              Ajournement, irrecevabilité, refus de naturalisation ou de certificat de nationalité.
            </p>
            <a href="#contact" className="imk-underline-link imk-fee-link">
              Faire examiner ma décision <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <FeeDisclosure id="fees-panel-recours">
              <ul className="imk-fee-checks">
                {RECOURS_ETAPES.map((e) => (
                  <li key={e}>
                    <CheckCircle2 size={14} aria-hidden="true" />
                    <span>{e}</span>
                  </li>
                ))}
              </ul>
            </FeeDisclosure>
          </article>
        </div>

        <p className="imk-rin-note">
          Convention d’honoraires écrite préalable (RIN) · CNF, réintégration et déclarations sur
          devis après Bilan · Hors frais administratifs et traductions · Aucun résultat garanti.
        </p>
      </div>
    </section>
  );
}
