import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "motion/react";
import { SPRING_PILL } from "../../lib/motion";

const NAV_ITEMS = [
  { id: "accompagnement", label: "Accompagnement", href: "#accompagnement", matches: ["accompagnement"] },
  { id: "nationalite", label: "Nationalité", href: "#nationalite", matches: ["nationalite"] },
  { id: "titres-sejour", label: "Titres de séjour", href: "#titres-sejour", matches: ["titres-sejour"] },
  { id: "sejour-oqtf", label: "OQTF", href: "#sejour-oqtf", matches: ["sejour-oqtf"] },
  { id: "honoraires", label: "Honoraires", href: "#honoraires", matches: ["honoraires"] },
  { id: "presentation", label: "Le cabinet", href: "#presentation", matches: ["presentation", "faq"] },
];

type AnimatedNavProps = {
  activeSection?: string;
};

/**
 * Header plat et raffiné « Maison Parisienne Éditoriale » + Motion.dev :
 * Pleine largeur sur Blanc #FFFFFF, filet bas 1px #E0E0E0,
 * monogramme Fraunces MB + Maître Moradéké Badirou, filet Or Champagne glissant (layoutId),
 * CTA rectangulaire 2px Prendre rendez-vous.
 */
export function AnimatedNavFramer({ activeSection }: AnimatedNavProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 960) setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  useEffect(() => {
    if (open) menuRef.current?.querySelector<HTMLElement>("a[href]")?.focus();
  }, [open]);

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
      className={`mpe-header imk-header ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}
      onKeyDown={trapFocus}
    >
      <div className="imk-header-inner">
        <div className="imk-header-left">
          <a href="#accueil" className="imk-brand" aria-label="Maître Moradéké Badirou — Accueil">
            <strong>badirou<span className="imk-brand-dot">.</span></strong>
            <span>Avocate · Barreau de Paris</span>
          </a>

          <nav aria-label="Navigation principale" className="mpe-nav">
            <ul className="mpe-nav-links">
              {NAV_ITEMS.map((item) => {
                const isActive = Boolean(activeSection && item.matches.includes(activeSection));
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className={`mpe-nav-link ${isActive ? "is-active" : ""}`}
                      aria-current={isActive ? "location" : undefined}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="mpe-nav-underline"
                          className="mpe-nav-underline"
                          transition={SPRING_PILL}
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="imk-header-right">
          <span className="imk-langs" aria-label="Langues parlées">FR · EN · IT</span>
          <a href="tel:0671429695" className="imk-header-tel">
            <span className="imk-gold-dot" aria-hidden="true" />
            06 71 42 96 95
          </a>
          <a href="#contact" className="imk-header-cta">
            Prendre rendez-vous
          </a>
        </div>

        <div className="mpe-mobile-actions">
          <a href="#sejour-oqtf" className="mpe-mobile-oqtf">
            Urgence OQTF
          </a>
          <button
            ref={burgerRef}
            type="button"
            className="mpe-burger"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((was) => !was)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="site-menu" ref={menuRef} aria-label="Menu mobile" className="mpe-mobile-drawer">
          <ul className="mpe-mobile-links">
            {NAV_ITEMS.map((item) => {
              const isActive = Boolean(activeSection && item.matches.includes(activeSection));
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`mpe-mobile-link ${isActive ? "is-active" : ""}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mpe-mobile-drawer-footer">
            <a href="#contact" className="mpe-btn mpe-btn-primary" onClick={() => setOpen(false)}>
              Prendre rendez-vous · Bilan 1h
            </a>
            <a href="tel:0671429695" className="mpe-btn mpe-btn-outline" onClick={() => setOpen(false)}>
              Appeler · 06 71 42 96 95
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
