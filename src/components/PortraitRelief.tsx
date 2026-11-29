import { useEffect, useRef } from "react";

/*
  Portrait en relief : la carte de profondeur (calculée une fois sur fal,
  Depth Anything v2) décale chaque zone de la photo selon sa distance. La main
  et le visage bougent plus que les épaules : un vrai effet 2,5D, piloté par
  la souris, avec une respiration lente quand elle ne bouge pas.
  WebGL brut, un seul rectangle : pas besoin de Three.js pour ça.
*/

const VERT = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

const FRAG = `
  precision mediump float;
  uniform sampler2D uImage;
  uniform sampler2D uProfondeur;
  uniform vec2 uRegard;
  varying vec2 vUv;
  void main() {
    float d = texture2D(uProfondeur, vUv).r;
    // Le plan des épaules (~0,45) reste fixe ; ce qui est devant glisse avec le regard.
    vec2 uv = vUv - uRegard * (d - 0.45) * vec2(0.022, 0.014);
    gl_FragColor = texture2D(uImage, uv);
  }
`;

type Props = {
  image: string;
  profondeur: string;
  className?: string;
  /** Appelé au premier rendu : on peut alors masquer l'image d'origine. */
  onPret?: () => void;
};

const charger = (src: string) =>
  new Promise<HTMLImageElement>((ok, ko) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = ko;
    img.src = src;
  });

const PortraitRelief = ({ image, profondeur, className = "", onPret }: Props) => {
  const toile = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = toile.current;
    const gl = canvas?.getContext("webgl", { premultipliedAlpha: true, antialias: false });
    if (!canvas || !gl) return;

    let actif = true;
    let raf = 0;
    let visible = true;
    const regard = { x: 0, y: 0 };
    const cible = { x: 0, y: 0 };
    let dernierMouvement = -1e9;

    const shader = (type: number, source: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const tampon = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, tampon);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    const uRegard = gl.getUniformLocation(prog, "uRegard");

    const texture = (img: HTMLImageElement, unite: number, nom: string) => {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unite);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.uniform1i(gl.getUniformLocation(prog, nom), unite);
      return t;
    };

    const redimensionner = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const ro = new ResizeObserver(redimensionner);
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    const onPointeur = (e: PointerEvent) => {
      cible.x = (e.clientX / window.innerWidth - 0.5) * 2;
      cible.y = (e.clientY / window.innerHeight - 0.5) * 2;
      dernierMouvement = performance.now();
    };
    window.addEventListener("pointermove", onPointeur, { passive: true });

    let premier = true;
    const boucle = (t: number) => {
      raf = requestAnimationFrame(boucle);
      if (!visible || document.hidden) return;
      // Sans souris depuis 2,5 s : respiration lente, pour que le portrait reste vivant.
      const auRepos = t - dernierMouvement > 2500;
      const cx = auRepos ? Math.sin(t / 2700) * 0.35 : cible.x;
      const cy = auRepos ? Math.cos(t / 3400) * 0.2 : cible.y;
      regard.x += (cx - regard.x) * 0.05;
      regard.y += (cy - regard.y) * 0.05;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uRegard, regard.x, regard.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (premier) {
        premier = false;
        onPret?.();
      }
    };

    Promise.all([charger(image), charger(profondeur)])
      .then(([photo, carte]) => {
        if (!actif) return;
        texture(photo, 0, "uImage");
        texture(carte, 1, "uProfondeur");
        redimensionner();
        raf = requestAnimationFrame(boucle);
      })
      .catch(() => {
        /* image introuvable : la photo d'origine reste affichée */
      });

    return () => {
      actif = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointeur);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [image, profondeur, onPret]);

  return <canvas ref={toile} aria-hidden="true" className={className} />;
};

export default PortraitRelief;
