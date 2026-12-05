import { useEffect, useState } from "react";

function webgl2Disponible() {
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2");
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/**
 * Ciel animé si et seulement si : largeur >= 768, reduced-motion absent, saveData faux, WebGL2 présent.
 * Sinon image fixe, sans canvas ni chargement de three (DESIGN.md 6.3).
 */
export function useSkyEligibility() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const larg = window.matchMedia("(min-width: 768px)");
    const mouv = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const saveData = navigator.connection?.saveData === true;
    let gl2 = null;
    const maj = () => {
      if (gl2 === null && larg.matches && mouv.matches && !saveData) gl2 = webgl2Disponible();
      setOk(Boolean(larg.matches && mouv.matches && !saveData && gl2));
    };
    maj();
    larg.addEventListener("change", maj);
    mouv.addEventListener("change", maj);
    return () => {
      larg.removeEventListener("change", maj);
      mouv.removeEventListener("change", maj);
    };
  }, []);
  return ok;
}
