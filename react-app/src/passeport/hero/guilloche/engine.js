// Moteur Three.js « encre de sécurité » (DESIGN.md 9). Chargé par import("three") dynamique.
// Une rosace, une LineSegments, un ShaderMaterial, rendu à la demande.
import { COPIES, SAMPLES, K, R, r, DELTA, EXTENT, D_MIN, D_MAX } from "./curve.js";

const VERT = /* glsl */ `
uniform vec2 uResolution;
uniform vec2 uCenter;
uniform vec2 uCursor;
uniform float uRadius;
uniform float uProgress;
uniform float uScale;
uniform float uShift;
uniform float uAmp;
uniform float uLens;
uniform float uIris;
uniform float uTilt;
uniform float uAlpha;
uniform float uAlphaMax;
uniform vec4 uTextRect;
uniform vec3 uColorA;
uniform vec3 uColorB;
varying vec4 vColor;

const float TAU = 6.283185307179586;

vec2 curve(float t, float d, float i) {
  float x = ${(R - r).toFixed(3)} * cos(t) + d * cos(${K.toFixed(1)} * t);
  float y = ${(R - r).toFixed(3)} * sin(t) - d * sin(${K.toFixed(1)} * t);
  float a = i * ${DELTA.toFixed(9)};
  float ca = cos(a);
  float sa = sin(a);
  return vec2(x * ca - y * sa, x * sa + y * ca) / ${EXTENT.toFixed(3)};
}

void main() {
  float aT = position.x;
  float aI = position.y;
  float k = aI / ${(COPIES - 1).toFixed(1)};
  float t = aT * TAU;
  float di = ${D_MIN.toFixed(2)} + ${(D_MAX - D_MIN).toFixed(2)} * k;
  vec2 center = mix(uCenter, uResolution * 0.5, uShift);
  float rad = uRadius * uScale;
  vec2 px0 = center + rad * curve(t, di, aI);
  float dist = length(px0 - uCursor);
  float sigma = 0.18 * min(uResolution.x, uResolution.y);
  float d2 = di + 0.06 * uAmp * uLens * exp(-(dist * dist) / (sigma * sigma));
  vec2 px = center + rad * curve(t, d2, aI);

  float falloff = exp(-(dist * dist) / (4.0 * sigma * sigma));
  float h = abs(2.0 * fract(0.55 * k + 0.8 * uTilt + 0.3 * (dist / sigma)) - 1.0);
  vec3 iris = mix(uColorA, uColorB, h);
  iris = mix(iris, vec3(1.0), 0.04 * smoothstep(0.45, 0.50, h) * (1.0 - smoothstep(0.50, 0.55, h)));
  float w = uIris * falloff;
  vec3 col = mix(uColorA, iris, w);
  float alpha = mix(uAlpha, uAlphaMax, w);
  bool inText = px.x > uTextRect.x && px.x < uTextRect.x + uTextRect.z && px.y > uTextRect.y && px.y < uTextRect.y + uTextRect.w;
  if (inText) alpha = min(alpha, 0.30);
  if (aT * 0.7 + k * 0.3 > uProgress) alpha = 0.0;
  vColor = vec4(col, alpha);
  gl_Position = projectionMatrix * viewMatrix * vec4(px, 0.0, 1.0);
}
`;

const FRAG = /* glsl */ `
varying vec4 vColor;
void main() {
  if (vColor.a <= 0.001) discard;
  gl_FragColor = vColor;
}
`;

const easeInOut = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);

/**
 * @param {{canvas: HTMLCanvasElement, host: HTMLElement, state: {progress:number, flip:number, hidden:boolean},
 *   getLayout: () => {cx:number, cy:number, radius:number, textRect:number[], portraitRect:number[]},
 *   coarse: boolean, onFirstRender: () => void, onLost: () => void}} opts
 */
