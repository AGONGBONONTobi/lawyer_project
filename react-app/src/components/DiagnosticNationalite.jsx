import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { MOTION_EASE, VIEWPORT_ONCE, revealProps } from "../lib/motion";
import { useI18n } from "../lib/i18n";
import { QUESTIONS } from "../lib/diagnostic";
import { HairlineDraw, Magnetic, TextMaskReveal } from "./motion/MotionPrimitives";

/**
 * Diagnostic nationalité — remplace la section « Accompagnement » (retour cliente).
 *
 * Une seule section qui présente à la fois la nationalité (ce que l'on
 * cherche) et le diagnostic (comment on le cherche), sans redire les 8 voies
 * détaillées juste après. La carte de droite reprend la vraie première
 * question du questionnaire : un clic lance le diagnostic avec cette réponse.
 */
export default function DiagnosticNationalite({ sectionRef }) {
  const reduceMotion = Boolean(useReducedMotion());
  const navigate = useNavigate();
  const { t, lang } = useI18n();
  const d = t.diag;
  const premiere = QUESTIONS[0];

  const startWith = (value) => navigate("/diagnostic", { state: { premiere: value } });

  return (
    <section className="mpe-diag-section" id="diagnostic" ref={sectionRef} aria-labelledby="diag-title">
      <div className="mpe-diag-shell">
        <div className="mpe-diag-copy">
          <span className="mpe-diag-eyebrow">{d.eyebrow}</span>

          <TextMaskReveal as="h2" className="mpe-diag-title" id="diag-title">
            {d.title}
          </TextMaskReveal>

          <motion.p className="mpe-diag-lead" {...revealProps(reduceMotion, { delay: 0.08 })}>
            {d.lead}
          </motion.p>

          <HairlineDraw className="mpe-diag-rule" delay={0.12} />

          <ol className="mpe-diag-steps">
            {d.steps.map((s, i) => (
              <motion.li
                key={s.num}
                className="mpe-diag-step"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.45, delay: 0.1 + i * 0.08, ease: MOTION_EASE }}
              >
                <span className="mpe-diag-step-num" aria-hidden="true">{s.num}</span>
                <div>
                  <h3 className="mpe-diag-step-title">{s.title}</h3>
                  <p className="mpe-diag-step-desc">{s.desc}</p>
                </div>
              </motion.li>
            ))}
          </ol>

          <motion.div className="mpe-diag-actions" {...revealProps(reduceMotion, { delay: 0.2 })}>
            <Magnetic strength={0.12}>
              <Link className="mpe-btn-polene-diag" to="/diagnostic">
                <span className="mpe-btn-polene-diag-label">{d.cta}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </Magnetic>
            <a className="mpe-btn-polene-outline" href="#contact">{d.ctaBilan}</a>
          </motion.div>

          <p className="mpe-diag-note">{d.note}</p>
        </div>

        <motion.aside
          className="mpe-diag-card"
          aria-label={d.cardStep}
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.6, delay: 0.1, ease: MOTION_EASE }}
        >
          <div className="mpe-diag-card-head">
            <span className="mpe-diag-card-step">{d.cardStep}</span>
            <span className="mpe-diag-card-progress" aria-hidden="true">
              <span style={{ width: `${100 / QUESTIONS.length}%` }} />
            </span>
          </div>

          {/* Les libellés du questionnaire n'existent qu'en français. */}
          <p className="mpe-diag-card-question" lang="fr">{premiere.title}</p>
          <p className="mpe-diag-card-hint">{d.cardHint}</p>

          <div className="mpe-diag-card-options" role="group" aria-label={premiere.title}>
            {premiere.options.map(([value, label]) => (
              <button
                key={value}
                type="button"
                className="mpe-diag-card-option"
                onClick={() => startWith(value)}
                lang="fr"
              >
                <span className="mpe-diag-card-radio" aria-hidden="true" />
                <span>{label}</span>
                <ArrowRight size={15} aria-hidden="true" className="mpe-diag-card-arrow" />
              </button>
            ))}
          </div>

          <p className="mpe-diag-card-foot">{d.cardFoot}</p>

          <div className="mpe-diag-card-sign">
            <img
              src="/assets/img/moradeke-badirou-portrait.jpg"
              alt=""
              width="56"
              height="56"
              loading="lazy"
            />
            <p lang={lang}>{d.cardSign}</p>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
