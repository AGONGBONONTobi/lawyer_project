import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Tag from "./Tag";
import { EASE, VIEW } from "../lib/motion";

const MotionLink = motion.create(Link);

const CARTE = {
  hidden: { opacity: 0, y: 28 },
  show: (delay = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE, delay } }),
  hover: { y: -4, transition: { duration: 0.35, ease: EASE } },
};
const IMG = { hover: { scale: 1.04, transition: { duration: 0.9, ease: EASE } } };
const FLECHE = { hover: { x: 4, transition: { duration: 0.3, ease: EASE } } };

/** Carte photo arrondie, texte posé sur l'image, carte entière = un lien (DESIGN.md 4.1). Entrée en cascade (`delay`), survol : image +4 %, flèche qui glisse, carte qui se soulève. */
export default function PhotoCard({ etiquette, titre, accroche, src, position, to, href, compact = false, lazy = true, width = 1600, height = 893, delay = 0 }) {
  const reduit = useReducedMotion();
  const [entre, setEntre] = useState(false);
  const Img = reduit ? "img" : motion.img;
  const Fleche = reduit ? "span" : motion.span;
  const contenu = (
    <>
      <Img
        className="cl-carte-img"
        src={src}
        alt=""
        width={width}
        height={height}
        loading={lazy ? "lazy" : undefined}
        decoding="async"
        style={{ objectPosition: position }}
        {...(reduit ? {} : { variants: IMG })}
      />
      <span className="cl-fleche" aria-hidden="true">
        <Fleche style={{ display: "grid" }} {...(reduit ? {} : { variants: FLECHE })}>
          <ArrowRight size={20} />
        </Fleche>
      </span>
      <div className={`cl-carte-in${compact ? " cl-carte-in--compact" : ""}`}>
        <Tag variant="photo">{etiquette}</Tag>
        <h3>{titre}</h3>
        <p>{accroche}</p>
      </div>
    </>
  );
  const cls = `cl-carte${compact ? " cl-carte--compact" : ""}`;
  // Le décalage d'entrée (`delay`) ne sert qu'à la première apparition : le retour de survol n'est pas retardé.
  const anim = reduit
    ? {}
    : {
        variants: CARTE,
        initial: "hidden",
        whileInView: "show",
        whileHover: "hover",
        viewport: VIEW,
        custom: entre ? 0 : delay,
        onAnimationComplete: (d) => d === "show" && setEntre(true),
      };
  if (to) {
    return (
      <MotionLink to={to} className={cls} {...anim}>
        {contenu}
      </MotionLink>
    );
  }
  return (
    <motion.a href={href} className={cls} {...anim}>
      {contenu}
    </motion.a>
  );
}
