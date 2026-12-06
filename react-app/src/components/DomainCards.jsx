import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowUpRight, CheckCircle2, ChevronDown } from "lucide-react";
import { DOMAINES_PAR_DEFAUT, fetchDomainesPublies } from "../lib/domaines";

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

const IMAGE_POSITIONS = {
  commercial: "center 24%",
  famille: "58% 32%",
  "droit-etrangers": "center 45%",
  etrangers: "center 45%",
};

const IMAGE_ALTS = {
  "/assets/img/notre-dame.jpg":
    "Façade occidentale d’une grande cathédrale gothique, avec sa rosace et ses deux tours, sous un ciel clair.",
  "/assets/img/cabinet-paris17-salon.jpg":
    "Salon lumineux d’un cabinet d’avocat parisien baigné de lumière naturelle, bureau en chêne et grandes fenêtres haussmanniennes.",
};

function getDomainImagePosition(domain) {
  if (!domain) return "center center";
  return IMAGE_POSITIONS[domain.slug] || "center center";
}

/**
 * Index interactif « Hover / Click Accordion Rows » (7fr / 5fr) avec cadre photo sticky 16:10.
 * Repli garanti sur DOMAINES_PAR_DEFAUT si Supabase est indisponible et compatibilité complète
 * avec la prop `dossiers` (utilisée notamment pour les aperçus back-office).
 */
export default function DomainCards({ dossiers }) {
  const [domaines, setDomaines] = useState(DOMAINES_PAR_DEFAUT);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    if (dossiers) return;
    let actif = true;
    fetchDomainesPublies().then((d) => {
      if (actif) setDomaines(d);
    });
    return () => {
      actif = false;
    };
  }, [dossiers]);

  const listeBrute = dossiers ?? domaines;
  const liste = (listeBrute || [])
    .filter((d) => {
      const slug = (d.slug || "").toLowerCase();
      const label = (d.domain || "").toLowerCase();
      return !slug.includes("commercial") && !label.includes("commercial");
    })
    .sort((a, b) => {
      const rang = (item) => {
        const s = (item.slug || item.domain || "").toLowerCase();
        if (s.includes("etranger")) return 0;
        if (s.includes("famille")) return 1;
        return 2;
      };
      return rang(a) - rang(b);
    });
  if (liste.length === 0) return null;

  const safeIndex = Math.min(activeIndex, liste.length - 1);
  const activeDomain = liste[safeIndex] || liste[0];
  const activeSlug = activeDomain.slug ?? activeDomain.id ?? String(safeIndex);
  const fallbackImg =
    DOMAINES_PAR_DEFAUT[safeIndex]?.img || DOMAINES_PAR_DEFAUT[0].img;
  const activeFlat = activeDomain.flat || null;
  const activeImg = activeFlat ? null : activeDomain.img || fallbackImg;
  // Les lignes Supabase n'ont pas de champ alt : on retombe sur celui des valeurs par défaut
  // (par slug ou par fichier image), puis sur une description des photos connues.
  const activeAlt =
    activeDomain.alt ??
    DOMAINES_PAR_DEFAUT.find(
      (d) => d.slug === activeDomain.slug || (d.img && d.img === activeDomain.img)
    )?.alt ??
    IMAGE_ALTS[activeDomain.img] ??
    "";

  return (
    <div className="kuem-domains-index-layout">
      {/* Colonne gauche (7fr) : 3 grandes lignes architecturales interactives */}
      <div className="kuem-domains-accordion-list">
        {liste.map((d, i) => {
          const isActive = i === safeIndex;
          const itemKey = d.slug ?? d.id ?? `domain-${i}`;
          const triggerId = `domain-trigger-${itemKey}`;
          const panelId = `domain-panel-${itemKey}`;
          const points = Array.isArray(d.points) ? d.points : [];

          return (
            <article
              key={itemKey}
              className={`kuem-domain-row ${isActive ? "is-active" : ""}`}
              onMouseEnter={() => setActiveIndex(i)}
            >
              <h3 className="kuem-domain-row-heading">
                <button
                  type="button"
                  id={triggerId}
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  onClick={() => setActiveIndex(i)}
                  className="kuem-domain-row-trigger"
                >
                  <span className="kuem-domain-row-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="kuem-domain-row-titles">
                    <span className="kuem-domain-row-title">{d.domain}</span>
                    {d.subtitle && (
                      <span className="kuem-domain-row-sub">{d.subtitle}</span>
                    )}
                  </span>

                  <span className="kuem-domain-row-chevron" aria-hidden="true">
                    <ChevronDown size={18} />
                  </span>
                </button>
              </h3>

              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    key={panelId}
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="kuem-domain-row-panel"
                    initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { duration: 0.3, ease: SMOOTH_EASE }
                    }
                  >
                    <div className="kuem-domain-row-panel-inner">
                      {points.length > 0 && (
                        <ul className="kuem-domain-row-points">
                          {points.map((pt) => (
                            <li key={pt}>
                              <CheckCircle2 size={16} aria-hidden="true" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <a href="#contact" className="kuem-domain-cta">
                        Consulter <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          );
        })}
      </div>

      {/* Colonne droite (5fr) : Cadre photo sticky 16:10 arrondi 28px avec crossfade */}
      <figure className="kuem-domains-media-col">
        <div className="kuem-domain-stage-frame">
          <AnimatePresence initial={false}>
            <motion.div
              key={activeSlug}
              className="kuem-domain-stage-slide"
              initial={reduceMotion ? false : { opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.34, ease: SMOOTH_EASE }
              }
            >
              {activeFlat ? (
                <div className="kuem-domain-stage-flat" aria-hidden="true">
                  <strong>{activeFlat}</strong>
                </div>
              ) : (
                <img
                  src={activeImg}
                  alt={activeAlt}
                  loading="lazy"
                  style={{ objectPosition: getDomainImagePosition(activeDomain) }}
                  className="kuem-domain-stage-img"
                />
              )}
            </motion.div>
          </AnimatePresence>

          <div className="kuem-domain-stage-scrim" aria-hidden="true" />

          <figcaption className="kuem-domain-stage-badge">
            <span className="kuem-domain-stage-num">
              {String(safeIndex + 1).padStart(2, "0")}
            </span>
            <div className="kuem-domain-stage-meta">
              <strong className="kuem-domain-stage-title">
                {activeDomain.domain}
              </strong>
              {activeDomain.subtitle && (
                <span className="kuem-domain-stage-sub">
                  {activeDomain.subtitle}
                </span>
              )}
            </div>
          </figcaption>
        </div>
      </figure>
    </div>
  );
}
