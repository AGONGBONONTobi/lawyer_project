// Paramètres de l'épitrochoïde « encre de sécurité » (DESIGN.md 9.3).
// Source unique : lue par engine.js (Three.js) et par scripts/gen-guilloche-svg.mjs.
export const R = 1;
export const r = 0.125;
export const K = (R - r) / r; // 7 : la courbe se referme sur [0, 2π]
export const COPIES = 96;
export const SAMPLES = 1200;
export const DELTA = (2 * Math.PI) / K / COPIES;
export const D_MIN = 0.1;
export const D_MAX = 0.14;
export const EXTENT = R - r + D_MAX; // 1,015

export function dFor(i) {
  return D_MIN + (D_MAX - D_MIN) * (i / (COPIES - 1));
}

/** Point de la copie i au paramètre t, dans le repère normalisé (rayon ≈ 1). */
export function point(i, t, extra = 0) {
  const d = dFor(i) + extra;
  const x = (R - r) * Math.cos(t) + d * Math.cos(K * t);
  const y = (R - r) * Math.sin(t) - d * Math.sin(K * t);
  const a = i * DELTA;
  const ca = Math.cos(a);
  const sa = Math.sin(a);
  return [(x * ca - y * sa) / EXTENT, (x * sa + y * ca) / EXTENT];
}
