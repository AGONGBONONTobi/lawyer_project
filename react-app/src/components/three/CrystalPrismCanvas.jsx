import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Construit un profil triangulaire équilatéral aux faces finement cannelées
 * (esprit cristal optique taillé — Direction A « Le Prisme de Verre & Lumière »).
 */
function buildFlutedPrismShape(THREE, radius = 0.88, flutesPerSide = 12) {
  const shape = new THREE.Shape();
  const vertices = [];
  for (let i = 0; i < 3; i += 1) {
    const angle = (i * Math.PI * 2) / 3 - Math.PI / 2;
    vertices.push(new THREE.Vector2(Math.cos(angle) * radius, Math.sin(angle) * radius));
  }

  const points = [];
  const samplesPerSide = flutesPerSide * 4;
  for (let side = 0; side < 3; side += 1) {
    const a = vertices[side];
    const b = vertices[(side + 1) % 3];
    const edge = new THREE.Vector2().subVectors(b, a);
    const normal = new THREE.Vector2(edge.y, -edge.x).normalize();

    for (let s = 0; s < samplesPerSide; s += 1) {
      const t = s / samplesPerSide;
      const base = new THREE.Vector2().lerpVectors(a, b, t);
      // Atténuation douce près des arêtes pour garder des coins nets et élégants
      const edgeFade = Math.sin(t * Math.PI);
      const flute = Math.sin(t * flutesPerSide * Math.PI * 2) * 0.024 * edgeFade;
      base.addScaledVector(normal, flute);
      points.push(base);
    }
  }

  shape.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i += 1) {
    shape.lineTo(points[i].x, points[i].y);
  }
  shape.closePath();
  return shape;
}

/**
 * Génère une texture de caustiques solaires lumineuses (100 % daylight, zéro bloc sombre).
 */
