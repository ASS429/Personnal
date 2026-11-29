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
  data-split        titre dévoilé ligne par ligne
  data-scrub-words  phrase dont les mots s'allument au rythme du défilement
  data-trait        filet qui se dessine de gauche à droite
  data-compte       nombre qui défile jusqu'à sa valeur
*/
const Index = () => {
  const racine = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(AVEC_MOUVEMENT, () => {
        const q = gsap.utils.selector(racine);

        gsap.fromTo(
          q("[data-progression]"),
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } },
        );

        const aReveler = q("[data-reveal]");
        // Opacité et non visibility : un élément pas encore révélé doit rester atteignable au clavier.
        gsap.set(aReveler, { opacity: 0, y: 40 });
        ScrollTrigger.batch(aReveler, {
          start: "top 90%",
          once: true,
          onEnter: (lot) =>
            gsap.to(lot, {
              opacity: 1,
              y: 0,
              duration: 1.1,
              ease: "expo.out",
              stagger: 0.09,
              overwrite: true,
            }),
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
                scrollTrigger: { trigger: titre, start: "top 88%", once: true },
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
            scrollTrigger: { trigger: trait, start: "top 92%", once: true },
          });
        });

        q("[data-compte]").forEach((nombre) => {
          gsap.from(nombre, {
            textContent: 0,
            snap: { textContent: 1 },
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: nombre, start: "top 92%", once: true },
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
      <div aria-hidden="true" className="hero-raccord h-28 md:h-40" />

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
