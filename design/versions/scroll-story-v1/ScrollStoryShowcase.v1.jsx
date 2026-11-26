import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

const STORY_CHAPTERS = [
  {
    id: "chapitre-sejour",
    num: "01",
    eyebrow: "01 · URGENCE & SÉJOUR",
    short: "Urgence & Séjour",
    title: "Sortir de l’ombre, reprendre la main.",
    metric: "OQTF : 48 H · 7 JOURS · 1 MOIS",
    caption: "Dès la notification d’une OQTF ou d’un refus, le cabinet vous rappelle dans les meilleurs délais.",
    image: "/assets/img/chapitre-sejour-cafe-2k.jpg",
    width: 2400,
    height: 1340,
    position: "60% 50%",
    zoom: 1,
    alt: "Un couple sourit et discute devant la terrasse d’un café parisien, dans la lumière dorée de fin de journée",
    ctaLabel: "Appeler · 06 71 42 96 95",
    ctaHref: "tel:0671429695",
    ctaVariant: "is-sun",
  },
  {
    id: "chapitre-reforme",
    num: "02",
    eyebrow: "02 · RÉFORME 2026",
    short: "Réforme 2026",
    title: "Anticipez le niveau B2 & l’examen civique.",
    metric: "B2 ORAL & ÉCRIT · EXAMEN CIVIQUE",
    caption: "Un dossier vérifié en amont limite le risque d’ajournement et vous aide à anticiper votre calendrier.",
    image: "/assets/img/honoraires-parc-paris-2k.jpg",
    width: 2752,
    height: 1536,
    position: "50% 50%",
    zoom: 1.22,
    alt: "Des familles et des amis se promènent et discutent au bord d’un bassin dans un jardin public ensoleillé",
    ctaLabel: "Faire le diagnostic · 3 min",
    ctaTo: "/diagnostic",
    ctaVariant: "is-sun",
  },
  {
    id: "chapitre-histoire",
    num: "03",
    eyebrow: "03 · VOTRE HISTOIRE",
    short: "Votre histoire",
    title: "Vous êtes peut‑être déjà français.",
    metric: "8 VOIES · ART. 18 À 24-2",
    caption: "Filiation, mariage, ascendant, frère ou sœur, naturalisation : chaque parcours a sa porte.",
    image: "/assets/img/voies-jardin-tuileries-2k.jpg",
    width: 2752,
    height: 1536,
    position: "50% 50%",
    zoom: 1.2,
    alt: "Des personnes assises sur des chaises vertes dans un jardin public au coucher du soleil, avec un obélisque au fond de l’allée",
    ctaLabel: "Voir les 8 voies",
    ctaHref: "#nationalite",
    ctaVariant: "is-glass",
  },
];

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const STICKY_TOP = 24;
const MOBILE_QUERY = "(max-width: 640px)";

