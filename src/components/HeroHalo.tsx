import { useEffect, useRef, type MutableRefObject } from "react";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";

/*
  Ciel de nuit en 3D derrière le portrait : une coquille d'étoiles qui dérive,
  une poussière dorée qui monte, et un halo doré derrière la tête. Au
  défilement, la caméra avance dans les étoiles (progres : 0 → 1).
*/

const NB_ETOILES = 1100;
const NB_POUSSIERE = 90;
const RAYON_INT = 12;
const RAYON_EXT = 46;
const AVANCEE_CAMERA = 36;

const VERT_POUSSIERE = /* glsl */ `
  attribute float aTaille;
  attribute float aVitesse;
  uniform float uTemps;
  uniform float uRatio;
  varying float vFondu;

  void main() {
    vec3 p = position;
    // Monte en boucle sur 24 unités, sans calcul côté CPU.
    p.y = mod(p.y + uTemps * aVitesse + 12.0, 24.0) - 12.0;
    p.x += sin(uTemps * 0.3 + position.z) * 0.4;
    vFondu = smoothstep(12.0, 6.0, abs(p.y));
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = aTaille * uRatio * (300.0 / max(-mv.z, 0.001));
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAG_POUSSIERE = /* glsl */ `
  precision mediump float;
  uniform vec3 uOr;
  uniform float uOpacite;
  varying float vFondu;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = pow(smoothstep(0.5, 0.0, d), 1.6) * vFondu * uOpacite;
    gl_FragColor = vec4(uOr, a);
  }
