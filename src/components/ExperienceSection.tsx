import Chapitre from "@/components/Chapitre";

const PRESTATIONS = [
  {
    client: "Africa Connection Tours",
    secteur: "Agence de voyages, Dakar",
    periode: "Mai — juillet 2026",
    description:
      "Site multilingue et back-office sur mesure pour un tour-opérateur fondé en 1996 : catalogue de circuits, demandes de devis, espace d'administration. Cadrage, conception, développement et mise en production sur le domaine du client. Livré dans les délais et réceptionné.",
    lien: "https://act-senegal.com",
  },
  {
    client: "Lartiska",
    secteur: "Maître artisan, finitions de luxe",
    periode: "Mai — août 2026",
    description:
      "Site vitrine pour un artisan spécialisé en peinture artistique, fresques murales, carrelage et résine époxy : présentation des réalisations et prise de contact. Conception et développement.",
    lien: "https://lartiska.onrender.com/",
  },
];

const ExperienceSection = () => (
  <section id="experience" className="relative isolate overflow-hidden bg-bg px-6 py-24 md:py-36">
    <div className="mx-auto max-w-5xl">
      <Chapitre numero="03" titre="Expérience" />

      <h2 data-split="lettres" className="mb-5 text-fluid-4 text-ink">
        Développeur web <span className="font-display italic text-accent">freelance</span>.
      </h2>

      <p data-split className="mb-12 max-w-measure text-fluid-1 leading-relaxed text-muted md:mb-16">
        Deux prestations livrées pour des clients réels, menées en parallèle du Master MIAGE, de la
        prise de besoin jusqu'à la mise en ligne.
      </p>

      {/* Frise : la ligne se remplit d'or au défilement, chaque étape s'allume quand on l'atteint. */}
      <div data-frise className="relative pl-7 md:pl-10">
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-line">
          <span data-frise-rempli className="absolute inset-0 origin-top bg-accent" />
        </span>
        {PRESTATIONS.map((p) => (
          <article key={p.client} className="relative grid grid-cols-12 gap-x-4 gap-y-2 py-7 md:py-9">
            <span data-frise-point aria-hidden="true" className="frise-point -left-7 top-9 md:-left-10 md:top-11" />
            <span data-trait aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-line" />
            <p data-reveal className="col-span-12 text-fluid--1 font-medium text-faint md:col-span-3">
              {p.periode}
            </p>
            <div data-reveal className="col-span-12 md:col-span-9">
              <h3 className="text-fluid-2 text-ink">{p.client}</h3>
              <p className="mb-3 text-fluid--1 font-medium text-accent">{p.secteur}</p>
              <p className="max-w-measure text-fluid-0 leading-relaxed text-muted">{p.description}</p>
              <a
                href={p.lien}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 items-center text-fluid--1 font-medium text-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink"
              >
                {p.lien.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              </a>
            </div>
          </article>
        ))}
        <span data-trait aria-hidden="true" className="block h-px bg-line" />
      </div>

      <p data-reveal className="mt-10 max-w-measure text-fluid-0 leading-relaxed text-muted">
        À côté de ces prestations, je développe mes propres produits : Campus Crush, mon SaaS ;
        SamaCommerce, issu de mon mémoire de Master et appelé à devenir un SaaS ; SamayTontines. Je
        mène aussi PasseTemps en binôme avec un juriste.
      </p>
    </div>
  </section>
);

export default ExperienceSection;
