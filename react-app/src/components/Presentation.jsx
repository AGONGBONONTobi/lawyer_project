import { motion, useReducedMotion } from "motion/react";
import { revealProps } from "../lib/motion";
import { CurtainReveal, Magnetic, TextMaskReveal } from "./motion/MotionPrimitives";

const CABINET_FACTS = [
  { label: "Barreau", value: "Barreau de Paris · CAPA 2022 · Serment février 2024" },
  { label: "Formation", value: "EMLYON Business School · Master 2 Droit européen (Cergy)" },
  { label: "Langues", value: "Français, anglais et italien" },
  { label: "Cabinet", value: "2 Rue Mariotte, 75017 Paris · Au cabinet ou en visioconférence" },
];

/**
 * Presentation — Split asymétrique IMK.ca (imk-scroll-4.png) :
 * Bio directe + tableau de repères par filets 1px (zéro pilules encadrées).
 */
export default function Presentation({ sectionRef }) {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section className="imk-band" id="presentation" ref={sectionRef} aria-labelledby="cab-title">
      <div className="imk-shell imk-cab-split">
        <div className="imk-cab-copy">
          <span className="imk-eyebrow">LE CABINET · MAÎTRE MORADÉKÉ BADIROU</span>
          <TextMaskReveal as="h2" className="imk-h2" id="cab-title">
            Avocate au Barreau de Paris, engagée à vos côtés.
          </TextMaskReveal>
          <motion.p className="imk-cab-lead" {...revealProps(reduceMotion, { delay: 0.08 })}>
            Diplômée de l’EMLYON et d’un Master 2 en droit européen (Cergy), Maître Moradéké Badirou
            a prêté serment au Barreau de Paris en février 2024. Elle suit personnellement chaque
            dossier, en français, en anglais ou en italien, rue Mariotte (Paris 17e) ou en
            visioconférence.
          </motion.p>

          <dl className="imk-cab-ledger">
            {CABINET_FACTS.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="imk-cab-actions">
            <Magnetic strength={0.14}>
              <a href="#contact" className="imk-btn-ink">
                Réserver mon Bilan · 150 € TTC
              </a>
            </Magnetic>
            <a href="tel:0671429695" className="imk-underline-link">
              06 71 42 96 95
            </a>
          </div>
        </div>

        <CurtainReveal className="imk-cab-photo">
          <figure style={{ margin: 0, width: "100%", height: "100%" }}>
            <img
              src="/assets/img/moradeke-badirou-portrait.jpg"
              alt="Portrait de Maître Moradéké Badirou, avocate au Barreau de Paris"
              width="640"
              height="853"
              loading="lazy"
            />
          </figure>
        </CurtainReveal>
      </div>
    </section>
  );
}
