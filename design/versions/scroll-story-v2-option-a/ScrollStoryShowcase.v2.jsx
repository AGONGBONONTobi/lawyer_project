import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

const STORY_CHAPTERS = [
  {
    id: "chapitre-sejour",
    num: "01",
    eyebrow: "01 · URGENCE & SÉJOUR",
    short: "Urgence & Séjour",
    title: "Sortir de l’ombre, reprendre la main.",
    metric: "OQTF : 48 H · 7 JOURS · 1 MOIS",
    caption:
      "Dès la notification d’une OQTF ou d’un refus, le cabinet vous rappelle dans les meilleurs délais.",
    image: "/assets/img/chapitre-sejour-cafe-2k.jpg",
    width: 2400,
    height: 1340,
    position: "54% 64%",
    alt: "Un couple sourit et discute devant la terrasse d’un café parisien, dans la lumière dorée de fin de journée",
    ctaLabel: "Appeler · 06 71 42 96 95",
    ctaHref: "tel:0671429695",
    ctaVariant: "is-dark-pill",
    isPhone: true,
  },
  {
    id: "chapitre-reforme",
    num: "02",
    eyebrow: "02 · RÉFORME 2026",
    short: "Réforme 2026",
    title: "Anticipez le niveau B2 & l’examen civique.",
    metric: "B2 ORAL & ÉCRIT · EXAMEN CIVIQUE",
    caption:
      "Un dossier vérifié en amont limite le risque d’ajournement et vous aide à anticiper votre calendrier.",
    image: "/assets/img/honoraires-parc-paris-2k.jpg",
    width: 2752,
    height: 1536,
    position: "50% 58%",
    alt: "Des familles et des amis se promènent et discutent au bord d’un bassin dans un jardin public ensoleillé",
    ctaLabel: "Faire le diagnostic · 3 min",
    ctaTo: "/diagnostic",
    ctaVariant: "is-dark-pill",
    isPhone: false,
  },
  {
    id: "chapitre-histoire",
    num: "03",
    eyebrow: "03 · VOTRE HISTOIRE",
    short: "Votre histoire",
    title: "Vous êtes peut‑être déjà français.",
    metric: "8 VOIES · ART. 18 À 24-2",
    caption:
      "Filiation, mariage, ascendant, frère ou sœur, naturalisation : chaque parcours a sa porte.",
    image: "/assets/img/voies-jardin-tuileries-2k.jpg",
    width: 2752,
    height: 1536,
    position: "50% 60%",
    alt: "Des personnes assises sur des chaises vertes dans un jardin public au coucher du soleil, avec un obélisque au fond de l’allée",
    ctaLabel: "Voir les 8 voies",
    ctaHref: "#nationalite",
    ctaVariant: "is-dark-pill",
    isPhone: false,
  },
];

/**
 * ScrollStoryShowcase v2 — Option A : Scène Split Éditoriale Interactive.
 * Écrin Sable (#F0ECE3) 5fr / 7fr : texte éditorial pur à gauche,
 * photo 2K plein jour à droite (zéro voile sur les visages),
 * piloté par onglets Spring `layoutId` + `AnimatePresence` + entrée GSAP ScrollTrigger.
 * (v1 archivée dans design/versions/scroll-story-v1/)
 */
