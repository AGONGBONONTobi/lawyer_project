import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GSAP_EASE, SPRING_PILL } from "../lib/motion";
import { TextMaskReveal } from "./motion/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const STORY_CHAPTERS = [
  {
    id: "chapitre-sejour",
    num: "01",
    eyebrow: "01 · URGENCE & SÉJOUR",
    short: "Urgence",
    title: "Sortir de l’ombre, reprendre la main.",
    metric: "OQTF : 48 H · 7 JOURS · 1 MOIS",
    caption:
      "Dès la notification d’une OQTF ou d’un refus, le cabinet vous rappelle dans les meilleurs délais.",
    image: "/assets/img/chapitre-sejour-cafe-2k.jpg",
    width: 2400,
    height: 1340,
    position: "54% 62%",
    alt: "Un couple sourit et discute devant la terrasse d’un café parisien, dans la lumière dorée de fin de journée",
    ctaLabel: "Appeler · 06 71 42 96 95",
    ctaHref: "tel:0671429695",
    ctaVariant: "is-sun",
    tone: "is-forest",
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
    position: "50% 56%",
    alt: "Des familles et des amis se promènent et discutent au bord d’un bassin dans un jardin public ensoleillé",
    ctaLabel: "Faire le diagnostic · 3 min",
    ctaTo: "/diagnostic",
    ctaVariant: "is-dark-pill",
    tone: "is-sable",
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
    position: "50% 58%",
    alt: "Des personnes assises sur des chaises vertes dans un jardin public au coucher du soleil, avec un obélisque au fond de l’allée",
    ctaLabel: "Voir les 8 voies",
    ctaHref: "#nationalite",
    ctaVariant: "is-dark-pill",
    tone: "is-ivory",
    isPhone: false,
  },
];

/**
 * ScrollStoryShowcase v3 — Option C : Filmstrip Horizontal Tactile (style Apple Cards Carousel).
 * Cartes plein jour à glissement horizontal (`scroll-snap`), carte suivante en amorce à droite,
 * séparation franche photo lumineuse en haut / bandeau éditorial propre en bas (zéro voile sur les visages),
 * piloté par pilules Spring `layoutId`, flèches `← / →` et navigation clavier.
 * (v1 archivée dans design/versions/scroll-story-v1/, v2 Option A dans design/versions/scroll-story-v2-option-a/)
 */
