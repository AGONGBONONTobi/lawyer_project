import { motion, useReducedMotion } from "motion/react";
import Button from "./Button";
import { EASE, VIEW } from "../lib/motion";

/** Bande de titre : titre serif, trait fin qui se dessine à l'entrée (scaleX), bouton contour (DESIGN.md 1.7). */
export default function TitleBand({ teinte = "ciel", id, titre, bouton, to, href }) {
  const reduit = useReducedMotion();
  const H2 = reduit ? "h2" : motion.h2;
  const Rule = reduit ? "span" : motion.span;
  return (
    <div className={`cl-band cl-band--${teinte}`}>
      <div className="cl-wide">
        <div className="cl-band-in">
          <H2 id={id} {...(reduit ? {} : { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: VIEW, transition: { duration: 0.6, ease: EASE } })}>
            {titre}
          </H2>
          <Rule
            className="cl-band-rule"
            aria-hidden="true"
            {...(reduit
              ? {}
              : {
                  style: { originX: 0 },
                  initial: { scaleX: 0 },
                  whileInView: { scaleX: 1 },
                  viewport: VIEW,
                  transition: { duration: 1, delay: 0.15, ease: EASE },
                })}
          />
          <Button variant="contour" to={to} href={href} style={teinte === "jaune" ? { borderColor: "var(--c-encre)" } : undefined}>
            {bouton}
          </Button>
        </div>
      </div>
    </div>
  );
}