export async function createEngine({ canvas, host, state, getLayout, coarse, onFirstRender, onLost }) {
  const THREE = await import("three");
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  } catch {
    return null;
  }
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(0, 1, 0, 1, -1, 1);

  // position.x = aT (0..1), position.y = aI (0..95) : lu par le vertex shader.
  const count = COPIES * SAMPLES;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < COPIES; i++) {
    for (let j = 0; j < SAMPLES; j++) {
      const n = (i * SAMPLES + j) * 3;
      pos[n] = j / (SAMPLES - 1);
      pos[n + 1] = i;
    }
  }
  const idx = new Uint32Array(COPIES * (SAMPLES - 1) * 2);
  let k = 0;
  for (let i = 0; i < COPIES; i++) {
    for (let j = 0; j < SAMPLES - 1; j++) {
      const a = i * SAMPLES + j;
      idx[k++] = a;
      idx[k++] = a + 1;
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geometry.setIndex(new THREE.BufferAttribute(idx, 1));

  const hex = (h) => new THREE.Vector3(((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255);
  const uniforms = {
    uResolution: { value: new THREE.Vector2(1, 1) },
    uCenter: { value: new THREE.Vector2(0, 0) },
    uCursor: { value: new THREE.Vector2(-9999, -9999) },
    uRadius: { value: 500 },
    uProgress: { value: 0 },
    uScale: { value: 1 },
    uShift: { value: 0 },
    uAmp: { value: 1 },
    uLens: { value: 0 },
    uIris: { value: 0 },
    uTilt: { value: 0 },
    uAlpha: { value: 0.25 },
    uAlphaMax: { value: 0.45 },
    uTextRect: { value: new THREE.Vector4(0, 0, 0, 0) },
    uColorA: { value: hex(0x1e7f74) },
    uColorB: { value: hex(0xb9893b) },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: VERT,
    fragmentShader: FRAG,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: THREE.NormalBlending,
  });
  const lines = new THREE.LineSegments(geometry, material);
  lines.frustumCulled = false;
  scene.add(lines);

  let W = 1;
  let H = 1;
  let inView = true;
  let raf = 0;
  let disposed = false;
  let first = true;
  let lastMove = -1e9;
  let target = { x: -9999, y: -9999 };
  let sweep = null;

  const applyLayout = () => {
    const l = getLayout();
    uniforms.uCenter.value.set(l.cx, l.cy);
    uniforms.uRadius.value = l.radius;
    uniforms.uTextRect.value.set(...l.textRect);
    if (uniforms.uCursor.value.x < -9000) uniforms.uCursor.value.set(l.cx, l.cy);
  };
  const resize = () => {
    W = Math.max(1, host.clientWidth);
    H = Math.max(1, host.clientHeight);
    renderer.setSize(W, H, false);
    camera.left = 0;
    camera.right = W;
    camera.top = 0;
    camera.bottom = H;
    camera.updateProjectionMatrix();
    uniforms.uResolution.value.set(W, H);
    applyLayout();
    request();
  };

  const draw = (now) => {
    raf = 0;
    if (disposed) return;
    const u = uniforms;
    let animating = false;
    const moving = now - lastMove < 650;

    // Balayage tactile unique (2,4 s)
    if (sweep) {
      const p = Math.min(1, (now - sweep.t0) / 2400);
      const e = easeInOut(p);
      const [px, py, pw, ph] = getLayout().portraitRect;
      target = { x: px + pw * e, y: py + ph * 0.5 };
      u.uTilt.value = -1 + 2 * e;
      const pulse = Math.sin(Math.PI * p);
      u.uLens.value = pulse;
      u.uIris.value = pulse;
      u.uCursor.value.set(target.x, target.y);
      animating = p < 1;
      if (p >= 1) sweep = null;
    } else {
      const lensT = moving ? 1 : 0;
      const dl = lensT - u.uLens.value;
      u.uLens.value += dl * (moving ? 0.15 : 0.06);
      u.uIris.value += (lensT - u.uIris.value) * (moving ? 0.15 : 0.06);
      const cx = u.uCursor.value.x + (target.x - u.uCursor.value.x) * 0.08;
      const cy = u.uCursor.value.y + (target.y - u.uCursor.value.y) * 0.08;
      if (Math.abs(cx - u.uCursor.value.x) > 0.01 || Math.abs(cy - u.uCursor.value.y) > 0.01) animating = true;
      u.uCursor.value.set(cx, cy);
      if (Math.abs(dl) > 0.001) animating = true;
      if (Math.abs(lensT - u.uIris.value) > 0.001) animating = true;
      if (moving) animating = true;
      const l = getLayout();
      u.uTilt.value = Math.max(-1, Math.min(1, (u.uCursor.value.x - l.cx) / (W * 0.5)));
    }

    u.uProgress.value = state.progress;
    u.uScale.value = 1 + 1.2 * state.flip;
    u.uShift.value = state.flip;
    u.uAmp.value = 1 - 0.6 * state.flip;
    if (u.uLens.value < 0.001) u.uLens.value = 0;
    if (u.uIris.value < 0.001) u.uIris.value = 0;

    if (inView && !document.hidden && !state.hidden) {
      renderer.render(scene, camera);
      if (first) {
        first = false;
        onFirstRender?.();
      }
    }
    if (animating) request();
  };
  function request() {
    if (raf || disposed) return;
    raf = requestAnimationFrame(draw);
  }

  const onMove = (e) => {
    if (e.pointerType === "touch") return;
    const rect = canvas.getBoundingClientRect();
    target = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    lastMove = performance.now();
    request();
  };
  const onVis = () => {
    if (!document.hidden) request();
  };
  const onLostCtx = (e) => {
    e.preventDefault();
    onLost?.();
  };

  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("visibilitychange", onVis);
  canvas.addEventListener("webglcontextlost", onLostCtx);
  const io = new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      if (inView) request();
    },
    { threshold: 0 },
  );
  io.observe(host);
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  if (coarse) {
    sweep = { t0: performance.now() };
    request();
  }
  request();

  return {
    render: request,
    relayout: resize,
    dispose() {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("webglcontextlost", onLostCtx);
      io.disconnect();
      ro.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