function StoryCard({ chapter, index, last, metricsRef, reduceMotion }) {
  const { scrollY } = useScroll();

  // Progression de la carte suivante : de son entrée dans l'écran jusqu'à
  // son arrimage en haut (calculée depuis la position de page, indépendante du sticky).
  const progress = useTransform(scrollY, (y) => {
    const { stackTop, viewport, pitch } = metricsRef.current;
    const start = stackTop + (index + 1) * pitch - viewport;
    const end = stackTop + (index + 1) * pitch - STICKY_TOP;
    return clamp01((y - start) / (end - start));
  });
  const scale = useTransform(progress, [0, 1], [1, 0.92]);
  const shade = useTransform(progress, [0, 1], [0, 0.35]);
  const animated = !reduceMotion && !last;

  return (
    <motion.article
      id={chapter.id}
      className="story-card"
      style={{ zIndex: index + 1, ...(animated ? { scale } : null) }}
      aria-labelledby={`${chapter.id}-title`}
      data-last={last ? "true" : undefined}
    >
      <picture>
        <source
          type="image/webp"
          srcSet={`${chapter.image.replace(".jpg", "-1600.webp")} 1600w, ${chapter.image.replace(".jpg", "-2400.webp")} 2400w`}
          sizes="100vw"
        />
        <img
          src={chapter.image}
          alt={chapter.alt}
          className="story-card-img"
          width={chapter.width}
          height={chapter.height}
          style={{ objectPosition: chapter.position, "--sz": chapter.zoom }}
          loading="lazy"
          decoding="async"
        />
      </picture>
      <div className="story-card-gradient" aria-hidden="true" />

      <div className="story-card-content">
        <div className="story-card-top">
          <span className="story-card-eyebrow">{chapter.eyebrow}</span>
          <span className="story-card-metric">{chapter.metric}</span>
        </div>

        <div className="story-card-bottom">
          <h2 className="story-card-title" id={`${chapter.id}-title`}>
            {chapter.title}
          </h2>
          <p className="story-card-caption">{chapter.caption}</p>
          {chapter.ctaTo ? (
            <Link to={chapter.ctaTo} className={`kuem-cta-pill ${chapter.ctaVariant}`}>
              {chapter.ctaLabel}
            </Link>
          ) : (
            <a href={chapter.ctaHref} className={`kuem-cta-pill ${chapter.ctaVariant}`}>
              {chapter.ctaLabel}
            </a>
          )}
        </div>
      </div>

      {animated && (
        <motion.div className="story-card-shade" aria-hidden="true" style={{ opacity: shade }} />
      )}
    </motion.article>
  );
}

export default function ScrollStoryShowcase() {
  const reduceMotion = useReducedMotion();
  const stackRef = useRef(null);
  const metricsRef = useRef({ stackTop: 0, viewport: 800, pitch: 800 });
  const [activeId, setActiveId] = useState(STORY_CHAPTERS[0].id);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const measure = () => {
      const stack = stackRef.current;
      if (!stack) return;
      const viewport = window.innerHeight;
      const mobile = window.matchMedia(MOBILE_QUERY).matches;
      metricsRef.current = {
        stackTop: stack.getBoundingClientRect().top + window.scrollY,
        viewport,
        // ~100vh de défilement par carte sur desktop, ~110vh sur mobile
        pitch: viewport * (mobile ? 1.1 : 1),
      };
    };

    let frame = 0;
    const update = () => {
      frame = 0;
      const stack = stackRef.current;
      if (!stack) return;
      const vh = window.innerHeight;
      const rect = stack.getBoundingClientRect();
      setVisible(rect.top <= vh * 0.6 && rect.bottom >= vh * 0.4);
      let current = STORY_CHAPTERS[0].id;
      STORY_CHAPTERS.forEach((chapter) => {
        const el = document.getElementById(chapter.id);
        if (el && el.getBoundingClientRect().top <= vh * 0.5) current = chapter.id;
      });
      setActiveId(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    // Les images chargées en lazy ne changent pas la hauteur (cartes à hauteur fixe),
    // mais le contenu au-dessus peut bouger : on remesure après le chargement.
    window.addEventListener("load", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="story-band" aria-label="Trois entrées dans votre situation">
      <nav
        className={`story-index ${visible ? "is-visible" : ""}`}
        aria-label="Chapitres"
      >
        {STORY_CHAPTERS.map((chapter) => {
          const isActive = chapter.id === activeId;
          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className={`story-index-link ${isActive ? "is-active" : ""}`}
              aria-current={isActive ? "true" : undefined}
              aria-label={`${chapter.num} · ${chapter.short}`}
              tabIndex={visible ? undefined : -1}
            >
              {chapter.num}
            </a>
          );
        })}
      </nav>

      <div className="story-stack" ref={stackRef}>
        {STORY_CHAPTERS.map((chapter, i) => (
          <StoryCard
            key={chapter.id}
            chapter={chapter}
            index={i}
            last={i === STORY_CHAPTERS.length - 1}
            metricsRef={metricsRef}
            reduceMotion={reduceMotion}
          />
        ))}
      </div>
    </section>
  );
}
