import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// Shader GLSL organique ultra-sobre : pierre de taille parisienne + caustiques solaires lentes
const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  uniform vec2 uResolution;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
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
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 1.9 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    // Onde lumineuse très lente inspirée du soleil sur la pierre calcaire parisienne
    float t = uTime * 0.08;
    vec2 flow = vec2(p.x * 1.1 + t + uMouse.x * 0.12, p.y * 1.1 - t * 0.6 + uScroll * 0.35 + uMouse.y * 0.08);
    float n1 = fbm(flow * 1.4);
    float n2 = fbm(flow * 2.1 + vec2(n1 * 1.2, -t * 0.4));

    // Palette architecturale sobre : Albâtre #FAF8F4 -> Pierre Chaude #F1ECE3 -> Voile Bronze #E5D7C3
    vec3 alabaster = vec3(0.980, 0.972, 0.956);
    vec3 limestone = vec3(0.945, 0.925, 0.890);
    vec3 champagne = vec3(0.895, 0.835, 0.745);

    vec3 col = mix(alabaster, limestone, smoothstep(0.22, 0.78, n1));

    // Rayon solaire oblique qui suit doucement le curseur
    vec2 sunPos = vec2(0.32 + uMouse.x * 0.14, 0.24 - uMouse.y * 0.10 - uScroll * 0.18);
    float sunDist = length(p - sunPos);
    float sunGlow = exp(-sunDist * 2.1) * (0.38 + 0.25 * n2);
    col = mix(col, champagne, clamp(sunGlow * 0.42, 0.0, 0.32));

    // Caustique fine et imperceptible
    float caustic = pow(clamp(n2, 0.0, 1.0), 3.0) * 0.055;
    col += vec3(1.0, 0.97, 0.91) * caustic;

    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * ArchitecturalCanvas — Scène Three.js plein écran continue (60 fps, lazy-loaded).
 * Combine un shader GLSL de pierre calcaire parisienne & lumière solaire
 * avec 3 plans sculpturaux minimalistes (verre optique & fil de bronze champagne)
 * qui évoluent avec le scroll et le curseur.
 */
