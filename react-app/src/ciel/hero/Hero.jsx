import { Fragment, useCallback, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import SkyCanvas from "./SkyCanvas";
import Button from "../components/Button";
import Tag from "../components/Tag";
import { EASE } from "../lib/motion";
import { TEL_AFFICHE, TEL_HREF } from "../lib/nav";
import { useSkyEligibility } from "../lib/useSkyEligibility";

const HERO_IMG = "/assets/img/ciel-toits-paris.webp";
const HERO_MASQUE = "/assets/img/ciel-toits-masque.webp";

// Entrée orchestrée (~1 s) : étiquette, fonction, titre mot à mot, chapeau, CTA, note, pastille OQTF.
const SCENE = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } } };
const LIGNE = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } };
const TITRE = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const MOT = {
  hidden: { opacity: 0, y: "0.35em", filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: EASE } },
};

// Les espaces insécables restent à l'intérieur d'un mot : les retours à la ligne ne changent pas.
const TITRE_MOTS = ["Devenez français", "ou", "vérifiez", "si", "vous", "l’êtes", "déjà."];

/** Hero « Ciel de Paris » : carte arrondie, ciel Three.js au-dessus de la photo fixe (DESIGN.md 6). */
export default function Hero() {
  const cardRef = useRef(null);
  const eligible = useSkyEligibility();
  const reduit = useReducedMotion();
  const [canvasOn, setCanvasOn] = useState(false);
  const onState = useCallback((v) => setCanvasOn(v), []);

  // Parallax léger : photo et ciel bougent ensemble (le masque des toits reste aligné).
  const { scrollYProgress } = useScroll({ target: cardRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "3%"]);
  const Fond = reduit ? "div" : motion.div;
  const Scene = reduit ? "div" : motion.div;
  const L = reduit ? "div" : motion.div;
  const P = reduit ? "p" : motion.p;
  const H1 = reduit ? "h1" : motion.h1;
  const Mot = reduit ? "span" : motion.span;
  const ligne = reduit ? {} : { variants: LIGNE };

  return (
    <section
      id="hero"
      ref={cardRef}
      className={`cl-hero${canvasOn ? " has-sky" : ""}`}
      aria-labelledby="titre-hero"
      style={{ "--cl-masque": `url(${HERO_MASQUE})` }}
    >
      <Fond className="cl-hero-fond" {...(reduit ? {} : { style: { y, scale: 1.06 } })}>
        <img className="cl-hero-img" src={HERO_IMG} alt="" width="1376" height="768" fetchPriority="high" decoding="async" />
        {eligible && <SkyCanvas cardRef={cardRef} on={canvasOn} onState={onState} />}
      </Fond>
      <div className="cl-hero-voile" aria-hidden="true" />

      <Scene className="cl-hero-in" {...(reduit ? {} : { variants: SCENE, initial: "hidden", animate: "show" })}>
        <L {...ligne}>
          <Tag variant="ciel">Maître Moradéké Badirou</Tag>
        </L>
        <L className="cl-hero-fonction" {...ligne}>
          Avocate au Barreau de Paris · Nationalité française et titres de séjour
        </L>
        <H1 id="titre-hero" {...(reduit ? {} : { variants: TITRE })}>
          {TITRE_MOTS.map((m, i) => (
            <Fragment key={m}>
              {i > 0 && " "}
              <Mot style={reduit ? undefined : { display: "inline-block" }} {...(reduit ? {} : { variants: MOT })}>
                {m}
              </Mot>
            </Fragment>
          ))}
        </H1>
        <P className="cl-lead" {...ligne}>
          Je vous reçois à Paris 17<sup>e</sup> ou en visio. Je vérifie vos droits, je prépare votre dossier et je le suis jusqu’à la décision.
        </P>
        <L className="cl-actions" {...ligne}>
          <Button variant="jaune" to="/diagnostic">
            Faire le diagnostic gratuit
          </Button>
          <Button variant="blanc" href="#honoraires">
            Réserver le Bilan nationalité&nbsp;· 150&nbsp;€&nbsp;TTC
          </Button>
        </L>
        <P className="cl-hero-note" {...ligne}>
          Gratuit, environ 3 minutes.
        </P>
        <L className="cl-urgence" {...ligne}>
          <span>Vous avez reçu une OQTF&nbsp;?</span>
          <a href={TEL_HREF}>
            <strong>Appelez le {TEL_AFFICHE}</strong>
          </a>
          <a href="#oqtf" className="cl-lien">
            Que faire&nbsp;?
          </a>
        </L>
      </Scene>
    </section>
  );
}
