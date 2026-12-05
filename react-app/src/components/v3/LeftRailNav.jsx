import { useState } from "react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { MOTION_EASE, SPRING_PILL } from "../../lib/motion";

const CHAPTERS = [
  { id: "accueil", numeral: "I", label: "L’Essentiel", href: "#accueil" },
  { id: "situation", numeral: "II", label: "Urgence & Séjour", href: "#situation" },
  { id: "nationalite", numeral: "III", label: "Les 8 Voies", href: "#nationalite" },
  { id: "cabinet", numeral: "IV", label: "Cabinet & A → Z", href: "#cabinet" },
  { id: "honoraires", numeral: "V", label: "Honoraires & FAQ", href: "#honoraires" },
  { id: "contact", numeral: "VI", label: "Rendez-vous", href: "#contact" },
];

/**
 * LeftRailNav — Navigation latérale architecturale fixe (248px sur desktop) :
 * Rupture totale avec la barre horizontale classique. Fonctionne comme le sommaire
 * vivant d’une monographie parisienne avec progression synchronisée au scroll.
 */
export default function LeftRailNav({ activeChapter }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      {/* Rail latéral fixe Desktop (>= 1080px) */}
      <aside className="bs-rail" aria-label="Sommaire du cabinet">
        <div className="bs-rail-top">
          <a href="#accueil" className="bs-monogram" aria-label="Maître Moradéké Badirou — Accueil">
            <span className="bs-monogram-mark">MB</span>
            <span className="bs-monogram-text">
              <strong>Moradéké Badirou</strong>
              <span>Barreau de Paris</span>
            </span>
          </a>
        </div>

        <nav className="bs-rail-nav" aria-label="Navigation par chapitres">
          <ul className="bs-rail-list">
            {CHAPTERS.map((chap) => {
              const isActive = activeChapter === chap.id;
              return (
                <li key={chap.id}>
                  <a
                    href={chap.href}
                    className={`bs-rail-link ${isActive ? "is-active" : ""}`}
                    aria-current={isActive ? "location" : undefined}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="bs-rail-indicator"
                        className="bs-rail-indicator"
                        transition={SPRING_PILL}
                        aria-hidden="true"
                      />
                    )}
                    <span className="bs-rail-num">{chap.numeral}</span>
                    <span className="bs-rail-label">{chap.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="bs-rail-foot">
          <div className="bs-rail-status">
            <span className="bs-live-dot" aria-hidden="true" />
            <span>Paris 17e · Visio · FR / EN / IT</span>
          </div>
          <a href="tel:0671429695" className="bs-rail-urgent">
            <Phone size={13} aria-hidden="true" />
            <span>Urgence · 06 71 42 96 95</span>
          </a>
          <a href="#contact" className="bs-rail-cta">
            <span>Bilan 1h · 150 €</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </aside>

      {/* Barre flottante Mobile / Tablette (< 1080px) */}
      <header className="bs-mobile-bar">
        <a href="#accueil" className="bs-mobile-brand">
          <strong>MB</strong>
          <span>Maître Badirou · Paris</span>
        </a>
        <div className="bs-mobile-right">
          <a href="tel:0671429695" className="bs-mobile-urgent">
            Urgence OQTF
          </a>
          <button
            type="button"
            className="bs-mobile-burger"
            aria-label={drawerOpen ? "Fermer le sommaire" : "Ouvrir le sommaire"}
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((v) => !v)}
          >
            {drawerOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.nav
            className="bs-mobile-drawer"
            aria-label="Sommaire mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
          >
            <ul>
              {CHAPTERS.map((chap) => (
                <li key={chap.id}>
                  <a href={chap.href} onClick={() => setDrawerOpen(false)}>
                    <span className="bs-rail-num">{chap.numeral}</span>
                    <span>{chap.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="bs-mobile-drawer-cta">
              <a href="#contact" className="bs-btn-ink" onClick={() => setDrawerOpen(false)}>
                Réserver un Bilan · 150 € TTC
              </a>
              <a href="tel:0671429695" className="bs-btn-outline" onClick={() => setDrawerOpen(false)}>
                Appeler · 06 71 42 96 95
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
