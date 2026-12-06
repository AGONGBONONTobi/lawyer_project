import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MOTION_EASE, SPRING_PILL, revealProps, useScrollParallax } from "../lib/motion";
import { useI18n } from "../lib/i18n";
import { CurtainReveal, HairlineDraw, TextMaskReveal } from "./motion/MotionPrimitives";

/**
 * Accompagnement — Diptyque Norm Architects + Steps interactifs 21st.dev
 * (rail actif glissant layoutId + ouverture fluide au clic/survol).
 */
export default function Accompagnement({ sectionRef }) {
  const reduceMotion = Boolean(useReducedMotion());
  const { t } = useI18n();
  const a = t.accomp;
  const portraitRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  useScrollParallax(portraitRef, { distance: 2.5, disabled: reduceMotion });

  return (
    <section
      className="mpe-diptych-section"
      id="accompagnement"
      ref={sectionRef}
      aria-labelledby="accomp-title"
    >
      <div className="mpe-diptych-shell">
        <div className="mpe-diptych-grid">
          <div className="mpe-diptych-media">
            <CurtainReveal className="mpe-diptych-portrait">
              <figure style={{ margin: 0, width: "100%", height: "100%", overflow: "hidden" }}>
                <img
                  ref={portraitRef}
                  src="/assets/img/moradeke-badirou-portrait.jpg"
                  alt="Maître Moradéké Badirou, avocate au Barreau de Paris"
                  width="900"
                  height="1200"
                  loading="eager"
                />
              </figure>
            </CurtainReveal>
            <p className="mpe-diptych-caption">{a.caption}</p>
          </div>

          <div className="mpe-diptych-copy">
            <span className="mpe-diptych-eyebrow">{a.eyebrow}</span>

            <TextMaskReveal as="h2" className="mpe-diptych-title" id="accomp-title">
              {a.title}
            </TextMaskReveal>

            <motion.p className="mpe-diptych-lead" {...revealProps(reduceMotion, { delay: 0.1 })}>
              {a.lead}
            </motion.p>

            <HairlineDraw className="mpe-diptych-rule" delay={0.14} />

            <div className="mpe-21-stepper" role="tablist" aria-label={a.eyebrow}>
              {a.steps.map((etape, index) => {
                const isActive = index === activeStep;
                return (
                  <button
                    key={etape.num}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStep(index)}
                    onMouseEnter={() => setActiveStep(index)}
                    className={`mpe-21-step ${isActive ? "is-active" : ""}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="mpe-accomp-rail"
                        className="mpe-21-step-rail"
                        transition={SPRING_PILL}
                        aria-hidden="true"
                      />
                    )}
                    <div className="mpe-21-step-head">
                      <span className="mpe-21-step-num">{etape.num}</span>
                      <span className="mpe-21-step-title">{etape.title}</span>
                    </div>
                    <p className="mpe-21-step-desc">{etape.desc}</p>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.p
                          className="mpe-21-step-detail"
                          initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                          transition={
                            reduceMotion ? { duration: 0 } : { duration: 0.28, ease: MOTION_EASE }
                          }
                        >
                          {etape.detail}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>

            <motion.div className="mpe-diptych-cta" {...revealProps(reduceMotion, { delay: 0.22 })}>
              <a href="#contact" className="mpe-text-cta">
                {a.cta} <ArrowRight size={14} aria-hidden="true" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
