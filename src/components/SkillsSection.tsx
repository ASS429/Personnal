import Chapitre from "@/components/Chapitre";
import { Palette, Layout, Code2, Server, Briefcase } from "lucide-react";

const skills = [
  {
    icon: Briefcase,
    tag: "Gestion",
    title: "Management & Gestion",
    description:
      "Formé en comptabilité, économie, finance d'entreprise et management de projet — j'analyse, planifie et pilote des initiatives de bout en bout avec une vision orientée résultats.",
    tags: ["Comptabilité", "Économie", "Finance d'entreprise", "Management de projet", "Gestion d'entreprise", "Analyse financière"],
    wide: true,
  },
  {
    icon: Code2,
    tag: "Frontend",
    title: "Développement Frontend",
    description:
      "Je construis des applications web progressives (PWA) et des expériences web responsives, accessibles et performantes avec des technologies modernes.",
    tags: ["PWA", "React", "TypeScript", "Tailwind CSS", "Vite"],
    wide: false,
  },
  {
    icon: Server,
    tag: "Backend",
    title: "Développement Backend",
    description:
      "Je conçois des APIs, des bases de données et de la logique serveur pour alimenter des applications full-stack fiables.",
    tags: ["Node.js", "REST APIs", "Bases de données", "Full-stack", "Git"],
    wide: false,
  },
  {
    icon: Palette,
    tag: "Créatif",
    title: "Designer",
    description:
      "Je conçois des systèmes visuels et des identités de marque avec un soin particulier pour la typographie, les couleurs et les détails.",
    tags: ["Design visuel", "Identité de marque", "Typographie", "Figma"],
    wide: false,
  },
  {
    icon: Layout,
    tag: "Produit",
    title: "UI / UX",
    description:
      "Je dessine des interfaces intuitives et des parcours utilisateurs qui paraissent fluides et pensés pour l'humain.",
    tags: ["Wireframing", "Prototypage", "Design system", "Accessibilité"],
    wide: false,
  },
];

// Bande défilante : les mêmes mots que les cartes, en décor. Doublée pour boucler sans couture.
const BANDE = skills.flatMap((s) => s.tags);

const SkillsSection = () => (
  <section id="skills" className="relative isolate overflow-hidden py-24 md:py-36">
    {/* Le fond de la section arrive comme une carte qui s'élargit jusqu'aux bords. */}
    <div aria-hidden="true" data-rideau className="rideau absolute inset-0 -z-20" />
    <div aria-hidden="true" data-parallax="0.3" className="lueur lueur-bleu -left-[25vmax] top-1/4" />
    <div className="mx-auto max-w-6xl px-6">
      <Chapitre numero="02" titre="Compétences" />
      <h2 data-split="lettres" className="mb-12 text-fluid-4 text-ink md:mb-16">
        Ce que je <span className="font-display italic text-accent">fais</span>
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {skills.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.title}
              data-reveal-carte
              data-lumiere
              className={`panel rounded-3xl p-8 md:p-10${s.wide ? " md:col-span-2" : ""}`}
            >
              <div className="mb-6 flex items-start justify-between">
                <div data-pop className="panel rounded-2xl p-3">
                  <Icon size={22} className="text-ink" />
                </div>
                <p className="text-[0.72rem] font-semibold uppercase tracking-widest text-faint">{s.tag}</p>
              </div>
              <h3 className="mb-3 text-fluid-2 tracking-tight text-ink">{s.title}</h3>
              <p className="mb-5 text-[0.98rem] leading-relaxed text-muted">{s.description}</p>
              <div data-cascade className="flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-line px-3 py-1 text-[0.8rem] font-medium text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>

    <div aria-hidden="true" className="bande mt-20 border-y border-line py-6 md:mt-28">
      <div data-bande className="bande-piste">
        {[...BANDE, ...BANDE].map((mot, i) => (
          <span key={i} className="flex shrink-0 items-center gap-8 pr-8 font-display text-fluid-3 italic text-faint">
            {mot}
            <span className="h-2 w-2 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