`;

const VERT_ETOILES = /* glsl */ `
  attribute float aTaille;
  attribute float aPhase;
  varying float vPhase;
  uniform float uTemps;
  uniform float uRatio;

  void main() {
    vPhase = aPhase;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float scintille = 0.72 + 0.28 * sin(uTemps * 1.4 + aPhase * 6.28318);
    gl_PointSize = aTaille * uRatio * scintille * (300.0 / max(-mv.z, 0.001));
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAG_ETOILES = /* glsl */ `
  precision mediump float;
  varying float vPhase;
  uniform vec3 uBlanc;
  uniform vec3 uOr;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float a = pow(smoothstep(0.5, 0.0, d), 2.2);
    gl_FragColor = vec4(mix(uBlanc, uOr, vPhase * 0.7), a);
  }
`;

const VERT_HALO = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAG_HALO = /* glsl */ `
  precision mediump float;
  varying vec2 vUv;
  uniform vec3 uCouleur;
  uniform float uTemps;
  uniform float uIntensite;

  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float souffle = 0.88 + 0.12 * sin(uTemps * 0.5);
    float a = pow(smoothstep(1.0, 0.0, d), 3.0) * uIntensite * souffle;
    gl_FragColor = vec4(uCouleur, a);
  }
`;

type Props = {
  className?: string;
  /** Avancée du défilement dans le hero, de 0 à 1, écrite par ScrollTrigger. */
  progres?: MutableRefObject<number>;
};

const HeroHalo = ({ className = "", progres }: Props) => {
  const hoteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hote = hoteRef.current;
    if (!hote) return;

    // Pas de WebGL (vieux mobile, GPU bloqué) : on ne fait rien, le ciel en CSS suffit.
    const canvasTest = document.createElement("canvas");
    const supporte = !!(
      canvasTest.getContext("webgl2") || canvasTest.getContext("webgl")
    );
    if (!supporte) return;

    const sansMouvement = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new Scene();
    const camera = new PerspectiveCamera(58, 1, 0.1, 200);
    camera.position.z = 30;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }
    renderer.setClearColor(0x000000, 0);
    hote.appendChild(renderer.domElement);
    Object.assign(renderer.domElement.style, {
      width: "100%",
      height: "100%",
      display: "block",
    });

    // --- étoiles ---
    const positions = new Float32Array(NB_ETOILES * 3);
    const tailles = new Float32Array(NB_ETOILES);
    const phases = new Float32Array(NB_ETOILES);

    for (let i = 0; i < NB_ETOILES; i += 1) {
      // Distribution uniforme sur une coquille sphérique.
      const u = Math.random() * 2 - 1;
      const theta = Math.random() * Math.PI * 2;
      const r = RAYON_INT + Math.cbrt(Math.random()) * (RAYON_EXT - RAYON_INT);
      const p = Math.sqrt(1 - u * u);
      positions[i * 3] = r * p * Math.cos(theta);
      positions[i * 3 + 1] = r * p * Math.sin(theta) * 0.6;
      positions[i * 3 + 2] = r * u;
      tailles[i] = 0.6 + Math.random() * 1.8;
      phases[i] = Math.random();
    }

    const geoEtoiles = new BufferGeometry();
    geoEtoiles.setAttribute("position", new BufferAttribute(positions, 3));
    geoEtoiles.setAttribute("aTaille", new BufferAttribute(tailles, 1));
    geoEtoiles.setAttribute("aPhase", new BufferAttribute(phases, 1));

    const matEtoiles = new ShaderMaterial({
      vertexShader: VERT_ETOILES,
      fragmentShader: FRAG_ETOILES,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: {
        uTemps: { value: 0 },
        uRatio: { value: 1 },
        uBlanc: { value: new Color(0.93, 0.96, 1.0) },
        uOr: { value: new Color(1.0, 0.78, 0.36) },
      },
    });

    const etoiles = new Points(geoEtoiles, matEtoiles);
    scene.add(etoiles);

    // --- halo ---
    const geoHalo = new PlaneGeometry(58, 58);
    const matHalo = new ShaderMaterial({
      vertexShader: VERT_HALO,
      fragmentShader: FRAG_HALO,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: {
        uTemps: { value: 0 },
        uCouleur: { value: new Color(1.0, 0.72, 0.3) },
        uIntensite: { value: 0.5 },
      },
    });
    const halo = new Mesh(geoHalo, matHalo);
    halo.position.set(0, 3, -14);
    scene.add(halo);

    // --- poussière dorée ---
    const posPoussiere = new Float32Array(NB_POUSSIERE * 3);
    const taillesPoussiere = new Float32Array(NB_POUSSIERE);
    const vitesses = new Float32Array(NB_POUSSIERE);
    for (let i = 0; i < NB_POUSSIERE; i += 1) {
      posPoussiere[i * 3] = (Math.random() - 0.5) * 34;
      posPoussiere[i * 3 + 1] = (Math.random() - 0.5) * 24;
      posPoussiere[i * 3 + 2] = (Math.random() - 0.5) * 16;
      taillesPoussiere[i] = 0.4 + Math.random() * 1.1;
      vitesses[i] = 0.25 + Math.random() * 0.7;
    }
    const geoPoussiere = new BufferGeometry();
    geoPoussiere.setAttribute("position", new BufferAttribute(posPoussiere, 3));
    geoPoussiere.setAttribute("aTaille", new BufferAttribute(taillesPoussiere, 1));
    geoPoussiere.setAttribute("aVitesse", new BufferAttribute(vitesses, 1));
    const matPoussiere = new ShaderMaterial({
      vertexShader: VERT_POUSSIERE,
      fragmentShader: FRAG_POUSSIERE,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: {
        uTemps: { value: 0 },
        uRatio: { value: 1 },
        uOr: { value: new Color(1.0, 0.74, 0.34) },
        uOpacite: { value: 0.6 },
      },
    });
    const poussiere = new Points(geoPoussiere, matPoussiere);
    scene.add(poussiere);

    // --- dimensions ---
    const redimensionner = () => {
      const { clientWidth: w, clientHeight: h } = hote;
      if (!w || !h) return;
      // Plafonné à 1,5 : au-delà, le gain se voit peu et coûte cher aux petites machines.
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      renderer.setPixelRatio(ratio);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      matEtoiles.uniforms.uRatio.value = ratio;
      matPoussiere.uniforms.uRatio.value = ratio;
    };
    redimensionner();
    const ro = new ResizeObserver(redimensionner);
    ro.observe(hote);

    // --- parallaxe pointeur ---
    const pointeur = { x: 0, y: 0 };
    const cible = { x: 0, y: 0 };
    const onPointeur = (e: PointerEvent) => {
      cible.x = (e.clientX / window.innerWidth - 0.5) * 2;
      cible.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (!sansMouvement) window.addEventListener("pointermove", onPointeur, { passive: true });

    // --- boucle, suspendue hors écran ou onglet caché ---
    const debut = performance.now();
    let brut = 0;
    let visible = true;

    const io = new IntersectionObserver(
      ([entree]) => {
        visible = entree.isIntersecting;
      },
      { threshold: 0.01 },
    );
    io.observe(hote);

    const rendre = () => {
      const t = (performance.now() - debut) / 1000;
      matEtoiles.uniforms.uTemps.value = t;
      matHalo.uniforms.uTemps.value = t;
      matPoussiere.uniforms.uTemps.value = t;
      if (!sansMouvement) {
        const p = progres?.current ?? 0;
        etoiles.rotation.y = t * 0.016;
        etoiles.rotation.x = Math.sin(t * 0.05) * 0.05;
        pointeur.x += (cible.x - pointeur.x) * 0.045;
        pointeur.y += (cible.y - pointeur.y) * 0.045;
        camera.position.x = pointeur.x * 2.2;
        camera.position.y = -pointeur.y * 1.4;
        camera.position.z = 30 - p * AVANCEE_CAMERA;
        camera.lookAt(0, 0, camera.position.z - 30);
        matHalo.uniforms.uIntensite.value = 0.5 * (1 - p);
        matPoussiere.uniforms.uOpacite.value = 0.6 * (1 - p * 0.8);
      }
      renderer.render(scene, camera);
    };

    const boucle = () => {
      brut = requestAnimationFrame(boucle);
      if (!visible || document.hidden) return;
      rendre();
    };

    if (sansMouvement) {
      rendre(); // une image fixe, pas de boucle
    } else {
      boucle();
    }

    return () => {
      cancelAnimationFrame(brut);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointeur);
      geoEtoiles.dispose();
      matEtoiles.dispose();
      geoHalo.dispose();
      matHalo.dispose();
      geoPoussiere.dispose();
      matPoussiere.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === hote) {
        hote.removeChild(renderer.domElement);
      }
    };
  }, [progres]);

  return <div ref={hoteRef} aria-hidden="true" className={className} />;
};

export default HeroHalo;
