import { useEffect, useRef, useState } from "react";

function planCanvas() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (window.innerWidth < 768) return false;
  if (navigator.connection?.saveData) return false;
  return true;
}

/**
 * Monte le canvas Three.js (import dynamique après le premier rendu) ou le SVG de repli.
 * `getLayout()` lit la géométrie du hero (centre du portrait, colonne de texte) sans transformation 3D.
 */
export default function GuillocheCanvas({ stateRef, apiRef, getLayout }) {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);
  const [mode, setMode] = useState(() => (planCanvas() ? "canvas" : "svg"));
  const [box, setBox] = useState(null);

  // Position du SVG de repli : même centre, même rayon que le canvas.
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    const place = () => {
      const l = getLayout();
      if (!l) return;
      const rad = l.radius;
      setBox({ left: l.cx - rad, top: l.cy - rad, size: rad * 2 });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(host);
    return () => ro.disconnect();
  }, [getLayout]);

  useEffect(() => {
    if (mode !== "canvas") return undefined;
    let cancelled = false;
    let engine = null;
    let idleId = 0;
    let timeoutId = 0;
    const load = async () => {
      try {
        const { createEngine } = await import("./guilloche/engine.js");
        if (cancelled) return;
        const created = await createEngine({
          canvas: canvasRef.current,
          host: hostRef.current,
          state: stateRef.current,
          getLayout: () => {
            const l = getLayout();
            return l;
          },
          coarse: window.matchMedia("(pointer: coarse)").matches,
          onFirstRender: () => {},
          onLost: () => setMode("svg"),
        });
        if (cancelled) {
          created?.dispose();
          return;
        }
        if (!created) {
          setMode("svg");
          return;
        }
        engine = created;
        apiRef.current = created;
      } catch {
        if (!cancelled) setMode("svg");
      }
    };
    if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(load, { timeout: 1200 });
    else timeoutId = window.setTimeout(load, 200);
    return () => {
      cancelled = true;
      if (idleId) window.cancelIdleCallback(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
      if (engine) {
        engine.dispose();
        if (apiRef.current === engine) apiRef.current = null;
      }
    };
  }, [mode, getLayout, stateRef, apiRef]);

  return (
    <div className="pa-guilloche" aria-hidden="true" ref={hostRef} data-mode={mode}>
      {mode === "canvas" && <canvas ref={canvasRef} className="pa-guilloche-canvas" />}
      {mode === "svg" && box && (
        <img
          className="pa-guilloche-svg"
          src="/assets/passeport/guilloche-hero.svg"
          alt=""
          width="1000"
          height="1000"
          decoding="async"
          style={{ left: box.left, top: box.top, width: box.size, height: box.size }}
        />
      )}
    </div>
  );
}
