import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type NavItem = {
  id: string;
  label: string;
  href: string;
  matches: string[];
};

// « Titres de séjour » et « OQTF » partagent la section #sejour-oqtf :
// seule la première porte l'état actif du scroll-spy.
const NAV_ITEMS: NavItem[] = [
  { id: "nationalite", label: "Nationalité", href: "#nationalite", matches: ["nationalite"] },
  {
    id: "sejour",
    label: "Titres de séjour",
    href: "#sejour-oqtf",
    matches: ["sejour-oqtf", "employeurs", "competences"],
  },
  { id: "oqtf", label: "OQTF", href: "#sejour-oqtf", matches: [] },
  { id: "honoraires", label: "Honoraires", href: "#honoraires", matches: ["honoraires"] },
  {
    id: "presentation",
    label: "Le cabinet",
    href: "#presentation",
    matches: ["presentation", "faq"],
  },
];

const SCROLLED_AT = 32;

export function AnimatedNavFramer({ activeSection }: { activeSection?: string | null }) {
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLLED_AT);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) burgerRef.current?.focus();
  }, []);

  // Échap ferme le menu et rend le focus au bouton burger.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu(true);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, closeMenu]);

  // À l'ouverture, le focus va au premier lien du menu.
  useEffect(() => {
    if (open) menuRef.current?.querySelector<HTMLElement>("a[href]")?.focus();
  }, [open]);

  // Focus piégé entre le bouton burger et les liens du menu ouvert.
  const trapFocus = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (!open || event.key !== "Tab") return;
    const focusables = [
      burgerRef.current,
      ...Array.from(menuRef.current?.querySelectorAll<HTMLElement>("a[href]") ?? []),
    ].filter(Boolean) as HTMLElement[];
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const current = document.activeElement;
    if (event.shiftKey && current === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && current === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <header
      className={`site-header ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}
      onKeyDown={trapFocus}
    >
      <div className="site-header-inner">
        <a href="#accueil" className="site-logo" aria-label="Maître Moradéké Badirou — Accueil">
          <span className="site-logo-letters">MB</span>
          <span className="site-logo-dot" aria-hidden="true" />
        </a>

        <nav aria-label="Navigation principale" className="site-nav">
          <ul className="site-nav-links">
            {NAV_ITEMS.map((item) => {
              const isActive = Boolean(activeSection && item.matches.includes(activeSection));
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`site-nav-link ${isActive ? "is-active" : ""}`}
                    aria-current={isActive ? "location" : undefined}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={reduceMotion ? undefined : "site-nav-active"}
                        className="site-nav-active-bg"
                        aria-hidden="true"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                      />
                    )}
                    <span className="site-nav-label">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <a href="#contact" className="site-nav-rdv">
            Rendez-vous
          </a>
        </nav>

        <div className="site-mobile-actions">
          <a href="#sejour-oqtf" className="site-urgent">
            Urgence OQTF
          </a>
          <button
            ref={burgerRef}
            type="button"
            className="site-burger"
            aria-expanded={open}
            aria-controls={open ? "site-menu" : undefined}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="site-burger-bars" aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="site-menu-backdrop"
              aria-hidden="true"
              onClick={() => closeMenu(false)}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.18 }}
            />
            <motion.div
              id="site-menu"
              ref={menuRef}
              className="site-menu"
              initial={reduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
            >
              <nav aria-label="Menu mobile">
                <ul>
                  {NAV_ITEMS.map((item) => (
                    <li key={item.id}>
                      <a href={item.href} className="site-menu-link" onClick={() => closeMenu(false)}>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <a href="#contact" className="site-menu-rdv" onClick={() => closeMenu(false)}>
                Rendez-vous
              </a>
              <a href="tel:0671429695" className="site-menu-tel">
                Appeler · 06 71 42 96 95
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
