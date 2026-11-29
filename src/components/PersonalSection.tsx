import Chapitre from "@/components/Chapitre";
import { Languages, Heart, Code2, GraduationCap, Dumbbell, Compass } from "lucide-react";

// points : repère visuel sur 5, aligné sur le libellé (Excellent = 5, Avancé = 4).
const languages = [
  { name: "Français", level: "Excellent", points: 5 },
  { name: "Anglais", level: "Avancé", points: 4 },
  { name: "Wolof", level: "Excellent", points: 5 },
];

const interests = [
  { name: "Codage", icon: Code2 },
  { name: "Études", icon: GraduationCap },
  { name: "Sport", icon: Dumbbell },
  { name: "Découvertes", icon: Compass },
];

const PersonalSection = () => (
  <section id="personal" className="relative isolate overflow-hidden px-6 py-28 md:py-40">
    {/* Le fond de la section arrive comme une carte qui s'élargit jusqu'aux bords. */}
    <div aria-hidden="true" data-rideau className="rideau absolute inset-0 -z-20" />
    <div className="mx-auto max-w-6xl">
      <Chapitre numero="06" titre="Personnel" />
      <h2 data-split="lettres" className="mb-12 text-fluid-4 tracking-tight text-ink md:mb-16">
        Au-delà <span className="font-display italic text-accent">du code</span>
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        <div data-reveal-carte data-lumiere className="panel rounded-3xl p-8 md:p-10">
          <div className="mb-8 flex items-start justify-between">
            <div data-pop className="panel rounded-2xl p-3">
              <Languages size={22} className="text-ink" />
            </div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-widest text-faint">Langues</p>
          </div>
          <h3 className="mb-6 text-fluid-2 tracking-tight text-ink">Langues parlées</h3>
          <div className="flex flex-col gap-3">
            {languages.map((l) => (
              <div
                key={l.name}
                className="flex items-center justify-between gap-4 border-b border-line py-2 last:border-0"
              >
                <span className="text-fluid-1 text-ink">{l.name}</span>
                <span className="flex items-center gap-4">
                  <span data-cascade aria-hidden="true" className="flex gap-1.5">
                    {Array.from({ length: 5 }, (_, k) => (
                      <span
                        key={k}
                        className={`h-2 w-2 rounded-full ${k < l.points ? "bg-accent" : "bg-line"}`}
                      />
                    ))}
                  </span>
                  <span className="text-[0.8rem] font-semibold uppercase tracking-wider text-muted">{l.level}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <div data-reveal-carte data-lumiere className="panel rounded-3xl p-8 md:p-10">
          <div className="mb-8 flex items-start justify-between">
            <div data-pop className="panel rounded-2xl p-3">
              <Heart size={22} className="text-ink" />
            </div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-widest text-faint">Passions</p>
          </div>
          <h3 className="mb-6 text-fluid-2 tracking-tight text-ink">Centres d'intérêt</h3>
          <div data-cascade className="grid grid-cols-2 gap-3">
            {interests.map((it) => {
              const Icon = it.icon;
              return (
                <div key={it.name} className="interet panel flex items-center gap-3 rounded-2xl px-4 py-3">
                  <Icon size={18} className="interet-icone text-muted" />
                  <span className="text-sm font-medium text-ink md:text-base">{it.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default PersonalSection;
