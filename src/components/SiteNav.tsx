import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

const LIENS = [
  { href: "#about", label: "À propos" },
  { href: "#skills", label: "Compétences" },
  { href: "#experience", label: "Expérience" },
  { href: "#projects", label: "Projets" },
  { href: "#education", label: "Formation" },
  { href: "#contact", label: "Contact" },
];

/** Chapitres du site, dans l'ordre de la page : le repère courant s'affiche dans la barre. */
const CHAPITRES: Record<string, string> = {
  about: "01 · À propos",
  skills: "02 · Compétences",
  experience: "03 · Expérience",
  projects: "04 · Projets",
  education: "05 · Formation",
  personal: "06 · Personnel",
  contact: "07 · Contact",
};

/** Texte qui roule au survol : une copie attend sous la ligne et prend sa place. */
const Roule = ({ texte }: { texte: string }) => (
  <span className="roule">
    <span className="roule-in">
      {texte}
      <span aria-hidden="true" className="roule-double">
        {texte}
      </span>
    </span>
  </span>
);

/**
 * Transparente sur le hero, opaque dès qu'on le quitte. Se retire quand on
 * descend, revient dès qu'on remonte. Une pastille suit la section en cours.
 * Sous 768 px les liens passent dans un panneau plein écran : les entasser
 * dans la barre donnait des cibles de 28 px, trop petites au doigt.
 */
