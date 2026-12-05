import { FRAG, VERT } from "./sky.glsl.js";

function rgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

/**
 * Crée la scène du ciel (un seul plan plein cadre, un seul passage).
 * Reçoit le module three déjà importé dynamiquement. Retourne { start, stop, dispose }.
 */
export function createSky(THREE, canvas, card, { onFrame, onLost }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "low-power" });
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(dpr);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const geometry = new THREE.PlaneGeometry(2, 2);
  const material = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    depthTest: false,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uTop: { value: new THREE.Vector3(...rgb("#3E6DA8")) },
      uMid: { value: new THREE.Vector3(...rgb("#5F8CC4")) },
      uLow: { value: new THREE.Vector3(...rgb("#A9C6E6")) },
      uCloud: { value: new THREE.Vector3(...rgb("#F4F8FD")) },
      uSun: { value: new THREE.Vector3(...rgb("#F6E9D8")) },
      uCover: { value: 0.46 },
      uSoft: { value: 0.18 },
    },
  });
  scene.add(new THREE.Mesh(geometry, material));

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let raf = 0;
  let running = false;
  let last = 0;
  let acc = 0;
  let time = 0;
  let disposed = false;
  let first = true;
  const STEP = 1000 / 30;

  function resize() {
    const r = card.getBoundingClientRect();
    if (!r.width || !r.height) return;
    let scale = 1;
    if (r.width * r.height * dpr * dpr > 2.5e6) scale = 0.7;
    renderer.setSize(Math.round(r.width * scale), Math.round(r.height * scale), false);
    material.uniforms.uRes.value.set(r.width, r.height);
    render();
  }

  function render() {
    if (disposed) return;
    renderer.render(scene, camera);
  }

  function tick(now) {
    if (!running) return;
    raf = requestAnimationFrame(tick);
    const dt = now - last;
    last = now;
    acc += dt;
    if (acc < STEP) return;
    const step = Math.min(acc, 100);
    acc = 0;
    time += step / 1000;
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;
    const r = card.getBoundingClientRect();
    const u = material.uniforms;
    u.uTime.value = time;
    u.uPointer.value.set(pointer.x, pointer.y);
    u.uScroll.value = Math.min(1, Math.max(0, -r.top / Math.max(r.height, 1)));
    render();
    if (first) {
      first = false;
      onFrame?.();
    }
  }

  function start() {
    if (running || disposed) return;
    running = true;
    last = performance.now();
    acc = 0;
    raf = requestAnimationFrame(tick);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  let visible = true;
  const sync = () => (visible && !document.hidden ? start() : stop());
  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      sync();
    },
    { threshold: 0.05 },
  );
  io.observe(card);
  const ro = new ResizeObserver(resize);
  ro.observe(card);
  const onVis = () => sync();
  document.addEventListener("visibilitychange", onVis);
  const onMove = (e) => {
    const r = card.getBoundingClientRect();
    pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    pointer.ty = -((e.clientY - r.top) / r.height - 0.5) * 2;
  };
  card.addEventListener("pointermove", onMove, { passive: true });
  const lost = (e) => {
    e.preventDefault();
    stop();
    onLost?.();
  };
  canvas.addEventListener("webglcontextlost", lost);

  resize();
  render();
  onFrame?.();
  first = false;
  sync();

  return {
    dispose() {
      disposed = true;
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      card.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("webglcontextlost", lost);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