function createCausticTexture(THREE) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const cx = size / 2;
  const cy = size / 2;

  ctx.clearRect(0, 0, size, size);

  // Halo principal chaud champagne
  const grad = ctx.createRadialGradient(cx, cy, 12, cx, cy, size * 0.46);
  grad.addColorStop(0, "rgba(214, 184, 124, 0.34)");
  grad.addColorStop(0.45, "rgba(217, 197, 178, 0.16)");
  grad.addColorStop(1, "rgba(253, 250, 245, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Rayons de réfraction lumineux
  ctx.save();
  ctx.translate(cx, cy);
  const rays = 14;
  for (let i = 0; i < rays; i += 1) {
    ctx.rotate((Math.PI * 2) / rays + (i % 2 ? 0.06 : -0.04));
    const rayGrad = ctx.createLinearGradient(0, 0, size * 0.46, 0);
    rayGrad.addColorStop(0, "rgba(255, 252, 244, 0.42)");
    rayGrad.addColorStop(0.55, "rgba(199, 168, 108, 0.14)");
    rayGrad.addColorStop(1, "rgba(253, 250, 245, 0)");
    ctx.fillStyle = rayGrad;
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.lineTo(size * 0.46, -18);
    ctx.lineTo(size * 0.46, 18);
    ctx.lineTo(0, 4);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Fallback SVG haute précision pour prefers-reduced-motion ou environnements sans WebGL.
 */
function CrystalPrismFallback() {
  return (
    <div className="v3-prism-fallback" aria-hidden="true">
      <svg viewBox="0 0 420 460" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="v3Glass" x1="150" y1="30" x2="270" y2="410" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="45%" stopColor="#F5F2EC" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#D9C5B2" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id="v3GoldRing" x1="80" y1="150" x2="340" y2="330" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E4CFA0" />
            <stop offset="50%" stopColor="#B8975A" />
            <stop offset="100%" stopColor="#8A6E2A" />
          </linearGradient>
          <radialGradient id="v3Caustic" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D4B475" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FDFAF5" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="215" cy="395" rx="150" ry="38" fill="url(#v3Caustic)" />
        <polygon
          points="155,44 268,44 252,374 170,398"
          fill="url(#v3Glass)"
          stroke="rgba(184,151,90,0.42)"
          strokeWidth="1.2"
        />
        {[174, 188, 202, 216, 230, 244].map((x) => (
          <line
            key={x}
            x1={x}
            y1="48"
            x2={x - 3}
            y2="386"
            stroke="rgba(255,255,255,0.62)"
            strokeWidth="1.2"
          />
        ))}
        <ellipse
          cx="214"
          cy="242"
          rx="126"
          ry="82"
          transform="rotate(-24 214 242)"
          stroke="url(#v3GoldRing)"
          strokeWidth="14"
        />
      </svg>
    </div>
  );
}

/**
 * CrystalPrismCanvas — Sculpture Three.js 100 % lumière du jour :
 * Prisme en cristal optique cannelé (MeshPhysicalMaterial transmission) +
 * anneau sculptural en or champagne brossé + caustiques solaires.
 * Chargement asynchrone, auto-pause hors écran, DPR plafonné à 1.5.
 */
export default function CrystalPrismCanvas({ className = "" }) {
  const containerRef = useRef(null);
  const reduceMotion = Boolean(useReducedMotion());
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      setFallback(true);
      return undefined;
    }

    const container = containerRef.current;
    if (!container) return undefined;

    let cancelled = false;
    let rafId = 0;
    let isVisible = true;
    let cleanup = () => {};

    async function initScene() {
      let THREE;
      try {
        THREE = await import("three");
      } catch {
        if (!cancelled) setFallback(true);
        return;
      }
      if (cancelled || !container) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
      } catch {
        if (!cancelled) setFallback(true);
        return;
      }

      const width = container.clientWidth || 520;
      const height = container.clientHeight || 520;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.18;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.className = "v3-prism-webgl";
      renderer.domElement.setAttribute("aria-hidden", "true");
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
      camera.position.set(0, 0.12, 7.6);

      // Environnement studio 100 % lumière du jour (PMREM procédural sans HDRI externe)
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const envScene = new THREE.Scene();
      envScene.background = new THREE.Color(0xfdfaf5);

      const panelGeo = new THREE.PlaneGeometry(14, 14);
      const makePanel = (color, intensity, pos, rot) => {
        const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity) });
        const mesh = new THREE.Mesh(panelGeo, mat);
        mesh.position.set(...pos);
        mesh.rotation.set(...rot);
        envScene.add(mesh);
      };

      // Fenêtres lumineuses parisiennes + reflets pierre chaude & or champagne
      makePanel(0xffffff, 2.6, [0, 8, 2], [Math.PI / 2, 0, 0]);
      makePanel(0xfff6e5, 2.2, [8, 2, 4], [0, -Math.PI / 2, 0]);
      makePanel(0xf3e5ce, 1.7, [-8, 1, 3], [0, Math.PI / 2, 0]);
      makePanel(0xd9c5b2, 1.4, [0, -7, 2], [-Math.PI / 2, 0, 0]);
      makePanel(0xc8a464, 1.8, [3, -2, -7], [0, 0, 0]);

      const envRT = pmremGenerator.fromScene(envScene, 0.04);
      scene.environment = envRT.texture;
      pmremGenerator.dispose();
      panelGeo.dispose();

      // Lumières douces diurnes
      const ambient = new THREE.AmbientLight(0xfffaf0, 1.1);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xfff8ea, 2.4);
      keyLight.position.set(4.5, 6.2, 5.4);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xe8d0a4, 1.5);
      rimLight.position.set(-5.2, 2.4, -3.5);
      scene.add(rimLight);

      const group = new THREE.Group();
      scene.add(group);

      // 1. Prisme en cristal optique cannelé
      const prismShape = buildFlutedPrismShape(THREE, 0.86, 13);
      const prismGeo = new THREE.ExtrudeGeometry(prismShape, {
        depth: 3.35,
        bevelEnabled: true,
        bevelSegments: 4,
        steps: 1,
        bevelSize: 0.035,
        bevelThickness: 0.045,
      });
      prismGeo.center();
      prismGeo.rotateX(Math.PI / 2);

      const crystalMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0.02,
        roughness: 0.04,
        transmission: 0.94,
        ior: 1.54,
        thickness: 2.2,
        specularIntensity: 1.0,
        specularColor: new THREE.Color(0xfff6e5),
        attenuationColor: new THREE.Color(0xf6ecdc),
        attenuationDistance: 4.2,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        envMapIntensity: 1.75,
        transparent: true,
        opacity: 0.98,
      });

      const prismMesh = new THREE.Mesh(prismGeo, crystalMat);
      prismMesh.rotation.set(0.08, 0.36, -0.04);
      group.add(prismMesh);

      // Fines arêtes de lumière à l'intérieur du cristal (profondeur optique)
      const coreGeo = new THREE.CylinderGeometry(0.18, 0.18, 3.15, 3, 1, true);
      const coreMat = new THREE.MeshPhysicalMaterial({
        color: 0xfffaf2,
        roughness: 0.12,
        metalness: 0.15,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      prismMesh.add(coreMesh);

      // 2. Anneau sculptural en or champagne brossé
      const ringGeo = new THREE.TorusGeometry(1.56, 0.082, 48, 128);
      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xc9ab6e,
        metalness: 0.92,
        roughness: 0.22,
        envMapIntensity: 1.6,
      });
      const ringMesh = new THREE.Mesh(ringGeo, goldMat);
      ringMesh.position.set(-0.08, -0.14, 0.12);
      ringMesh.rotation.set(0.68, -0.44, 0.42);
      group.add(ringMesh);

      // 3. Caustiques solaires douces sous le prisme
      const causticTex = createCausticTexture(THREE);
      const causticGeo = new THREE.PlaneGeometry(4.4, 2.2);
      const causticMat = new THREE.MeshBasicMaterial({
        map: causticTex,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      });
      const causticMesh = new THREE.Mesh(causticGeo, causticMat);
      causticMesh.position.set(0.1, -1.92, -0.4);
      causticMesh.rotation.x = -Math.PI / 2.2;
      group.add(causticMesh);

      // Interactions fluides (souris + scroll)
      const targetPointer = { x: 0, y: 0 };
      const currentPointer = { x: 0, y: 0 };
      let scrollRatio = 0;

      const onPointerMove = (e) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        targetPointer.x = Math.max(-1, Math.min(1, nx));
        targetPointer.y = Math.max(-1, Math.min(1, ny));
      };

      const onScroll = () => {
        scrollRatio = Math.min(1, window.scrollY / Math.max(window.innerHeight, 1));
      };

      const onResize = () => {
        if (!container) return;
        const w = container.clientWidth || 520;
        const h = container.clientHeight || 520;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      };

      const onVisibility = () => {
        isVisible = document.visibilityState === "visible";
      };

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });
      document.addEventListener("visibilitychange", onVisibility);

      let intersectionObserver = null;
      if ("IntersectionObserver" in window) {
        intersectionObserver = new IntersectionObserver(
          ([entry]) => {
            isVisible = Boolean(entry?.isIntersecting) && document.visibilityState === "visible";
          },
          { threshold: 0.05 }
        );
        intersectionObserver.observe(container);
      }

      const startTime = performance.now();
      const renderLoop = (now) => {
        rafId = window.requestAnimationFrame(renderLoop);
        if (!isVisible) return;

        const t = (now - startTime) * 0.001;
        currentPointer.x += (targetPointer.x - currentPointer.x) * 0.055;
        currentPointer.y += (targetPointer.y - currentPointer.y) * 0.055;

        // Lévitation organique & réfraction au curseur
        prismMesh.rotation.y = 0.36 + t * 0.22 + currentPointer.x * 0.42 + scrollRatio * 0.65;
        prismMesh.rotation.x = 0.08 + Math.sin(t * 0.6) * 0.04 + currentPointer.y * 0.22;
        prismMesh.position.y = Math.sin(t * 0.85) * 0.09;

        // Contre-glissement fluide de l'anneau d'or champagne
        ringMesh.rotation.x = 0.68 + Math.sin(t * 0.5) * 0.06 - currentPointer.y * 0.25;
        ringMesh.rotation.y = -0.44 - t * 0.14 + currentPointer.x * 0.32;
        ringMesh.rotation.z = 0.42 + Math.cos(t * 0.45) * 0.05 + scrollRatio * 0.35;

        // Scintillement subtil des caustiques solaires
        causticMesh.rotation.z = Math.sin(t * 0.4) * 0.08 + currentPointer.x * 0.12;
        causticMat.opacity = 0.72 + Math.sin(t * 1.1) * 0.1;

        renderer.render(scene, camera);
      };

      rafId = window.requestAnimationFrame(renderLoop);

      cleanup = () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        document.removeEventListener("visibilitychange", onVisibility);
        intersectionObserver?.disconnect();
        prismGeo.dispose();
        crystalMat.dispose();
        coreGeo.dispose();
        coreMat.dispose();
        ringGeo.dispose();
        goldMat.dispose();
        causticGeo.dispose();
        causticMat.dispose();
        causticTex?.dispose();
        envRT.dispose();
        renderer.dispose();
      };
    }

    initScene();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [reduceMotion]);

  if (fallback) {
    return (
      <div className={`v3-prism-host ${className}`}>
        <CrystalPrismFallback />
      </div>
    );
  }

  return <div ref={containerRef} className={`v3-prism-host ${className}`} aria-hidden="true" />;
}
