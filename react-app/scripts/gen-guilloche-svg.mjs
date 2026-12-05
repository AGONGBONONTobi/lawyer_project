// Génère les SVG de guillochis du dossier public/assets/passeport à partir de curve.js.
// Usage : node scripts/gen-guilloche-svg.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { COPIES, point } from "../src/passeport/hero/guilloche/curve.js";

const out = new URL("../public/assets/passeport/", import.meta.url);
mkdirSync(out, { recursive: true });
const f = (n) => n.toFixed(1);

function rosette(cx, cy, radius, samples) {
  let d = "";
  for (let i = 0; i < COPIES; i++) {
    for (let j = 0; j <= samples; j++) {
      const [x, y] = point(i, (2 * Math.PI * j) / samples);
      d += `${j === 0 ? "M" : "L"}${f(cx + x * radius)} ${f(cy + y * radius)}`;
    }
  }
  return d;
}

// 1. Rosace du hero : monochrome vert, alpha 0,25.
writeFileSync(
  new URL("guilloche-hero.svg", out),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000" fill="none"><path d="${rosette(500, 500, 500, 160)}" stroke="#1E7F74" stroke-opacity="0.25" stroke-width="0.6"/></svg>\n`,
);

// 2. Bande répétable 1440 x 40 : lignes sinusoïdales entrelacées, dégradé 3 stops.
function band(w, h, lines) {
  let d = "";
  for (let l = 0; l < lines; l++) {
    const ph = (l / lines) * Math.PI * 2;
    for (let x = 0; x <= w; x += 8) {
      const y = h / 2 + (h / 2 - 3) * Math.sin((x / w) * Math.PI * 24 + ph) * Math.cos((x / w) * Math.PI * 4 + ph * 0.5);
      d += `${x === 0 ? "M" : "L"}${f(x)} ${f(y)}`;
    }
  }
  return d;
}
const grad = `<defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#1E7F74"/><stop offset="0.5" stop-color="#B9893B"/><stop offset="1" stop-color="#1E7F74"/></linearGradient></defs>`;
writeFileSync(
  new URL("bande-guilloche.svg", out),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 40" width="1440" height="40" preserveAspectRatio="none" fill="none">${grad}<path d="${band(1440, 40, 14)}" stroke="url(#g)" stroke-opacity="0.7" stroke-width="0.7"/></svg>\n`,
);

// 3. Verso de couverture plein cadre 1440 x 900.
writeFileSync(
  new URL("verso-couverture.svg", out),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" width="1440" height="900" preserveAspectRatio="xMidYMid slice" fill="none">${grad}<rect width="1440" height="900" fill="#F4EFE6"/><path d="${rosette(720, 450, 520, 120)}" stroke="url(#g)" stroke-opacity="0.55" stroke-width="0.6"/></svg>\n`,
);

// 4. Tampon du cabinet (texte sur chemin, sans date).
writeFileSync(
  new URL("tampon-cabinet.svg", out),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200"><defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#1E7F74"/><stop offset="1" stop-color="#B9893B"/></linearGradient><path id="c" d="M100 100 m-72 0 a72 72 0 1 1 144 0 a72 72 0 1 1 -144 0"/></defs><circle cx="100" cy="100" r="96" fill="#F4EFE6"/><circle cx="100" cy="100" r="96" fill="none" stroke="#16213A" stroke-width="1"/><circle cx="100" cy="100" r="88" fill="none" stroke="url(#g)" stroke-width="2"/><text font-family="Atkinson Hyperlegible Next Variable, sans-serif" font-weight="700" font-size="13" letter-spacing="2.34" fill="#16213A"><textPath href="#c" startOffset="0">CABINET BADIROU · PARIS 17e ·</textPath></text></svg>\n`,
);
console.log("SVG générés dans public/assets/passeport");
