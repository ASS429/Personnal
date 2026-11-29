import Chapitre from "@/components/Chapitre";

const education = [
  {
    school: "Université Gaston Berger",
    degree: "Master 2 — MIAGE",
    dates: "En cours",
  },
  {
    school: "Université Gaston Berger",
    degree: "Licence — MIAGE",
    dates: "2023 — 2024",
  },
  {
    school: "Lycée Demba Diop",
    degree: "Baccalauréat Scientifique",
    dates: "2015 — 2020",
  },
  {
    school: "CES 2 Mbour",
    degree: "BFEM (Brevet de Fin d'Études Moyennes)",
    dates: "2011 — 2015",
  },
];

const EducationSection = () => (
  <section id="education" className="relative isolate overflow-hidden bg-bg px-6 py-24 md:py-36">
    <div className="mx-auto max-w-5xl">
      <Chapitre numero="05" titre="Formation" />

      <h2 data-split className="mb-12 text-fluid-4 text-ink md:mb-16">
        Parcours <span className="font-display italic text-accent">académique</span>.
      </h2>

      <div>
        {education.map((e) => (
          <div key={e.school + e.degree} className="relative grid grid-cols-12 gap-4 py-6 md:py-8">
            <span data-trait aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-line" />
            <p data-reveal className="col-span-12 text-sm tracking-wider text-faint md:col-span-3">
              {e.dates}
            </p>
            <div data-reveal className="col-span-12 md:col-span-9">
              <h3 className="mb-1 text-fluid-2 tracking-tight text-ink">{e.school}</h3>
              <p className="text-sm text-muted md:text-base">{e.degree}</p>
            </div>
          </div>
        ))}
        <span data-trait aria-hidden="true" className="block h-px bg-line" />
      </div>
    </div>
  </section>
);

export default EducationSection;