export default function ScrollStoryShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = Boolean(useReducedMotion());
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);

  const total = STORY_CHAPTERS.length;

  useEffect(() => {
    if (!sectionRef.current) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(sectionRef.current, {
        y: 16,
        opacity: 0,
        duration: 0.56,
        ease: GSAP_EASE,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 92%",
          once: true,
        },
      });
    });
    return () => mm.revert();
  }, []);

  const scrollToCard = useCallback(
    (index) => {
      const clamped = Math.max(0, Math.min(total - 1, index));
      setActiveIndex(clamped);
      const track = trackRef.current;
      const card = cardRefs.current[clamped];
      if (!track || !card) return;
      const trackStyle = window.getComputedStyle(track);
      const padLeft = parseFloat(trackStyle.paddingLeft) || 0;
      track.scrollTo({
        left: Math.max(0, card.offsetLeft - padLeft),
        behavior: reduceMotion ? "auto" : "smooth",
      });
    },
    [reduceMotion, total]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;

    const syncActive = () => {
      raf = 0;
      const trackRect = track.getBoundingClientRect();
      const anchor = trackRect.left + trackRect.width * 0.28;
      let bestIdx = 0;
      let bestDist = Infinity;

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.left + rect.width * 0.35;
        const dist = Math.abs(center - anchor);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      setActiveIndex(bestIdx);
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(syncActive);
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  function handleTrackKeyDown(event) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollToCard(activeIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollToCard(activeIndex - 1);
    }
  }

  return (
    <section
      className="story-apple-band"
      ref={sectionRef}
      aria-label="Trois entrées dans votre situation"
    >
      {/* En-tête aligné sur la coque 1440px */}
      <div className="story-apple-head">
        <div>
          <span className="story-apple-kicker">VOTRE SITUATION · 3 ENTRÉES</span>
          <TextMaskReveal as="h2" className="story-apple-heading">
            Choisissez votre porte d’entrée.
          </TextMaskReveal>
        </div>

        <div className="story-apple-toolbar">
          <div className="story-apple-pills" role="tablist" aria-label="Chapitres">
            {STORY_CHAPTERS.map((chapter, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`${chapter.num} · ${chapter.short}`}
                  onClick={() => scrollToCard(idx)}
                  className={`story-apple-pill ${isSelected ? "is-selected" : ""}`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={reduceMotion ? undefined : "story-apple-pill-bg"}
                      className="story-apple-pill-bg"
                      aria-hidden="true"
                      transition={reduceMotion ? { duration: 0 } : SPRING_PILL}
                    />
                  )}
                  <span className="story-apple-pill-text">
                    <span>{chapter.num}</span>
                    <span className="story-apple-pill-short"> · {chapter.short}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="story-apple-arrows">
            <button
              type="button"
              className="story-apple-arrow"
              onClick={() => scrollToCard(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Carte précédente"
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="story-apple-arrow"
              onClick={() => scrollToCard(activeIndex + 1)}
              disabled={activeIndex === total - 1}
              aria-label="Carte suivante"
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Filmstrip horizontal tactile (carte active + amorce de la suivante à droite) */}
      <div
        ref={trackRef}
        className="story-apple-track"
        role="region"
        aria-roledescription="carrousel"
        aria-label="Trois situations juridiques"
        tabIndex={0}
        onKeyDown={handleTrackKeyDown}
      >
        {STORY_CHAPTERS.map((chapter, idx) => {
          const isActive = idx === activeIndex;
          return (
            <article
              key={chapter.id}
              id={chapter.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className={`story-apple-card ${chapter.tone} ${isActive ? "is-active" : ""}`}
              onClick={() => {
                if (!isActive) scrollToCard(idx);
              }}
            >
              {/* Photo 2K plein jour en haut : 0 % voile sur les visages */}
              <div className="story-apple-media">
                <picture>
                  <source
                    type="image/webp"
                    srcSet={`${chapter.image.replace(".jpg", "-1600.webp")} 1600w, ${chapter.image.replace(".jpg", "-2400.webp")} 2400w`}
                    sizes="(max-width: 768px) 88vw, 66vw"
                  />
                  <img
                    src={chapter.image}
                    alt={chapter.alt}
                    className="story-apple-img"
                    width={chapter.width}
                    height={chapter.height}
                    style={{ objectPosition: chapter.position }}
                    loading={idx === 0 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </picture>
              </div>

              {/* Bandeau éditorial propre en bas */}
              <div className="story-apple-body">
                <div className="story-apple-badges">
                  <span className="story-apple-eyebrow">{chapter.eyebrow}</span>
                  <span className="story-apple-metric">{chapter.metric}</span>
                </div>

                <div className="story-apple-footer-row">
                  <div className="story-apple-text">
                    <h3 className="story-apple-title">{chapter.title}</h3>
                    <p className="story-apple-caption">{chapter.caption}</p>
                  </div>

                  <div className="story-apple-cta-wrap">
                    {chapter.ctaTo ? (
                      <Link
                        to={chapter.ctaTo}
                        className={`kuem-cta-pill ${chapter.ctaVariant} story-apple-cta`}
                      >
                        <span>{chapter.ctaLabel}</span>
                        <ArrowUpRight size={17} aria-hidden="true" />
                      </Link>
                    ) : (
                      <a
                        href={chapter.ctaHref}
                        className={`kuem-cta-pill ${chapter.ctaVariant} story-apple-cta`}
                      >
                        {chapter.isPhone && <Phone size={16} aria-hidden="true" />}
                        <span>{chapter.ctaLabel}</span>
                        {!chapter.isPhone && <ArrowUpRight size={17} aria-hidden="true" />}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