export default function ArchitecturalCanvas() {
  const hostRef = useRef(null);
  const reduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    if (reduceMotion) return undefined;
    const host = hostRef.current;
    if (!host) return undefined;

    let cancelled = false;
    let rafId = 0;
    let isVisible = true;
    let cleanup = () => {};

    async function mountThree() {
      let THREE;
      try {
        THREE = await import("three");
      } catch {
        return;
      }
      if (cancelled || !host) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
      } catch {
        return;
      }

      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(w, h, false);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      renderer.domElement.className = "arch-webgl-canvas";
      renderer.domElement.setAttribute("aria-hidden", "true");
      host.innerHTML = "";
      host.appendChild(renderer.domElement);

      // 1. Scène de fond GLSL (pierre solaire vivante)
      const bgScene = new THREE.Scene();
      const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const uniforms = {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uScroll: { value: 0 },
        uResolution: { value: new THREE.Vector2(w, h) },
      };
      const bgGeo = new THREE.PlaneGeometry(2, 2);
      const bgMat = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms,
        depthWrite: false,
      });
      bgScene.add(new THREE.Mesh(bgGeo, bgMat));

      // 2. Scène 3D architecturale (arches & anneau sculptural en bronze brossé + cristal fin)
      const fgScene = new THREE.Scene();
      const fgCamera = new THREE.PerspectiveCamera(34, w / h, 0.1, 50);
      fgCamera.position.set(0, 0, 9.2);

      const pmrem = new THREE.PMREMGenerator(renderer);
      const envScene = new THREE.Scene();
      envScene.background = new THREE.Color(0xfaf8f4);
      const envPlaneGeo = new THREE.PlaneGeometry(12, 12);
      const addLightPanel = (hex, mult, pos, rot) => {
        const m = new THREE.Mesh(
          envPlaneGeo,
          new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(mult) })
        );
        m.position.set(...pos);
        m.rotation.set(...rot);
        envScene.add(m);
      };
      addLightPanel(0xffffff, 2.4, [0, 8, 2], [Math.PI / 2, 0, 0]);
      addLightPanel(0xf6ead6, 2.0, [8, 2, 4], [0, -Math.PI / 2, 0]);
      addLightPanel(0xc9a86a, 1.5, [-7, -2, 3], [0, Math.PI / 2, 0]);
      const envRT = pmrem.fromScene(envScene, 0.04);
      fgScene.environment = envRT.texture;
      pmrem.dispose();
      envPlaneGeo.dispose();

      fgScene.add(new THREE.AmbientLight(0xfffaf2, 1.1));
      const sun = new THREE.DirectionalLight(0xfff6e5, 2.1);
      sun.position.set(5, 7, 6);
      fgScene.add(sun);

      const rig = new THREE.Group();
      fgScene.add(rig);

      // Sculpture 1 : Grand anneau architectural ultra-fin en bronze champagne brossé
      const ringGeo = new THREE.TorusGeometry(2.35, 0.022, 32, 160);
      const bronzeMat = new THREE.MeshStandardMaterial({
        color: 0xb99a63,
        metalness: 0.9,
        roughness: 0.24,
        transparent: true,
        opacity: 0.72,
      });
      const mainRing = new THREE.Mesh(ringGeo, bronzeMat);
      mainRing.position.set(2.55, 0.25, -0.8);
      mainRing.rotation.set(0.45, -0.55, 0.22);
      rig.add(mainRing);

      // Sculpture 2 : Second cercle orbital finement décalé
      const innerRingGeo = new THREE.TorusGeometry(1.75, 0.011, 24, 140);
      const innerRingMat = new THREE.MeshStandardMaterial({
        color: 0xd9c5b2,
        metalness: 0.8,
        roughness: 0.3,
        transparent: true,
        opacity: 0.55,
      });
      const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
      innerRing.position.set(2.55, 0.25, -0.5);
      innerRing.rotation.set(-0.35, 0.42, 0.6);
      rig.add(innerRing);

      // Sculpture 3 : Lame verticale en verre optique givré (signature architecturale)
      const bladeGeo = new THREE.BoxGeometry(0.06, 4.4, 1.15);
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        roughness: 0.08,
        metalness: 0.02,
        transmission: 0.92,
        ior: 1.5,
        thickness: 1.4,
        transparent: true,
        opacity: 0.45,
        envMapIntensity: 1.4,
      });
      const blade = new THREE.Mesh(bladeGeo, glassMat);
      blade.position.set(2.55, 0.2, -0.6);
      blade.rotation.set(0.06, -0.4, 0.04);
      rig.add(blade);

      // Interactions fluides (pointeur + scroll)
      const targetMouse = { x: 0, y: 0 };
      const smoothMouse = { x: 0, y: 0 };
      let targetScroll = 0;
      let smoothScroll = 0;

      const onPointerMove = (e) => {
        targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        targetMouse.y = (e.clientY / window.innerHeight) * 2 - 1;
      };

      const onScroll = () => {
        const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      };

      const onResize = () => {
        const nw = window.innerWidth;
        const nh = window.innerHeight;
        renderer.setSize(nw, nh, false);
        fgCamera.aspect = nw / nh;
        fgCamera.updateProjectionMatrix();
        uniforms.uResolution.value.set(nw, nh);
      };

      const onVisibility = () => {
        isVisible = document.visibilityState === "visible";
      };

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });
      document.addEventListener("visibilitychange", onVisibility);

      renderer.autoClear = false;
      const t0 = performance.now();

      const animate = (now) => {
        rafId = window.requestAnimationFrame(animate);
        if (!isVisible) return;

        const elapsed = (now - t0) * 0.001;
        smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.045;
        smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.045;
        smoothScroll += (targetScroll - smoothScroll) * 0.06;

        uniforms.uTime.value = elapsed;
        uniforms.uMouse.value.set(smoothMouse.x, smoothMouse.y);
        uniforms.uScroll.value = smoothScroll;

        // Chorégraphie architecturale au fil du scroll
        const driftX = 2.55 - Math.sin(smoothScroll * Math.PI * 1.5) * 4.4;
        const driftY = 0.25 - smoothScroll * 0.6 + Math.sin(elapsed * 0.45) * 0.12;

        rig.position.x = driftX + smoothMouse.x * 0.28;
        rig.position.y = driftY - smoothMouse.y * 0.18;

        mainRing.rotation.x = 0.45 + smoothScroll * 2.1 + smoothMouse.y * 0.22;
        mainRing.rotation.y = -0.55 + elapsed * 0.12 + smoothMouse.x * 0.32;

        innerRing.rotation.x = -0.35 - smoothScroll * 1.8 - smoothMouse.y * 0.18;
        innerRing.rotation.y = 0.42 - elapsed * 0.09 + smoothMouse.x * 0.24;

        blade.rotation.y = -0.4 + smoothScroll * 3.14 + smoothMouse.x * 0.35;
        blade.rotation.z = 0.04 + Math.sin(elapsed * 0.5) * 0.04;

        renderer.clear();
        renderer.render(bgScene, bgCamera);
        renderer.clearDepth();
        renderer.render(fgScene, fgCamera);
      };

      rafId = window.requestAnimationFrame(animate);

      cleanup = () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        document.removeEventListener("visibilitychange", onVisibility);
        bgGeo.dispose();
        bgMat.dispose();
        ringGeo.dispose();
        bronzeMat.dispose();
        innerRingGeo.dispose();
        innerRingMat.dispose();
        bladeGeo.dispose();
        glassMat.dispose();
        envRT.dispose();
        renderer.dispose();
      };
    }

    mountThree();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [reduceMotion]);

  return <div ref={hostRef} className="arch-webgl-host" aria-hidden="true" />;
}
