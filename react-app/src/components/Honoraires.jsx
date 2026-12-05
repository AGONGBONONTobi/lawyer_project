import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MOTION_EASE } from "../lib/motion";
import { Magnetic, TextMaskReveal } from "./motion/MotionPrimitives";
import { NumberTicker } from "./ui/chic-21st";

const BILAN_POINTS = [
  "Analyse de vos actes d’état civil et justificatifs",
  "Vérification des 8 voies du Code civil (Art. 18 à 24-2)",
  "Devis écrit préalable remis à l’issue de l’entretien",
];

const RECOURS_ETAPES = ["Analyse de la décision", "Recours préalable (RAPO)", "Requête tribunal"];

function FeeDisclosure({ id, children }) {
  const [open, setOpen] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <div className={`arch-fee-disc ${open ? "is-open" : ""}`}>
      <button
        type="button"
        className="arch-fee-disc-btn"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        <span>Ce qui est inclus</span>
        <Plus size={14} strokeWidth={1.7} className="arch-fee-plus" aria-hidden="true" />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            className="arch-fee-disc-panel"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.24, ease: MOTION_EASE }}
          >
            <div className="arch-fee-disc-inner">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Honoraires — « Le Grand Livre Architectural » :
 * Zéro cartes encadrées génériques : un grand livre tarifaire horizontal séparé par de fins filets 1px,
 * accompagné du simulateur interactif « Bilan 150 € déjà effectué ? » (2 160 € → 2 010 € TTC live).
 */
export default function Honoraires({ sectionRef }) {
  const [bilanDeduit, setBilanDeduit] = useState(false);
  const natTotal = bilanDeduit ? 2010 : 2160;
  const natSegment = bilanDeduit ? 670 : 720;

  const segments3x = [
    { step: "1/3 Ouverture", amount: `${natSegment} € TTC` },
    { step: "2/3 Constitution", amount: `${natSegment} € TTC` },
    { step: "3/3 Dépôt", amount: `${natSegment} € TTC` },
  ];

  return (
    <section
      className="arch-section arch-fees"
      id="honoraires"
      ref={sectionRef}
      aria-labelledby="hon-title"
    >
      <div className="arch-shell">
        <div className="arch-section-head">
          <div>
            <span className="arch-eyebrow">HONORAIRES</span>
            <TextMaskReveal as="h2" className="arch-h2" id="hon-title">
              Trois tarifs annoncés à l’avance.
            </TextMaskReveal>
          </div>

          <div className="arch-fees-sim">
            <button
              type="button"
              role="switch"
              aria-checked={bilanDeduit}
              onClick={() => setBilanDeduit((v) => !v)}
              className={`arch-switch ${bilanDeduit ? "is-on" : ""}`}
              aria-label="Simuler avec le bilan de 150 € déjà effectué"
            >
              <span className="arch-switch-thumb" />
            </button>
            <div className="arch-fees-sim-copy">
              <strong>Bilan 150 € déjà effectué ?</strong>
              <span>
                {bilanDeduit
                  ? "Déduction appliquée (−150 € TTC sur le forfait)"
                  : "Activez pour calculer votre reste à régler"}
              </span>
            </div>
          </div>
        </div>

        {/* Grand livre horizontal par filets 1px */}
        <div className="arch-ledger">
          {/* Ligne 01 : Bilan 1h */}
          <article className="arch-ledger-row">
            <div className="arch-ledger-meta">
              <span className="arch-idx-num">01</span>
              <span className="arch-ledger-tag">PREMIER RENDEZ-VOUS</span>
            </div>
            <div className="arch-ledger-main">
              <h3>Bilan nationalité (1h)</h3>
              <p>
                Une heure pour examiner votre situation, vérifier vos actes et définir la bonne
                procédure. Intégralement déduit si vous confiez le dossier.
              </p>
              <FeeDisclosure id="fees-panel-bilan">
                <ul className="arch-fee-checks">
                  {BILAN_POINTS.map((pt) => (
                    <li key={pt}>
                      <CheckCircle2 size={14} aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </FeeDisclosure>
            </div>
            <div className="arch-ledger-price">
              <p className="arch-price-val">
                <NumberTicker value={150} /> € <span>TTC</span>
              </p>
              <Magnetic strength={0.14}>
                <a href="#contact" className="arch-btn-ink">
                  Réserver mon Bilan <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </Magnetic>
            </div>
          </article>

          {/* Ligne 02 : Forfait Naturalisation (interactive) */}
          <article className="arch-ledger-row is-highlight">
            <div className="arch-ledger-meta">
              <span className="arch-idx-num">02</span>
              <span className="arch-ledger-tag">NATURALISATION</span>
              {bilanDeduit && <span className="arch-deduit-pill">−150 € déduits</span>}
            </div>
            <div className="arch-ledger-main">
              <h3>Forfait naturalisation complet</h3>
              <p>
                Constitution du dossier, dépôt sur l’ANEF ou en préfecture, suivi de l’instruction
                et préparation à l’entretien d’assimilation.
              </p>
              <span className="arch-ledger-sub">
                {bilanDeduit
                  ? `Reste à régler · ou 3 × ${natSegment} € TTC sans frais`
                  : "1 800 € HT · ou 3 × 720 € TTC sans frais · + 360 € TTC Francisation"}
              </span>
              <FeeDisclosure id="fees-panel-nat">
                <ul className="arch-fee-segments">
                  {segments3x.map((seg) => (
                    <li key={seg.step}>
                      <span>{seg.step}</span>
                      <strong>{seg.amount}</strong>
                    </li>
                  ))}
                </ul>
              </FeeDisclosure>
            </div>
            <div className="arch-ledger-price">
              <p className="arch-price-val">
                <NumberTicker value={natTotal} /> € <span>TTC</span>
              </p>
              <a href="#contact" className="arch-link-quiet">
                Préparer mon dossier <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* Ligne 03 : Contentieux */}
          <article className="arch-ledger-row">
            <div className="arch-ledger-meta">
              <span className="arch-idx-num">03</span>
              <span className="arch-ledger-tag">CONTENTIEUX</span>
            </div>
            <div className="arch-ledger-main">
              <h3>Recours refus ou ajournement</h3>
              <p>
                Ajournement, irrecevabilité, refus de naturalisation ou de certificat de nationalité
                devant le ministre (RAPO) et le tribunal administratif.
              </p>
              <span className="arch-ledger-sub">
                1 500 € HT · sur devis après lecture de la décision
              </span>
              <FeeDisclosure id="fees-panel-recours">
                <ul className="arch-fee-checks">
                  {RECOURS_ETAPES.map((e) => (
                    <li key={e}>
                      <CheckCircle2 size={14} aria-hidden="true" />
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              </FeeDisclosure>
            </div>
            <div className="arch-ledger-price">
              <p className="arch-price-val">
                Dès <NumberTicker value={1800} /> € <span>TTC</span>
              </p>
              <a href="#contact" className="arch-link-quiet">
                Faire examiner ma décision <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>

        <p className="arch-rin-note">
          Convention d’honoraires écrite préalable (RIN) · CNF, réintégration et déclarations sur
          devis après Bilan · Hors frais administratifs et traductions · Aucun résultat garanti.
        </p>
      </div>
    </section>
  );
}
