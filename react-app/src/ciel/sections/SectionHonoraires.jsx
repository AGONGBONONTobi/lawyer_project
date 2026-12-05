import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Button from "../components/Button";
import PriceFigure from "../components/PriceFigure";
import PriceToggle from "../components/PriceToggle";
import Reveal from "../components/Reveal";
import { Stagger, StaggerItem } from "../components/Stagger";
import TitleBand from "../components/TitleBand";
import { BILAN, FORFAIT, FRANCISATION, MENTIONS_RIN, RECOURS } from "../../passeport/data/honoraires";

export default function SectionHonoraires() {
  const [bilanFait, setBilanFait] = useState(false);
  const reduit = useReducedMotion();
  const f = bilanFait ? FORFAIT.on : FORFAIT.off;
  return (
    <section id="honoraires" aria-labelledby="titre-honoraires">
      <TitleBand teinte="menthe" id="titre-honoraires" titre="Un prix annoncé avant de commencer" bouton="Réserver le Bilan nationalité" href="#contact" />
      <div className="cl-wide cl-honoraires">
        <Reveal>
          <PriceToggle checked={bilanFait} onChange={setBilanFait} />
        </Reveal>
        <Stagger className="cl-tarifs" gap={0.12}>
          <StaggerItem className="cl-tarif">
            <h3>Bilan nationalité</h3>
            <span className="cl-prix-ligne">
              <span className="cl-xl cl-xl--m">{BILAN.prix.replace(" TTC", "").replace(/ /g, " ")}</span>
              <span className="cl-prix-unite">TTC</span>
            </span>
            <p className="cl-tarif-note">{BILAN.note}</p>
            <p className="cl-tarif-note">Une heure, au cabinet ou en visioconférence</p>
            <Button variant="jaune" href="#contact">
              Réserver le Bilan nationalité
            </Button>
          </StaggerItem>
          <StaggerItem className="cl-tarif">
            <h3>Forfait naturalisation</h3>
            <PriceFigure value={f.prix} />
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={bilanFait ? "on" : "off"}
                className="cl-tarif-note"
                initial={reduit ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduit ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -8 }}
                transition={{ duration: reduit ? 0 : 0.22, ease: "easeOut" }}
              >
                {bilanFait ? `${f.deduction} · ${f.detail}` : f.detail}
              </motion.p>
            </AnimatePresence>
            <p className="cl-tarif-note">{FRANCISATION}</p>
            <span className="cl-sr" aria-live="polite">
              {f.annonce}
            </span>
          </StaggerItem>
          <StaggerItem className="cl-tarif">
            <h3>Recours (refus, ajournement)</h3>
            <span className="cl-xl cl-xl--m" style={{ fontSize: 44, lineHeight: 1.05 }}>
              {RECOURS.prix.replace(/ /g, " ")}
            </span>
            <p className="cl-tarif-note">{RECOURS.note}</p>
          </StaggerItem>
        </Stagger>
        <div className="cl-hono-mentions">
          <p className="cl-mention">{MENTIONS_RIN}</p>
        </div>
      </div>
    </section>
  );
}
