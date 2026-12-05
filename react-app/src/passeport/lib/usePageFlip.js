import { useEffect } from "react";
import { registerFlipEnd } from "./nav";

/**
 * Geste de page couverture -> page 01 (DESIGN.md 10.1).
 * GSAP et ScrollTrigger ne sont chargés que si le geste est actif (≥ 1024 px, sans reduced-motion).
 * Aucune ombre, aucun dégradé d'assombrissement.
 */
export function usePageFlip({ enabled, envelopeRef, leafRef, heroRef, pageRef, onProgress }) {
  useEffect(() => {
    if (!enabled) return undefined;
    let cancelled = false;
    let ctx = null;
    let st = null;
    let cleanupFocus = () => {};
    const hero = heroRef.current;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled || !envelopeRef.current || !leafRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const tween = gsap.to(leafRef.current, {
          rotateY: -172,
          ease: "none",
          scrollTrigger: {
            trigger: envelopeRef.current,
            start: "top top",
            end: "+=90%",
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            onUpdate: (self) => {
              const p = self.progress;
              onProgress?.(p);
              if (hero) {
                const done = p >= 0.98;
                hero.style.visibility = done ? "hidden" : "";
                hero.dataset.paHidden = done ? "true" : "false";
                if (done) hero.setAttribute("inert", "");
                else hero.removeAttribute("inert");
              }
            },
          },
        });
        st = tween.scrollTrigger;
      }, envelopeRef);
      registerFlipEnd(() => (st ? st.end : null));

      // Clavier : si la page 01 reçoit le focus avant la fin du geste, on va à la fin du pin.
      const page = pageRef.current;
      const onFocusIn = () => {
        if (st && st.progress < 1) window.scrollTo({ top: st.end, behavior: "instant" });
      };
      page?.addEventListener("focusin", onFocusIn);
      cleanupFocus = () => page?.removeEventListener("focusin", onFocusIn);

      const refresh = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(() => !cancelled && refresh());
      heroRef.current?.querySelector("img")?.addEventListener("load", refresh, { once: true });
    })();

    return () => {
      cancelled = true;
      cleanupFocus();
      registerFlipEnd(null);
      ctx?.revert();
      if (hero) {
        hero.style.visibility = "";
        hero.dataset.paHidden = "false";
        hero.removeAttribute("inert");
      }
      onProgress?.(0);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);
}
