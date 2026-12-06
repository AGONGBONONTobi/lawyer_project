import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "motion/react";
import { SPRING_PILL } from "../../lib/motion";
import { useI18n } from "../../lib/i18n";

type AnimatedNavProps = {
  activeSection?: string;
};

/**
 * Header plat et raffiné « Maison Parisienne Éditoriale » + Motion.dev :
 * Logo officiel + Moradéké Badirou, filet Or Champagne glissant (layoutId),
 * sélecteur FR / EN et CTA rectangulaire 2px Rendez-vous.
 */
export function AnimatedNavFramer({ activeSection }: AnimatedNavProps) {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  const navItems = [
    { id: "accompagnement", label: t.nav.accompagnement, href: "#accompagnement", matches: ["accompagnement"] },
    { id: "nationalite", label: t.nav.nationalite, href: "#nationalite", matches: ["nationalite"] },
    { id: "titres-sejour", label: t.nav.sejour, href: "#titres-sejour", matches: ["titres-sejour"] },
    { id: "competences", label: t.nav.domaines, href: "#competences", matches: ["competences"] },
    { id: "presentation", label: t.nav.cabinet, href: "#presentation", matches: ["presentation"] },
    { id: "faq", label: t.nav.questions, href: "#faq", matches: ["faq"] },
  ];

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
      ...Array.from(menuRef.current?.querySelectorAll<HTMLElement>("a[href], button") ?? []),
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
      className={`mpe-header mpe-header-polene ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}
      onKeyDown={trapFocus}
    >
      <div className="mpe-header-inner">
        <a href="#accueil" className="mpe-brand-polene" aria-label="Maître Moradéké Badirou">
          <img
            src="/assets/img/moradeke-badirou-logo.png"
            alt=""
            className="mpe-brand-logo-img"
            width="52"
            height="34"
          />
          <span className="mpe-brand-sep" aria-hidden="true" />
          <span className="mpe-brand-name">Moradéké Badirou</span>
        </a>

        <nav aria-label="Navigation principale" className="mpe-nav">
          <ul className="mpe-nav-links">
            {navItems.map((item) => {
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
          <div className="mpe-lang-switch" role="group" aria-label="Langue / Language">
            <button
              type="button"
              className={`mpe-lang-btn ${lang === "fr" ? "is-active" : ""}`}
              aria-pressed={lang === "fr"}
              onClick={() => setLang("fr")}
            >
              FR
            </button>
            <span className="mpe-lang-sep" aria-hidden="true">/</span>
            <button
              type="button"
              className={`mpe-lang-btn ${lang === "en" ? "is-active" : ""}`}
              aria-pressed={lang === "en"}
              onClick={() => setLang("en")}
            >
              EN
            </button>
          </div>
          <a href="#contact" className="mpe-nav-cta-polene">
            {t.nav.rdv}
          </a>
        </nav>

        <div className="mpe-mobile-actions">
          <button
            type="button"
            className="mpe-lang-mobile"
            onClick={() => setLang(lang === "fr" ? "en" : "fr")}
            aria-label={lang === "fr" ? "Switch to English" : "Passer en français"}
          >
            {lang === "fr" ? "EN" : "FR"}
          </button>
          <a href="#contact" className="mpe-nav-cta-polene mpe-mobile-rdv">
            {t.nav.rdv}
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
            {navItems.map((item) => {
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
              {t.nav.prendreRdv}
            </a>
            <a href="tel:0671429695" className="mpe-btn mpe-btn-outline" onClick={() => setOpen(false)}>
              {t.nav.appeler}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
