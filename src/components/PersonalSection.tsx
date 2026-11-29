import Chapitre from "@/components/Chapitre";
import { Languages, Heart, Code2, GraduationCap, Dumbbell, Compass } from "lucide-react";

const languages = [
  { name: "Français", level: "Excellent" },
  { name: "Anglais", level: "Avancé" },
  { name: "Wolof", level: "Excellent" },
];

const interests = [
  { name: "Codage", icon: Code2 },
  { name: "Études", icon: GraduationCap },
  { name: "Sport", icon: Dumbbell },
  { name: "Découvertes", icon: Compass },
];

const PersonalSection = () => (
    <section
      id="personal"
      className="bg-bg py-28 md:py-40 px-6 overflow-hidden bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.02)_0%,_transparent_60%)]"
    >
      <div className="max-w-6xl mx-auto">
        <Chapitre numero="06" titre="Personnel" />
        <div className="mb-12 flex items-end justify-between md:mb-16">
          <h2 data-split className="text-fluid-4 tracking-tight text-ink">
            Au-delà <span className="font-display italic text-accent">du code</span>
          </h2>
          </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Languages */}
          <div data-reveal
            className="panel rounded-3xl p-8 md:p-10"
          >
            <div className="flex items-start justify-between mb-8">
              <div className="panel rounded-2xl p-3">
                <Languages size={22} className="text-ink" />
              </div>
              <p className="text-faint text-xs tracking-widest uppercase">Langues</p>
            </div>
            <h3 className="text-ink text-fluid-2 mb-6 tracking-tight">Langues parlées</h3>
            <div className="flex flex-col gap-3">
              {languages.map((l) => (
                <div key={l.name} data-reveal
                  className="flex items-center justify-between py-2 border-b border-line last:border-0"
                >
                  <span className="text-ink text-fluid-1">{l.name}</span>
                  <span className="text-muted text-sm tracking-wider uppercase">
                    {l.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div data-reveal
            className="panel rounded-3xl p-8 md:p-10"
          >
            <div className="flex items-start justify-between mb-8">
              <div className="panel rounded-2xl p-3">
                <Heart size={22} className="text-ink" />
              </div>
              <p className="text-faint text-xs tracking-widest uppercase">Passions</p>
            </div>
            <h3 className="text-ink text-fluid-2 mb-6 tracking-tight">Centres d'intérêt</h3>
            <div className="grid grid-cols-2 gap-3">
              {interests.map((it) => {
                const Icon = it.icon;
                return (
                  <div key={it.name} data-reveal
                    className="panel rounded-2xl px-4 py-3 flex items-center gap-3"
                  >
                    <Icon size={18} className="text-muted" />
                    <span className="text-ink text-sm md:text-base">{it.name}</span>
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
