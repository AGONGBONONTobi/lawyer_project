import { useEffect, useRef } from "react";

/**
 * Cycle de vie du ciel Three.js : import dynamique après idle, aucune erreur en console,
 * repli sur l'image fixe (onState(false)) en cas d'échec ou de perte de contexte.
 */
export default function SkyCanvas({ cardRef, on, onState }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    let sky = null;
    let idle = 0;
    let timer = 0;

    const lancer = async () => {
      try {
        const THREE = await import("three");
        if (cancelled || !canvasRef.current || !cardRef.current) return;
        const { createSky } = await import("./sky.js");
        if (cancelled) return;
        sky = createSky(THREE, canvasRef.current, cardRef.current, {
          onFrame: () => !cancelled && onState(true),
          onLost: () => !cancelled && onState(false),
        });
      } catch {
        if (!cancelled) onState(false);
      }
    };

    if ("requestIdleCallback" in window) idle = window.requestIdleCallback(lancer, { timeout: 1500 });
    else timer = window.setTimeout(lancer, 1200);

    return () => {
      cancelled = true;
      if (idle) window.cancelIdleCallback(idle);
      if (timer) window.clearTimeout(timer);
      sky?.dispose();
      onState(false);
    };
  }, [cardRef, onState]);

  return <canvas ref={canvasRef} className={`cl-hero-canvas${on ? " is-on" : ""}`} aria-hidden="true" role="presentation" tabIndex={-1} />;
}
