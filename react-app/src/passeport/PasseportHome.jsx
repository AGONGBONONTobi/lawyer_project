import { useCallback, useEffect, useRef, useState } from "react";
import Hero from "./hero/Hero";
import PaFolio from "./components/PaFolio";
import PaFooter from "./components/PaFooter";
import PaHeader from "./components/PaHeader";
import PaMenu from "./components/PaMenu";
import PaOqtfTab from "./components/PaOqtfTab";
import PageAccompagnement from "./pages/PageAccompagnement";
import PageCabinet from "./pages/PageCabinet";
import PageDossiers from "./pages/PageDossiers";
import PageFaq from "./pages/PageFaq";
import PageHonoraires from "./pages/PageHonoraires";
import PageOqtf from "./pages/PageOqtf";
import PageSejour from "./pages/PageSejour";
import PageVoies from "./pages/PageVoies";
import { goTo } from "./lib/nav";
import { useMedia, useReducedMotionPA } from "./lib/useReducedMotionPA";
import { usePageFlip } from "./lib/usePageFlip";
import { useThemeContext } from "./lib/useThemeContext";
import bodoniLatin from "../../node_modules/@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-opsz-normal.woff2?url";

/** Home « Passeport d'art » (DESIGN.md) : livret de 7 pages numérotées 00 à 06. */
export default function PasseportHome() {
  const rootRef = useRef(null);
  const envelopeRef = useRef(null);
  const leafRef = useRef(null);
  const heroRef = useRef(null);
  const pageRef = useRef(null);
  const stateRef = useRef({ progress: 0, flip: 0, hidden: false });
  const apiRef = useRef(null);
  const triggerRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduced = useReducedMotionPA();
  const flipEnabled = useMedia(
    "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)",
  );
  const { page, theme } = useThemeContext(rootRef);

  if (reduced) stateRef.current.progress = 1;

  // body.pa-home (overflow-x: clip, réserve pour l'onglet OQTF) + préchargement de Bodoni (LCP du H1).
  useEffect(() => {
    document.body.classList.add("pa-home");
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "font";
    link.type = "font/woff2";
    link.crossOrigin = "anonymous";
    link.href = bodoniLatin;
    document.head.appendChild(link);
    return () => {
      document.body.classList.remove("pa-home");
      link.remove();
    };
  }, []);

  // Arrivée avec une ancre (/#contact, /#dossiers…) : après mise en page et épinglage.
  useEffect(() => {
    if (!window.location.hash) return undefined;
    const t = window.setTimeout(() => goTo(window.location.hash), 700);
    return () => window.clearTimeout(t);
  }, []);

  const onProgress = useCallback((p) => {
    stateRef.current.flip = p;
    stateRef.current.hidden = p >= 0.98;
    apiRef.current?.render();
  }, []);

  usePageFlip({
    enabled: flipEnabled,
    envelopeRef,
    leafRef,
    heroRef,
    pageRef,
    onProgress,
  });

  const openMenu = (btn) => {
    triggerRef.current = btn;
    setMenuOpen(true);
  };
  const returnFocus = () => {
    const bars = rootRef.current?.querySelectorAll(".pa-menu-btn[aria-controls='pa-menu']") ?? [];
    const visible = [...bars].find((b) => b.offsetParent !== null && !b.closest("[inert]"));
    (visible || triggerRef.current)?.focus();
  };

  return (
    <div
      className={`pa-root${reduced ? "" : " pa-js-motion"}`}
      ref={rootRef}
    >
      <div className="pa-grain" aria-hidden="true" />
      <a className="pa-skip" href="#main">Passer au contenu principal</a>
      <PaHeader onOpenMenu={openMenu} menuOpen={menuOpen} theme={theme} />
      <PaFolio page={page} theme={theme} />

      <main id="main" tabIndex={-1}>
        <div className={`pa-cover-flip${flipEnabled ? " is-flip" : ""}`} ref={envelopeRef}>
          <div className="pa-leaf" ref={leafRef}>
            <Hero reduced={reduced} stateRef={stateRef} apiRef={apiRef} heroRef={heroRef} />
            {flipEnabled ? <div className="pa-verso" aria-hidden="true" /> : null}
          </div>
          <PageDossiers pageRef={pageRef} enveloped={flipEnabled} />
        </div>
        <PageVoies reduced={reduced} />
        <PageSejour reduced={reduced} />
        <PageOqtf reduced={reduced} />
        <PageHonoraires />
        <PageAccompagnement />
        <PageCabinet />
        <PageFaq />
      </main>

      <PaFooter />
      <PaOqtfTab />
      <PaMenu
        open={menuOpen}
        onOpenChange={setMenuOpen}
        container={rootRef.current}
        returnFocus={returnFocus}
      />
    </div>
  );
}
