import { useEffect, useState } from "react";

/**
 * Page courante et thème (clair/sombre) : section dont le rectangle contient la ligne médiane
 * du viewport (équivalent de rootMargin « -50% 0px -50% 0px »). Première correspondance dans
 * l'ordre du DOM, les pages masquées (couverture déjà tournée) sont ignorées.
 */
export function useThemeContext(rootRef) {
  const [state, setState] = useState({ page: 0, theme: "light" });
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    let frame = 0;
    const compute = () => {
      frame = 0;
      const mid = window.innerHeight / 2;
      const nodes = root.querySelectorAll("[data-pa-page]");
      for (const el of nodes) {
        if (el.dataset.paHidden === "true") continue;
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) {
          const page = Number(el.dataset.paPage);
          const theme = el.dataset.paTheme === "dark" ? "dark" : "light";
          setState((s) => (s.page === page && s.theme === theme ? s : { page, theme }));
          return;
        }
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [rootRef]);
  return state;
}