const SiteNav = () => {
  const [posee, setPosee] = useState(false);
  const [masquee, setMasquee] = useState(false);
  const [actif, setActif] = useState("");
  const [pastille, setPastille] = useState({ x: 0, l: 0, visible: false });
  const [ouvert, setOuvert] = useState(false);
  const sansMouvement = useReducedMotion();
  const boutonRef = useRef<HTMLButtonElement>(null);
  const panneauRef = useRef<HTMLDivElement>(null);
  const liensRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    let dernier = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setPosee(y > window.innerHeight * 0.72);
      if (y < window.innerHeight * 0.5) setActif("");
      // Seuil de 8 px : les petits à-coups du doigt ne font pas clignoter la barre.
      if (Math.abs(y - dernier) > 8) {
        setMasquee(y > dernier && y > window.innerHeight);
        dernier = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Section en cours : celle qui traverse la ligne médiane de l'écran.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) if (e.isIntersecting) setActif(e.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    Object.keys(CHAPITRES).forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // La pastille glisse sous le lien de la section en cours (grand écran).
  useEffect(() => {
    const lien = liensRef.current?.querySelector<HTMLElement>(`a[href="#${actif}"]`);
    setPastille((p) =>
      lien ? { x: lien.offsetLeft, l: lien.offsetWidth, visible: true } : { ...p, visible: false },
    );
  }, [actif]);

  // Menu ouvert : on bloque le défilement et on capte Échap.
  useEffect(() => {
    if (!ouvert) return;
    const overflowInitial = document.body.style.overflow;
    const bouton = boutonRef.current; // capturé ici : le ref peut changer d'ici le nettoyage
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOuvert(false);
    };
    document.addEventListener("keydown", onKey);
    panneauRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();

    return () => {
      document.body.style.overflow = overflowInitial;
      document.removeEventListener("keydown", onKey);
      bouton?.focus();
    };
  }, [ouvert]);

  // Au-delà du seuil mobile, le panneau n'a plus lieu d'être.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e: MediaQueryListEvent) => e.matches && setOuvert(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const surVideo = !posee && !ouvert;

  return (
    <>
      <motion.header
        initial={sansMouvement ? false : { y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        className="fixed inset-x-0 top-0 z-nav px-3 pt-3 sm:px-6 sm:pt-5"
      >
        <nav
          aria-label="Navigation principale"
          // Au clavier, la barre doit revenir même si on l'avait retirée en descendant.
          onFocus={() => setMasquee(false)}
          className={`mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-full py-2 pl-4 pr-2 transition-[background-color,border-color,transform] duration-500 ease-out-quint sm:gap-4 sm:py-2.5 sm:pl-5 sm:pr-2.5 ${
            posee || ouvert ? "panel" : "panel-onvideo"
          } ${masquee && !ouvert ? "-translate-y-[170%]" : ""}`}
        >
          <div className="flex min-w-0 items-center gap-4 md:gap-6">
            <a
              href="#top"
              onClick={() => setOuvert(false)}
              aria-label="Arfang, retour en haut"
              className={`logo -mx-1 flex min-h-11 items-center px-1 font-display text-fluid-1 font-semibold leading-none tracking-tight ${
                posee || ouvert ? "text-ink" : "text-white"
              }`}
            >
              {"Arfang".split("").map((lettre, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className="logo-lettre inline-block"
                  style={{ transitionDelay: `${i * 35}ms` }}
                >
                  {lettre}
                </span>
              ))}
            </a>

            {/* Mobile : le chapitre en cours remplace les liens, et roule à chaque changement. */}
            {posee && actif && !ouvert && (
              <span
                key={actif}
                aria-hidden="true"
                className="nav-chapitre truncate text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-accent md:hidden"
              >
                {CHAPITRES[actif]}
              </span>
            )}

            <ul ref={liensRef} className="relative isolate hidden items-center gap-1 md:flex">
              <li
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-1.5 left-0 -z-10 rounded-full transition-[transform,width,opacity] duration-500 ease-out-quint ${
                  posee ? "nav-pastille" : "bg-white/10"
                }`}
                style={{
                  width: pastille.l,
                  transform: `translateX(${pastille.x}px)`,
                  opacity: pastille.visible ? 1 : 0,
                }}
              />
              {LIENS.slice(0, 4).map((l) => {
                const enCours = l.href === `#${actif}`;
                return (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      aria-current={enCours ? "location" : undefined}
                      className={`flex min-h-11 items-center px-3 text-fluid--1 font-medium transition-colors ${
                        posee
                          ? enCours
                            ? "text-ink"
                            : "text-muted hover:text-ink"
                          : enCours
                            ? "text-white"
                            : "text-white/70 hover:text-white"
                      }`}
                    >
                      <Roule texte={l.label} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Sur mobile, le thème passe dans le menu : la barre garde la place du chapitre en cours. */}
            <div className="hidden md:block">
              <ThemeToggle surVideo={surVideo} />
            </div>

            <a
              href="#contact"
              data-magnetique
              className={`hidden min-h-11 items-center rounded-full px-4 text-fluid--1 font-semibold md:flex ${
                posee ? "bg-accent text-accent-ink" : "bg-accent-onvideo text-accent-onvideo-ink"
              }`}
            >
              <Roule texte="Contact" />
            </a>

            <button
              ref={boutonRef}
              type="button"
              onClick={() => setOuvert((v) => !v)}
              aria-expanded={ouvert}
              aria-controls="menu-mobile"
              aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
              className={`grid h-11 w-11 place-items-center rounded-full transition-colors md:hidden ${
                posee || ouvert ? "text-ink hover:bg-raised" : "text-white hover:bg-white/10"
              }`}
            >
              {ouvert ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {ouvert && (
          <motion.div
            id="menu-mobile"
            ref={panneauRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={sansMouvement ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={sansMouvement ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-sticky flex flex-col bg-bg px-5 pb-8 pt-24 md:hidden"
          >
            <ul className="flex flex-col">
              {LIENS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={sansMouvement ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.05 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-line"
                >
                  <a
                    href={l.href}
                    onClick={() => setOuvert(false)}
                    className="flex min-h-[60px] items-center font-display text-fluid-2 text-ink"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <a
              href="/cv"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOuvert(false)}
              className="mt-8 flex min-h-[52px] items-center justify-center rounded-full bg-accent px-6 text-fluid-0 font-semibold text-accent-ink"
            >
              Voir mon CV
            </a>

            <div className="mt-6 flex items-center justify-between gap-4">
              <span className="text-fluid--1 font-medium text-muted">Thème</span>
              <ThemeToggle surVideo={false} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SiteNav;
