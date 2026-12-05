import { useEffect, useState } from "react";

/** Header : version couverture (dans le flux) + barre compacte fixe après la page 00. */
export default function PaHeader({ onOpenMenu, menuOpen, theme }) {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="pa-header">
        <a className="pa-brand" href="#accueil">
          <span className="pa-brand-name">Maître Moradéké Badirou</span>
        </a>
        <div className="pa-header-right">
          <button
            type="button"
            className="pa-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="pa-menu"
            aria-haspopup="dialog"
            onClick={(e) => onOpenMenu(e.currentTarget)}
          >
            Menu
          </button>
        </div>
      </header>
      <div
        className={`pa-bar${compact ? " is-on" : ""}`}
        data-pa-theme={theme}
        inert={!compact}
      >
        <a className="pa-bar-name" href="#accueil">Maître Moradéké Badirou</a>
        <button
          type="button"
          className="pa-menu-btn"
          aria-expanded={menuOpen}
          aria-controls="pa-menu"
          aria-haspopup="dialog"
          onClick={(e) => onOpenMenu(e.currentTarget)}
        >
          Menu
        </button>
      </div>
    </>
  );
}
