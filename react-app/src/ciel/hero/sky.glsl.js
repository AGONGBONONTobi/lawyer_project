export const VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export const FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;
uniform vec2 uPointer;
uniform float uScroll;
uniform vec3 uTop;
uniform vec3 uMid;
uniform vec3 uLow;
uniform vec3 uCloud;
uniform vec3 uSun;
uniform float uCover;
uniform float uSoft;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p = p * 2.03 + vec2(17.1, 9.7);
    a *= 0.5;
  }
  return v;
}
float lum(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}

void main() {
  float aspect = uRes.x / uRes.y;
  vec2 uv = vUv;
  // parallaxes : curseur (±0,02) et défilement (0,06)
  vec2 q = uv + uPointer * 0.02 + vec2(0.0, uScroll * 0.06);
  vec2 p = vec2(q.x * aspect, q.y);

  // dégradé vertical : haut -> milieu -> horizon (ligne des toits)
  float g = clamp((1.0 - uv.y) / 0.74, 0.0, 1.0);
  vec3 sky = mix(uTop, uMid, smoothstep(0.0, 0.55, g));
  sky = mix(sky, uLow, smoothstep(0.45, 1.0, g));

  // halo diffus en haut à gauche
  float sunD = distance(vec2(uv.x * aspect, uv.y), vec2(0.12 * aspect, 0.98));
  sky = mix(sky, uSun, 0.25 * (1.0 - smoothstep(0.0, 0.35 * aspect, sunD)));

  float wind = uTime * 0.012;
  float cover = uCover + 0.02 * sin(uTime * 6.2831853 / 40.0);

  // couche 1 : cumulus bas
  vec2 p1 = p * vec2(1.7, 2.6) + vec2(wind * 1.7, 3.1);
  float n1 = fbm(p1);
  float d1 = smoothstep(cover - uSoft, cover + uSoft, n1);
  // ombrage doux : échantillon décalé vers la source (haut gauche)
  float n1l = fbm(p1 + vec2(-0.09, 0.09));
  float lit = clamp(0.5 + (n1l - n1) * 4.0, 0.0, 1.0);
  vec3 cloudCol = mix(mix(uCloud, uMid, 0.32), uCloud, lit);

  // couche 2 : cirrus étirés ×2,5 en x
  vec2 p2 = p * vec2(1.7 / 2.5, 5.5) + vec2(wind * 0.7, 11.3);
  float n2 = fbm(p2);
  float d2 = smoothstep(cover - 0.02, cover + 0.2, n2) * 0.55;

  // zone du texte : nuages atténués de 50 %
  vec2 e = (uv - vec2(0.5, 0.45)) / vec2(0.42, 0.28);
  float zone = 1.0 - smoothstep(0.55, 1.0, length(e));

  float dens = clamp(d1 + d2 * (1.0 - d1), 0.0, 1.0);
  dens *= (1.0 - 0.5 * zone);
  // les nuages s'effacent en approchant de l'horizon pour ne pas déborder sur les toits
  dens *= smoothstep(0.0, 0.18, uv.y - 0.22);

  vec3 col = mix(sky, cloudCol, dens * 0.92);

  // dans la zone du texte, la luminance ne dépasse pas celle de l'horizon (contraste du titre blanc)
  float ll = lum(uLow) * 0.82;
  float lc = lum(col);
  float cap = mix(1.0, min(1.0, ll / max(lc, 0.0001)), zone);
  col *= cap;

  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}
`;
