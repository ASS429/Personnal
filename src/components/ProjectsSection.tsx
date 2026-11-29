import { useMotionValue, useReducedMotion, useSpring, useTransform, motion } from "framer-motion";
import { useRef, type FocusEvent, type PointerEvent, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import actIcon from "@/assets/act-icon.webp";
import passetempsIcon from "@/assets/passetemps-icon.webp";
import samacommerceIcon from "@/assets/samacommerce-icon.webp";
import lartiskaIcon from "@/assets/lartiska.webp";
import campusCrushLogo from "@/assets/campus-crush-logo.svg";
import samaytontinesIcon from "@/assets/samaytontines-icon.webp";
import Chapitre from "@/components/Chapitre";
import GmailIcon from "@/components/GmailIcon";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { AVEC_MOUVEMENT, ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";

type Projet = {
  tag: string;
  title: string;
  /** Dans quel cadre le projet a ete mene : prestation, binome, projet perso. */
  role: string;
  description: string;
  /** null : pas de lien public, la démo se demande par WhatsApp ou e-mail. */
  url: string | null;
  icon: string;
  phare?: boolean;
};

const WHATSAPP = "221781571009";
const EMAIL = "sanarfang429@gmail.com";

// PasseTemps est le projet phare depuis le 29/11/2026 (choix d'Arfang) ; ACT reste en tête de l'Expérience.
const PROJETS: Projet[] = [
  {
    tag: "Réservation",
    title: "PasseTemps",
    role: "En binôme avec Abdou Ndour, juriste",
    description:
      "Plateforme de réservation de logements au Sénégal — villas, résidences, appartements et chambres, à la nuitée comme à la journée. Recherche par ville et dates, tarifs affichés, espace propriétaire. Je couvre toute la partie informatique, conception et développement web et mobile.",
    url: "https://passetemps.sn",
    icon: passetempsIcon,
    phare: true,
  },
  {
    tag: "Tourisme",
    title: "Africa Connection Tours",
    role: "Prestation pour l'agence",
    description:
      "Site multilingue et back-office d'un tour-opérateur dakarois actif depuis 1996 : circuits, excursions et devis sur-mesure au Sénégal et en Afrique de l'Ouest. Livré dans les délais, en production sur son propre domaine.",
    url: "https://act-senegal.com",
    icon: actIcon,
  },
  {
    tag: "Commerce",
    title: "SamaCommerce",
    role: "Projet de mémoire, Master MIAGE",
    description:
      "Gestion des stocks au détail, y compris la vente au fractionnement, et des ventes à crédit pour les commerçants du secteur informel. Mon mémoire y ajoute une aide à la décision par apprentissage automatique ; le prototype est appelé à devenir un SaaS.",
    url: null,
    icon: samacommerceIcon,
  },
  {
    tag: "Artisanat",
    title: "Lartiska",
    role: "Prestation pour l'artisan",
    description:
      "Plateforme dédiée aux finitions de luxe au Sénégal : peinture artistique, fresques murales, carrelage et résine époxy.",
    url: "https://lartiska.onrender.com/",
    icon: lartiskaIcon,
  },
  {
    tag: "Social",
    title: "Campus Crush",
    role: "Mon SaaS",
    description:
      "Application de rencontres réservée aux étudiants vérifiés par leur campus : un crush anonyme n'est révélé que s'il est réciproque, puis la conversation continue en temps réel.",
    url: "https://campus-crush.sn",
    icon: campusCrushLogo,
  },
  {
    tag: "Fintech",
    title: "SamayTontines",
    role: "Projet personnel",
    description:
      "Une application qui facilite la gestion des tontines, ces associations d'épargne et de crédit rotatives.",
    url: "https://ma-tontine-frontend-1.onrender.com/",
    icon: samaytontinesIcon,
  },
];

/** Inclinaison au pointeur. Le ressort évite le suivi trop sec du curseur. */
function useTilt(amplitude = 6) {
  const sansMouvement = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 26, mass: 0.4 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-amplitude, amplitude]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [amplitude, -amplitude]);

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (sansMouvement || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { rotateX, rotateY, onPointerMove, onPointerLeave, sansMouvement };
}

const Carte = ({ projet, children }: { projet: Projet; children: ReactNode }) => {
  const { rotateX, rotateY, onPointerMove, onPointerLeave, sansMouvement } = useTilt();
  const lien = Boolean(projet.url);
  const Element = lien ? motion.a : motion.div;

  return (
    // Hauteur fixée sur l'écran en mode horizontal : sous la barre de navigation, jamais rognée.
    <div
      data-carte
      data-reveal-carte
      className="tilt-scene shrink-0 lg:h-[min(36rem,calc(100svh-9rem))] lg:w-[min(30rem,36vw)]"
    >
      <Element
        {...(lien
          ? { href: projet.url as string, target: "_blank", rel: "noopener noreferrer" }
          : {})}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        style={sansMouvement ? undefined : { rotateX, rotateY }}
        className={`tilt-card panel group flex h-full flex-col overflow-hidden rounded-3xl transition-shadow duration-500 ${
          lien ? "hover:shadow-lg" : "cursor-default"
        }`}
      >
        {children}
      </Element>
    </div>
  );
};

const lienContact =
  "inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-fluid--1 font-semibold";

const Pied = ({ projet }: { projet: Projet }) => {
  if (projet.url) {
    return (
      <p className="mt-6 truncate text-fluid--1 font-medium text-faint">
        {projet.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
      </p>
    );
  }

  // Sans lien public : la carte n'est pas cliquable, les liens de contact
  // peuvent donc y vivre sans imbriquer deux <a>.
  const message = `Bonjour Arfang, j'aimerais voir une démo de ${projet.title}.`;
  return (
    <div className="mt-6">
      <p className="mb-2 text-fluid--1 font-medium text-faint">Démo sur demande</p>
      <div className="flex flex-wrap gap-2">
        <a
          href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn-whatsapp ${lienContact}`}
        >
          <WhatsAppIcon size={15} /> WhatsApp
        </a>
        <a
          href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Démo de ${projet.title}`)}&body=${encodeURIComponent(message)}`}
          className={`btn-gmail ${lienContact}`}
        >
          <GmailIcon size={16} /> Gmail
        </a>
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  const racine = useRef<HTMLElement>(null);
  const piste = useRef<HTMLDivElement>(null);
  const defilement = useRef<ScrollTrigger | null>(null);

  // Grand écran : la section se fige et la piste glisse à l'horizontale au fil du défilement.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`(min-width: 1024px) and ${AVEC_MOUVEMENT}`, () => {
        const el = piste.current;
        if (!el) return;
        const course = () => el.scrollWidth - window.innerWidth;

        // Compteur « 01 / 06 » et barre : le chiffre roule vers le haut ou le bas selon le sens.
        const compteur = racine.current?.querySelector<HTMLElement>("[data-compteur]");
        const barre = racine.current?.querySelector<HTMLElement>("[data-barre]");
        let courant = 1;
        const suivre = (p: number) => {
          if (barre) gsap.set(barre, { scaleX: p });
          const n = Math.min(PROJETS.length, Math.floor(p * PROJETS.length) + 1);
          if (!compteur || n === courant) return;
          const sens = n > courant ? 1 : -1;
          courant = n;
          compteur.textContent = String(n).padStart(2, "0");
          gsap.fromTo(compteur, { yPercent: 100 * sens }, { yPercent: 0, duration: 0.45, ease: "power3.out" });
        };

        const tween = gsap.to(el, {
          x: () => -course(),
          ease: "none",
          scrollTrigger: {
            trigger: racine.current,
            start: "top top",
            end: () => `+=${course()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (s) => suivre(s.progress),
          },
        });
        defilement.current = tween.scrollTrigger ?? null;

        // Pendant la traversée, le logo et le numéro de chaque carte glissent en sens
        // contraires : la carte gagne de la profondeur.
        gsap.utils.toArray<HTMLElement>("[data-carte]", el).forEach((carte) => {
          const traversee = {
            containerAnimation: tween,
            trigger: carte,
            start: "left right",
            end: "right left",
            scrub: true,
          };
          gsap.fromTo(
            carte.querySelector("[data-icone]"),
            { xPercent: 45 },
            { xPercent: -45, ease: "none", scrollTrigger: traversee },
          );
          gsap.fromTo(
            carte.querySelector("[data-numero]"),
            { xPercent: -40 },
            { xPercent: 80, ease: "none", scrollTrigger: traversee },
          );
        });

        return () => {
          defilement.current = null;
        };
      });
    },
    { scope: racine },
  );

  // Au clavier, une carte hors champ doit venir à l'écran : on fait défiler la page jusqu'à elle.
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    const st = defilement.current;
    const el = piste.current;
    const carte = (e.target as HTMLElement).closest<HTMLElement>("[data-carte]");
    if (!st || !el || !carte) return;
    const course = el.scrollWidth - window.innerWidth;
    const cible = Math.min(course, Math.max(0, carte.offsetLeft - window.innerWidth * 0.12));
    window.scrollTo({ top: st.start + (cible / course) * (st.end - st.start), behavior: "auto" });
  };

  return (
    <section id="projects" ref={racine} className="section-alt relative isolate overflow-hidden lg:h-[100svh] lg:[overflow:clip]">
      {/* Hors de la piste : reste en place pendant que les cartes défilent. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 left-[6vw] z-10 hidden items-center gap-4 lg:flex motion-reduce:hidden"
      >
        <span className="inline-flex overflow-hidden font-display text-fluid-2 font-semibold leading-none tabular-nums text-ink">
          <span data-compteur className="inline-block">
            01
          </span>
        </span>
        <span className="relative h-px w-28 bg-line">
          <span data-barre className="absolute inset-0 origin-left scale-x-0 bg-accent" />
        </span>
        <span className="font-display text-fluid-0 tabular-nums text-faint">
          {String(PROJETS.length).padStart(2, "0")}
        </span>
      </div>
      <div
        ref={piste}
        onFocus={onFocus}
        className="flex flex-col gap-6 px-6 py-24 md:gap-8 md:py-36 lg:h-full lg:w-max lg:flex-row lg:items-center lg:gap-8 lg:px-[6vw] lg:pb-0 lg:pt-16"
      >
        <header className="shrink-0 lg:w-[min(30rem,34vw)] lg:pr-8">
          <Chapitre numero="04" titre="Projets" />
          <h2 data-split="lettres" className="text-fluid-5 leading-[1.02] text-ink">
            Projets <span className="font-display italic text-accent">sélectionnés</span>
          </h2>
          <p data-split className="mt-6 max-w-[36ch] text-fluid-0 leading-relaxed text-muted">
            Des prestations pour des clients, mon SaaS, un mémoire et des projets personnels. Cinq en
            ligne, un sur demande.
          </p>
          <p data-reveal className="mt-10 hidden items-center gap-3 text-fluid--1 text-faint lg:flex">
            <span aria-hidden="true" className="h-px w-10 bg-line" />
            Continuez à défiler
          </p>
        </header>

        {PROJETS.map((p, i) => (
          <Carte key={p.title} projet={p}>
            <div className="carte-scene relative grid aspect-[16/10] place-items-center overflow-hidden border-b border-line lg:aspect-auto lg:min-h-0 lg:flex-1">
              <div aria-hidden="true" className="carte-lueur absolute inset-0" />
              <span
                aria-hidden="true"
                data-numero
                className="numero-contour absolute left-6 top-4 font-display text-fluid-4 font-semibold leading-none"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              {p.phare && (
                <span className="absolute right-5 top-5 rounded-full border border-accent px-2.5 py-0.5 text-fluid--1 font-semibold text-accent">
                  Projet phare
                </span>
              )}
              {/*
                Centré par un calque plein cadre : Safari ne centrait pas l'icône dans la
                grille dont la hauteur vient d'aspect-ratio, il la collait en haut.
                L'enveloppe porte la parallaxe GSAP, le zoom au survol reste sur l'image.
              */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span data-icone className="block">
                  <img
                    src={p.icon}
                    alt={`Logo de ${p.title}`}
                    className="block h-24 w-24 rounded-3xl object-cover shadow-[var(--shadow)] transition-transform duration-700 ease-out-quint group-hover:scale-110 md:h-28 md:w-28"
                    loading="lazy"
                    width={512}
                    height={512}
                  />
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-7 md:p-8 lg:flex-none">
              <div>
                <div className="mb-3 flex items-center justify-between gap-4">
                  <p className="text-fluid--1 font-semibold text-accent">{p.tag}</p>
                  {p.url && (
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                      <ArrowUpRight size={16} />
                    </span>
                  )}
                </div>
                <h3 className="mb-1.5 text-fluid-2 text-ink">{p.title}</h3>
                <p className="mb-3 text-fluid--1 font-medium text-faint">{p.role}</p>
                <p className="text-[0.93rem] leading-relaxed text-muted">{p.description}</p>
              </div>
              <Pied projet={p} />
            </div>
          </Carte>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
