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
  data-split="lettres"  grand titre : lettres qui basculent, mot en italique souligné d'or
  data-trait        filet qui se dessine de gauche à droite
  data-compte       nombre qui défile jusqu'à sa valeur
  data-rideau       fond de section qui s'élargit en entrant et se resserre en sortant
  data-frise        frise qui se remplit ; data-frise-point s'allume une fois atteint
  data-pop          icône qui jaillit ; data-cascade : enfants qui tombent l'un après l'autre
  data-bande        bande qui suit la vitesse et le sens du défilement
  data-magnetique   bouton attiré par la souris ; data-lumiere : halo qui suit la souris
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
          const lettres = titre.dataset.split === "lettres";
          SplitText.create(titre, {
            type: lettres ? "words,chars" : "lines",
            ...(lettres ? {} : { mask: "lines" as const }),
            autoSplit: true,
            onSplit: (s) => {
              if (!lettres) {
                return gsap.from(s.lines, {
                  yPercent: 115,
                  duration: 1.3,
                  ease: "expo.out",
                  stagger: 0.1,
                  scrollTrigger: declencheur(titre, "top 88%"),
                });
              }
              // Grands titres : chaque lettre bascule depuis l'arrière, puis un trait d'or
              // vient souligner le mot en italique.
              const tl = gsap.timeline({ scrollTrigger: declencheur(titre, "top 88%") });
              tl.from(s.chars, {
                opacity: 0,
                yPercent: 70,
                rotateX: -85,
                transformPerspective: 500,
                transformOrigin: "50% 100%",
                duration: 0.9,
                ease: "back.out(1.7)",
                stagger: 0.022,
              });
              const accents = titre.querySelectorAll(".text-accent");
              if (accents.length) {
                tl.fromTo(accents, { "--trait": 0 }, { "--trait": 1, duration: 0.8, ease: "expo.inOut" }, "-=0.35");
              }
              return tl;
            },
          });
        });

        // Passage de section : le fond arrive en carte arrondie, s'élargit jusqu'aux bords,
        // puis se resserre en sortant.
        q("[data-rideau]").forEach((rideau) => {
          gsap
            .timeline({
              scrollTrigger: { trigger: rideau.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            })
            .fromTo(
              rideau,
              { clipPath: "inset(7% 5% 0% 5% round 3rem)" },
              { clipPath: "inset(0% 0% 0% 0% round 0rem)", ease: "power2.out", duration: 0.3 },
            )
            .to(rideau, { clipPath: "inset(0% 0% 0% 0% round 0rem)", duration: 0.4 })
            .to(rideau, { clipPath: "inset(0% 5% 7% 5% round 3rem)", ease: "power2.in", duration: 0.3 });
        });

        // Frises : la ligne se remplit au rythme du défilement, chaque étape s'allume une fois atteinte.
        q("[data-frise]").forEach((frise) => {
          gsap.fromTo(
            frise.querySelector("[data-frise-rempli]"),
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: { trigger: frise, start: "top 60%", end: "bottom 60%", scrub: true },
            },
          );
          frise.querySelectorAll("[data-frise-point]").forEach((point) => {
            ScrollTrigger.create({
              trigger: point,
              start: "top 60%",
              end: "max",
              onToggle: (s) => point.classList.toggle("atteint", s.isActive),
            });
          });
        });

        // Icônes qui jaillissent, puis contenus (étiquettes, points, pastilles) en cascade.
        q("[data-pop]").forEach((icone) => {
          gsap.from(icone, {
            scale: 0,
            rotate: -25,
            duration: 0.9,
            ease: "back.out(2.2)",
            scrollTrigger: declencheur(icone, "top 88%"),
          });
        });
        q("[data-cascade]").forEach((groupe) => {
          gsap.from(groupe.children, {
            opacity: 0,
            y: 14,
            scale: 0.8,
            duration: 0.6,
            ease: "back.out(1.8)",
            stagger: 0.05,
            scrollTrigger: declencheur(groupe, "top 90%"),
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

        const nettoyages: (() => void)[] = [];

        // Bande des compétences : avance seule, accélère et s'incline avec la vitesse du
        // défilement, et change de sens quand on remonte.
        const bande = q("[data-bande]")[0];
        if (bande) {
          let x = 0;
          let sens = 1;
          let elan = 0;
          const suivi = ScrollTrigger.create({
            trigger: bande,
            start: "top bottom",
            end: "bottom top",
            onUpdate: (s) => {
              sens = s.direction;
              elan = Math.min(900, Math.abs(s.getVelocity()) * 0.6);
            },
          });
          const avancer = (_temps: number, dt: number) => {
            if (!suivi.isActive) return;
            const moitie = bande.scrollWidth / 2;
            x = gsap.utils.wrap(-moitie, 0, x - ((45 + elan) * sens * dt) / 1000);
            gsap.set(bande, { x, skewX: -sens * Math.min(10, elan / 60) });
            elan *= 0.94;
          };
          gsap.ticker.add(avancer);
          nettoyages.push(() => gsap.ticker.remove(avancer));
        }

        // Souris seulement : anneau qui suit le curseur, boutons aimantés, halo sur les cartes.
        if (window.matchMedia("(pointer: fine)").matches) {
          const curseur = q("[data-curseur]")[0];
          const cx = gsap.quickTo(curseur, "x", { duration: 0.35, ease: "power3" });
          const cy = gsap.quickTo(curseur, "y", { duration: 0.35, ease: "power3" });
          const onPointeur = (e: PointerEvent) => {
            cx(e.clientX);
            cy(e.clientY);
            curseur.classList.add("visible");
            const cible = e.target instanceof Element ? e.target : null;
            curseur.classList.toggle("survol", !!cible?.closest("a, button"));
            const carte = cible?.closest<HTMLElement>("[data-lumiere]");
            if (carte) {
              const r = carte.getBoundingClientRect();
              carte.style.setProperty("--mx", `${e.clientX - r.left}px`);
              carte.style.setProperty("--my", `${e.clientY - r.top}px`);
            }
          };
          const onSortie = () => curseur.classList.remove("visible");
          window.addEventListener("pointermove", onPointeur, { passive: true });
          document.documentElement.addEventListener("pointerleave", onSortie);
          nettoyages.push(() => {
            window.removeEventListener("pointermove", onPointeur);
            document.documentElement.removeEventListener("pointerleave", onSortie);
          });

          q("[data-magnetique]").forEach((bouton) => {
            const mx = gsap.quickTo(bouton, "x", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
            const my = gsap.quickTo(bouton, "y", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
            const attirer = (e: PointerEvent) => {
              const r = bouton.getBoundingClientRect();
              mx((e.clientX - r.left - r.width / 2) * 0.35);
              my((e.clientY - r.top - r.height / 2) * 0.35);
            };
            const relacher = () => {
              mx(0);
              my(0);
            };
            bouton.addEventListener("pointermove", attirer);
            bouton.addEventListener("pointerleave", relacher);
            nettoyages.push(() => {
              bouton.removeEventListener("pointermove", attirer);
              bouton.removeEventListener("pointerleave", relacher);
            });
          });
        }

        // Les polices changent la hauteur des blocs : on recalcule les déclencheurs une fois chargées.
        document.fonts?.ready.then(() => ScrollTrigger.refresh());
        return () => nettoyages.forEach((n) => n());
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

      {/* Anneau qui suit la souris : le curseur du système reste affiché dessous. */}
      <div data-curseur aria-hidden="true" className="curseur">
        <span className="curseur-anneau" />
      </div>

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
