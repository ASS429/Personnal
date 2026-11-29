import { useRef } from "react";
import SiteNav from "@/components/SiteNav";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import EducationSection from "@/components/EducationSection";
import PersonalSection from "@/components/PersonalSection";
import ContactSection from "@/components/ContactSection";
import { AVEC_MOUVEMENT, ScrollTrigger, SplitText, gsap, useGSAP } from "@/lib/gsap";

/*
  Les sections se contentent de poser des attributs ; toutes les animations au
  défilement sont branchées ici, en un seul endroit :
  data-reveal       apparaît en montant, par lots
  data-reveal-carte carte qui se redresse en 3D en arrivant, par lots
  data-parallax     décor qui file plus lentement que la page (valeur = amplitude)
  data-split        titre ou chapô dévoilé ligne par ligne
  data-scrub-words  phrase dont les mots s'allument au rythme du défilement
  data-trait        filet qui se dessine de gauche à droite
  data-compte       nombre qui défile jusqu'à sa valeur
*/
const Index = () => {
  const racine = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // « large » relance tout au passage des 1024 px, où la section Projets se fige ou se libère.
      mm.add({ mouvement: AVEC_MOUVEMENT, large: "(min-width: 1024px)" }, (ctx) => {
        if (!ctx.conditions?.mouvement) return;
        const q = gsap.utils.selector(racine);

        gsap.fromTo(
          q("[data-progression]"),
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } },
        );

        /*
          Quand la section Projets est figée pour sa piste horizontale, ses éléments
          sortent à la fin de l'enveloppe de figeage, qui inclut toute la piste. Sinon leur
          sortie tomberait au milieu, cartes encore à l'écran. (pinnedContainer ne couvre
          que les déclencheurs qui démarrent après le figeage, pas ceux-ci.)
        */
        const epingle = document.getElementById("projects");
        const enveloppe = epingle?.parentElement?.classList.contains("pin-spacer")
          ? epingle.parentElement
          : undefined;
        const dans = (el: Element) => (enveloppe && epingle?.contains(el) ? enveloppe : undefined);

        /*
          Apparitions rejouées dans les deux sens : en descendant, l'élément arrive par
          le bas ; en remontant, par le haut. Sorti de l'écran, il se remet en attente.
          Opacité et non visibility : un élément en attente reste atteignable au clavier.
        */
        const rejouer = (
          elements: HTMLElement[],
          cache: (sens: 1 | -1) => gsap.TweenVars,
          montre: gsap.TweenVars,
        ) => {
          const entrer = (lot: Element[], sens: 1 | -1) =>
            gsap.fromTo(lot, cache(sens), { ...montre, overwrite: true });
          const attendre = (lot: Element[], sens: 1 | -1) =>
            gsap.set(lot, { ...cache(sens), overwrite: true });
          for (const fin of [undefined, enveloppe]) {
            const lot = elements.filter((el) => dans(el) === fin);
            if (!lot.length) continue;
            gsap.set(lot, cache(1));
            ScrollTrigger.batch(lot, {
              start: "top 92%",
              end: "bottom 8%",
              // batch transmet toutes ses options à chaque déclencheur ; seul son type oublie celle-ci.
              ...{ endTrigger: fin },
              onEnter: (l) => entrer(l, 1),
              onLeave: (l) => attendre(l, -1),
              onEnterBack: (l) => entrer(l, -1),
              onLeaveBack: (l) => attendre(l, 1),
            });
          }
        };

        rejouer(
          q("[data-reveal]"),
          (sens) => ({ opacity: 0, y: 40 * sens }),
          { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.09 },
        );

        // Les cartes arrivent couchées et se redressent, comme posées devant la caméra.
        rejouer(
          q("[data-reveal-carte]"),
          (sens) => ({
            opacity: 0,
            y: 70 * sens,
            rotateX: 14 * sens,
            scale: 0.96,
            transformPerspective: 1000,
            transformOrigin: sens === 1 ? "50% 100%" : "50% 0%",
          }),
          { opacity: 1, y: 0, rotateX: 0, scale: 1, duration: 1.3, ease: "expo.out", stagger: 0.12 },
        );

        // Titres, filets et compteurs : rejoués à chaque entrée, remis à zéro à chaque sortie.
        const declencheur = (el: Element, start: string) => ({
          trigger: el,
          start,
          end: "bottom 8%",
          endTrigger: dans(el),
          toggleActions: "play reset play reset",
        });

        q("[data-parallax]").forEach((decor) => {
          const amplitude = parseFloat(decor.dataset.parallax ?? "0.2") * 100;
          gsap.fromTo(
            decor,
            { yPercent: -amplitude },
            {
              yPercent: amplitude,
              ease: "none",
              scrollTrigger: {
                trigger: decor.closest("section"),
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });

        q("[data-split]").forEach((titre) => {
          SplitText.create(titre, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (s) =>
              gsap.from(s.lines, {
                yPercent: 115,
                duration: 1.3,
                ease: "expo.out",
                stagger: 0.1,
                scrollTrigger: declencheur(titre, "top 88%"),
              }),
          });
        });

        q("[data-scrub-words]").forEach((phrase) => {
          SplitText.create(phrase, {
            type: "words",
            autoSplit: true,
            onSplit: (s) =>
              gsap.fromTo(
                s.words,
                { opacity: 0.14 },
                {
                  opacity: 1,
                  ease: "none",
                  stagger: 0.1,
                  scrollTrigger: { trigger: phrase, start: "top 80%", end: "bottom 45%", scrub: true },
                },
              ),
          });
        });

        q("[data-trait]").forEach((trait) => {
          gsap.from(trait, {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1.4,
            ease: "expo.inOut",
            scrollTrigger: declencheur(trait, "top 92%"),
          });
        });

        q("[data-compte]").forEach((nombre) => {
          gsap.from(nombre, {
            textContent: 0,
            snap: { textContent: 1 },
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: declencheur(nombre, "top 92%"),
          });
        });

        // Les polices changent la hauteur des blocs : on recalcule les déclencheurs une fois chargées.
        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });
    },
    { scope: racine },
  );

  return (
    <div id="top" ref={racine} className="min-h-screen bg-bg text-ink">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-nav focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
      >
        Aller au contenu
      </a>

      <div
        data-progression
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-nav h-[2px] origin-left scale-x-0 bg-accent motion-reduce:hidden"
      />

      <SiteNav />
      <HeroSection />
      {/* Raccord de la nuit du hero vers le fond de page, clair ou sombre. */}
      <div aria-hidden="true" className="hero-raccord h-40 md:h-64" />

      <main>
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <PersonalSection />
        <ContactSection />
      </main>
    </div>
  );
};

export default Index;