export default function ScrollStoryShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = Boolean(useReducedMotion());
  const shellRef = useRef(null);
  const tabRefs = useRef([]);

  const active = STORY_CHAPTERS[activeIndex];
  const total = STORY_CHAPTERS.length;

  useEffect(() => {
    if (reduceMotion || !shellRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(shellRef.current, {
        y: 26,
        opacity: 0,
        duration: 0.72,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: shellRef.current,
          start: "top 86%",
          once: true,
        },
      });
    }, shellRef);
    return () => ctx.revert();
  }, [reduceMotion]);

  function selectTab(index, moveFocus = false) {
    const next = (index + total) % total;
    setActiveIndex(next);
    if (moveFocus) {
      tabRefs.current[next]?.focus();
    }
  }

  function handleTabKeyDown(idx, event) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectTab(idx + 1, true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectTab(idx - 1, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectTab(0, true);
    } else if (event.key === "End") {
      event.preventDefault();
      selectTab(total - 1, true);
    }
  }

  return (
    <section
      className="story-split-band"
      aria-label="Trois entrées dans votre situation"
    >
      <div className="story-split-shell" ref={shellRef}>
        {/* Barre d'onglets segmentés en pilules (Cult UI / Motion Primitives) */}
        <div className="story-split-header">
          <div
            className="story-split-tabs"
            role="tablist"
            aria-label="Choisir votre situation"
          >
            {STORY_CHAPTERS.map((chapter, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={chapter.id}
                  id={`story-tab-${chapter.id}`}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`story-panel-${chapter.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => selectTab(idx)}
                  onKeyDown={(e) => handleTabKeyDown(idx, e)}
                  className={`story-split-tab ${isSelected ? "is-selected" : ""}`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={reduceMotion ? undefined : "story-split-tab-pill"}
                      className="story-split-tab-pill"
                      aria-hidden="true"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                    />
                  )}
                  <span className="story-split-tab-label">
                    <span className="story-split-tab-num">{chapter.num}</span>
                    <span>{chapter.short}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="story-split-controls" aria-label="Navigation entre les situations">
            <span className="story-split-counter" aria-live="polite">
              {active.num} / {String(total).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="story-split-arrow"
              onClick={() => selectTab(activeIndex - 1)}
              aria-label="Situation précédente"
            >
              <ArrowLeft size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="story-split-arrow"
              onClick={() => selectTab(activeIndex + 1)}
              aria-label="Situation suivante"
            >
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scène Split 5fr / 7fr : texte éditorial à gauche, photo plein jour à droite */}
        <div
          id={`story-panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`story-tab-${active.id}`}
          className="story-split-stage"
        >
          <div className="story-split-copy">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                className="story-split-copy-inner"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { duration: 0.28, ease: SMOOTH_EASE }
                }
              >
                <div className="story-split-badges">
                  <span className="story-split-eyebrow">{active.eyebrow}</span>
                  <span className="story-split-metric">{active.metric}</span>
                </div>

                <h2 className="story-split-title">{active.title}</h2>
                <p className="story-split-caption">{active.caption}</p>

                <div className="story-split-actions">
                  {active.ctaTo ? (
                    <Link
                      to={active.ctaTo}
                      className={`kuem-cta-pill ${active.ctaVariant} story-split-cta`}
                    >
                      <span>{active.ctaLabel}</span>
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </Link>
                  ) : (
                    <a
                      href={active.ctaHref}
                      className={`kuem-cta-pill ${active.ctaVariant} story-split-cta`}
                    >
                      {active.isPhone && <Phone size={16} aria-hidden="true" />}
                      <span>{active.ctaLabel}</span>
                      {!active.isPhone && <ArrowUpRight size={17} aria-hidden="true" />}
                    </a>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="story-split-media">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                className="story-split-media-frame"
                initial={reduceMotion ? false : { opacity: 0, scale: 1.035 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { duration: 0.38, ease: SMOOTH_EASE }
                }
              >
                <picture>
                  <source
                    type="image/webp"
                    srcSet={`${active.image.replace(".jpg", "-1600.webp")} 1600w, ${active.image.replace(".jpg", "-2400.webp")} 2400w`}
                    sizes="(max-width: 960px) 100vw, 58vw"
                  />
                  <img
                    src={active.image}
                    alt={active.alt}
                    className="story-split-img"
                    width={active.width}
                    height={active.height}
                    style={{ objectPosition: active.position }}
                    loading="eager"
                    decoding="async"
                  />
                </picture>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
