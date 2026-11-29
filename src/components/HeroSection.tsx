import { Suspense, lazy, useCallback, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, FileText } from "lucide-react";
import GmailIcon from "@/components/GmailIcon";
import PortraitRelief from "@/components/PortraitRelief";
import portrait from "@/assets/arfang-detoure.webp";
import profondeur from "@/assets/arfang-profondeur.webp";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { AVEC_MOUVEMENT, ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";

// Three.js part en chunk séparé : décoratif, il ne doit pas retarder le hero.
const HeroHalo = lazy(() => import("@/components/HeroHalo"));

/** La 3D reste sur grand écran : sur mobile, beaucoup de visiteurs paient leurs données. */
const veut3d = () => {
  const connexion = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return (
    window.matchMedia("(min-width: 768px)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !connexion?.saveData
  );
};

const NOM = "Arfang";

const HeroSection = () => {
  const racine = useRef<HTMLElement>(null);
  const progres = useRef(0);
  const [avec3d] = useState(veut3d);
  const [relief, setRelief] = useState(false);
  const afficherRelief = useCallback(() => setRelief(true), []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(AVEC_MOUVEMENT, () => {
        const q = gsap.utils.selector(racine);

        // Entrée : le ciel, le nom qui monte, puis le portrait qui sort de l'ombre.
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(q("[data-ciel]"), { autoAlpha: 0, duration: 1.8, ease: "power2.out" })
          .from(q(".nom-lettre"), { yPercent: 110, duration: 1.5, stagger: 0.07 }, 0.15)
          .fromTo(
            q("[data-portrait]"),
            { clipPath: "inset(100% 0% 0% 0%)", y: 80 },
            { clipPath: "inset(0% 0% 0% 0%)", y: 0, duration: 1.7 },
            0.4,
          )
          .from(q("[data-entree]"), { opacity: 0, y: 28, duration: 1.1, stagger: 0.08 }, 1);

        // Défilement : chaque plan file à sa vitesse, la caméra 3D avance dans les étoiles.
        const plan = { trigger: racine.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to(q("[data-nom]"), { yPercent: 55, autoAlpha: 0.1, ease: "none", scrollTrigger: plan });
        gsap.to(q("[data-portrait-plan]"), { yPercent: 10, scale: 1.04, ease: "none", scrollTrigger: plan });
        // Grand écran seulement : ailleurs le hero dépasse l'écran, et le texte
        // s'effacerait pendant qu'on descend pour le lire.
        if (window.matchMedia("(min-width: 1280px)").matches) {
          gsap.to(q("[data-contenu]"), {
            y: -70,
            opacity: 0,
            ease: "none",
            scrollTrigger: { ...plan, start: "15% top", end: "65% top" },
          });
        }
        ScrollTrigger.create({
          ...plan,
          onUpdate: (s) => {
            progres.current = s.progress;
          },
        });

        // Parallaxe au pointeur : le nom recule, le portrait avance. Souris seulement.
        if (!window.matchMedia("(pointer: fine)").matches) return;
        const nomX = gsap.quickTo(q("[data-nom-pointeur]"), "x", { duration: 1.4, ease: "power3" });
        const portraitX = gsap.quickTo(q("[data-portrait-pointeur]"), "x", { duration: 1.4, ease: "power3" });
        const onPointeur = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          nomX(nx * -30);
          portraitX(nx * 16);
        };
        window.addEventListener("pointermove", onPointeur, { passive: true });
        return () => window.removeEventListener("pointermove", onPointeur);
      });
    },
    { scope: racine },
  );

  return (
    <section
      ref={racine}
      aria-label="Présentation"
      className="hero relative isolate flex min-h-[100svh] flex-col overflow-hidden text-white xl:h-[100svh]"
    >
      <div data-ciel aria-hidden="true" className="absolute inset-0 z-0">
        <div className="hero-fond absolute inset-0" />
        {/* L'un ou l'autre : les deux ciels superposés chargeaient trop l'image. */}
        {!avec3d && <div className="etoiles-css absolute inset-0" />}
        {avec3d && (
          <Suspense fallback={null}>
            <HeroHalo progres={progres} className="pointer-events-none absolute inset-0" />
          </Suspense>
        )}
      </div>

      {/* Le nom passe derrière le portrait : c'est lui qui donne la profondeur. */}
      <div
        data-nom
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[12svh] z-[1] flex justify-center xl:top-[6svh]"
      >
        <div data-nom-pointeur className="hero-nom flex overflow-hidden font-display font-semibold">
          {NOM.split("").map((lettre, i) => (
            <span key={i} className="nom-lettre inline-block">
              {lettre}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-[2] flex justify-center pt-24 xl:absolute xl:inset-x-0 xl:bottom-0 xl:pt-0">
        <div data-portrait-plan className="origin-bottom">
          <div data-portrait-pointeur>
            <div
              data-portrait
              className="portrait relative"
              style={{ "--portrait": `url(${portrait})` } as CSSProperties}
            >
              <img
                src={portrait}
                alt="Arfang Souleymane Sané"
                width={777}
                height={1400}
                fetchPriority="high"
                // Reste en place (taille, texte alternatif) mais s'efface quand le relief est dessiné.
                style={relief ? { opacity: 0 } : undefined}
                className="h-[56svh] w-auto md:h-[62svh] xl:h-[86svh]"
              />
              {avec3d && (
                <PortraitRelief
                  image={portrait}
                  profondeur={profondeur}
                  onPret={afficherRelief}
                  className="portrait-relief absolute"
                />
              )}
              <div aria-hidden="true" className="portrait-lumiere absolute" />
            </div>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="hero-voile pointer-events-none absolute inset-0 z-[3] hidden xl:block" />

      <div
        data-contenu
        className="hero-texte relative z-[4] -mt-[20svh] px-6 pb-12 pt-[14svh] text-center xl:absolute xl:inset-x-0 xl:bottom-0 xl:mt-0 xl:bg-none xl:px-10 xl:pb-14 xl:pt-0 xl:text-left"
      >
        <div className="mx-auto grid max-w-[88rem] gap-6 xl:grid-cols-[1fr_min(54svh,32vw)_1fr] xl:items-end xl:gap-10">
          <div>
            <p
              data-entree
              className="mb-4 flex items-center justify-center gap-3 text-fluid--1 font-medium tracking-wide text-white/75 xl:justify-start"
            >
              <span aria-hidden="true" className="h-px w-8 bg-accent-onvideo" />
              Arfang Souleymane Sané
            </p>
            <h1 data-entree className="hero-titre font-display font-semibold text-white">
              Développeur,{" "}
              <em className="font-medium italic text-accent-onvideo">Gestionnaire</em> &amp; Designer.
            </h1>
          </div>

          <div aria-hidden="true" className="hidden xl:block" />

          <div>
            <p
              data-entree
              className="mx-auto max-w-[46ch] text-fluid-0 leading-relaxed text-white/85 xl:mx-0"
            >
              Développeur web freelance et étudiant en Master MIAGE à l'Université Gaston Berger de
              Saint-Louis. Je pilote des projets numériques, conçois des interfaces et développe des
              solutions pour les entreprises et créateurs africains.
            </p>

            <div
              data-entree
              className="mt-6 flex flex-wrap items-center justify-center gap-3 xl:justify-start"
            >
              <a
                href="#projects"
                data-magnetique
                className="group flex items-center gap-3 rounded-full bg-accent-onvideo py-2 pl-6 pr-2 text-fluid--1 font-semibold text-accent-onvideo-ink"
              >
                Voir les projets
                <span className="grid h-8 w-8 place-items-center rounded-full bg-accent-onvideo-ink text-accent-onvideo transition-transform duration-300 ease-out-quint group-hover:translate-x-0.5">
                  <ArrowRight size={15} />
                </span>
              </a>

              <a
                href="/cv"
                target="_blank"
                rel="noopener noreferrer"
                className="panel-onvideo flex items-center gap-2 rounded-full px-5 py-3 text-fluid--1 font-medium transition-colors duration-300 hover:bg-white/10"
              >
                <FileText size={15} /> Voir mon CV
              </a>

              <a
                href="mailto:sanarfang429@gmail.com"
                className="btn-gmail flex items-center gap-2.5 rounded-full px-5 py-3 text-fluid--1 font-semibold"
              >
                <GmailIcon size={18} /> Me contacter
              </a>

              <a
                href="https://wa.me/221781571009"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp flex items-center gap-2.5 rounded-full px-5 py-3 text-fluid--1 font-semibold"
              >
                <WhatsAppIcon size={18} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
