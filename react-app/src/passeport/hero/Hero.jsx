import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import BookFrame from "../components/BookFrame";
import LinkText from "../components/LinkText";
import GuillocheCanvas from "./GuillocheCanvas";
import Frise from "./Frise";

const PORTRAIT_ALT = "Portrait de Maître Moradéké Badirou, avocate au Barreau de Paris";

/** Page 00 — Couverture. Titre en deux couches (derrière / devant le portrait). */
export default function Hero({ reduced, stateRef, apiRef, heroRef }) {
  const stackRef = useRef(null);
  const portraitRef = useRef(null);
  const tiltRef = useRef(null);
  const [prep, setPrep] = useState(() => !reduced);

  // Géométrie sans transformation 3D (offsets) : centre du portrait, colonne de texte.
  const getLayout = useCallback(() => {
    const hero = heroRef.current;
    const p = portraitRef.current;
    const s = stackRef.current;
    if (!hero || !p) return null;
    const W = hero.clientWidth;
    const H = hero.clientHeight;
    const desktop = W >= 1280;
    const px = p.offsetLeft;
    const py = p.offsetTop;
    const pw = p.offsetWidth;
    const ph = p.offsetHeight;
    const cx = px + pw / 2;
    const cy = py + ph / 2;
    const radius = desktop ? 0.6 * H : 0.6 * ph;
    const textRect = desktop && s ? [s.offsetLeft, s.offsetTop, s.offsetWidth, s.offsetHeight] : [0, 0, 0, 0];
    return { cx, cy, radius, textRect, portraitRect: [px, py, pw, ph] };
  }, [heroRef]);

  // Timeline d'entrée (8.5) : une seule gsap.timeline().
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;
    if (reduced) {
      stateRef.current.progress = 1;
      setPrep(false);
      return undefined;
    }
    let tl;
    let cancelled = false;
    let timer = 0;
    const q = (s) => hero.querySelectorAll(s);
    const run = () => {
      if (cancelled || tl) return;
      const prog = stateRef.current;
      const set = () => apiRef.current?.render();
      tl = gsap.timeline({
        onComplete: () => {
          setPrep(false);
          q(".pa-title-line").forEach((el) => {
            el.style.willChange = "auto";
          });
        },
      });
      tl.fromTo(q(".pa-grain-local"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.out" }, 0);
      tl.fromTo(prog, { progress: 0 }, { progress: 1, duration: 1.6, ease: "expo.out", onUpdate: set }, 0.1);
      tl.fromTo(
        q(".pa-portrait"),
        { clipPath: "inset(100% 0 0 0)" },
        { clipPath: "inset(0% 0 0 0)", duration: 0.9, ease: "power3.out", clearProps: "clipPath" },
        0.2,
      );
      tl.fromTo(q(".pa-title-line"), { yPercent: 100, y: 0 }, { yPercent: 0, y: 0, duration: 1, ease: "power4.out" }, 0.4);
      tl.fromTo(
        q(".pa-sub, .pa-fn"),
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", stagger: 0.1 },
        1.2,
      );
      tl.fromTo(
        q(".pa-cta"),
        { scaleX: 0, transformOrigin: "0% 50%" },
        { scaleX: 1, duration: 0.5, ease: "power3.out" },
        1.5,
      );
      tl.fromTo(q(".pa-cta-inner"), { opacity: 0 }, { opacity: 1, duration: 0.25 }, 1.75);
      tl.fromTo(q(".pa-hero-link"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 2.0);
    };
    // Après document.fonts.ready ou 800 ms au plus.
    timer = window.setTimeout(run, 800);
    document.fonts?.ready.then(() => {
      window.clearTimeout(timer);
      run();
    });
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      tl?.kill();
    };
  }, [reduced, heroRef, stateRef, apiRef]);

  // Inclinaison du portrait ±2,5° (pointeur précis, hors reduced-motion).
  useEffect(() => {
    if (reduced) return undefined;
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1280px)").matches) return undefined;
    const tilt = tiltRef.current;
    if (!tilt) return undefined;
    const to = gsap.quickTo(tilt, "rotateY", { duration: 0.5, ease: "power3.out" });
    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      to(Math.max(-1, Math.min(1, nx)) * 2.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced]);

  return (
    <section
      id="accueil"
      className="pa-hero"
      data-prep={prep ? "true" : "false"}
      data-pa-page="0"
      data-pa-theme="light"
      aria-labelledby="pa-h1"
      ref={heroRef}
    >
      <span className="pa-grain-local" aria-hidden="true" />
      <GuillocheCanvas stateRef={stateRef} apiRef={apiRef} getLayout={getLayout} />
      <Frise />

      <div className="pa-hero-stack" ref={stackRef}>
        <div className="pa-title-box">
          <div className="pa-title-copy pa-title-back" aria-hidden="true">
            <span className="pa-title-line">Devenez français</span>
          </div>
          <div className="pa-title-copy pa-title-front">
            <h1 id="pa-h1" className="pa-title-line">Devenez français</h1>
          </div>
        </div>
        <p className="pa-sub"><span className="pa-dash">–</span> ou vérifiez si vous l’êtes déjà.</p>
        <p className="pa-fn">Avocate au Barreau de Paris · Nationalité française et titres de séjour</p>
        <Link to="/diagnostic" className="pa-cta">
          <span className="pa-cta-inner">
            <span className="pa-cta-main">Faire le diagnostic gratuit →</span>
            <span className="pa-cta-sub">12 questions · 3 minutes</span>
          </span>
        </Link>
        <LinkText href="#sejour" className="pa-hero-link">
          Titre de séjour : renouvellement, carte 10 ans →
        </LinkText>
      </div>

      <div className="pa-portrait" ref={portraitRef}>
        <div className="pa-portrait-tilt" ref={tiltRef}>
          <BookFrame>
            <img
              src="/assets/img/moradeke-badirou-portrait.jpg"
              alt={PORTRAIT_ALT}
              width="591"
              height="828"
              fetchPriority="high"
              decoding="async"
            />
          </BookFrame>
        </div>
      </div>
    </section>
  );
}
