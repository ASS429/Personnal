import Chapitre from "@/components/Chapitre";

const REPERES = [
  { valeur: "2", compte: true, libelle: "prestations livrées pour des clients" },
  { valeur: "6", compte: true, libelle: "projets, dont cinq en ligne" },
  { valeur: "M2", compte: false, libelle: "Master MIAGE en cours à l'UGB" },
  { valeur: "3", compte: true, libelle: "langues : français, wolof, anglais" },
];

const AboutSection = () => (
  <section id="about" className="relative isolate overflow-hidden bg-bg px-6 pb-16 pt-12 md:pb-24 md:pt-16">
    <div aria-hidden="true" data-parallax="0.25" className="lueur lueur-or -right-[20vmax] top-0" />
    <div className="mx-auto max-w-6xl">
      <Chapitre numero="01" titre="À propos" />

      <h2 data-scrub-words className="max-w-[20ch] text-fluid-5 leading-[1.05] text-ink">
        Créer des <em className="font-display italic text-accent">outils numériques</em> pour
        émanciper les <em className="font-display italic text-accent">entreprises</em> et les esprits
        africains.
      </h2>

      <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-16">
        <p data-reveal className="text-fluid-1 leading-relaxed text-muted md:col-span-7">
          Étudiant sénégalais en systèmes d'information de gestion à l'Université Gaston Berger de
          Saint-Louis, passionné par la technologie, l'innovation et l'entrepreneuriat. Diplômé du
          Lycée Demba Diop de Mbour avec un baccalauréat scientifique, spécialisé en Méthodes
          Informatiques Appliquées à la Gestion des Entreprises (MIAGE). Je développe des
          applications et des solutions numériques conçues pour faciliter la gestion des entreprises
          et des petites activités commerciales. Créatif et ambitieux, je mène également des projets
          entrepreneuriaux, notamment dans l'agriculture et les services numériques. Mon objectif :
          mettre la technologie au service du développement économique et de l'innovation en
          Afrique.
        </p>

        <dl className="grid grid-cols-2 content-start gap-x-6 gap-y-10 md:col-span-5">
          {REPERES.map((r) => (
            <div key={r.libelle} data-reveal>
              <span data-trait aria-hidden="true" className="mb-4 block h-px bg-line" />
              <dt className="sr-only">{r.libelle}</dt>
              <dd>
                <span
                  {...(r.compte ? { "data-compte": "" } : {})}
                  className="block font-display text-fluid-4 font-semibold leading-none text-ink"
                >
                  {r.valeur}
                </span>
                <span aria-hidden="true" className="mt-3 block text-fluid--1 leading-snug text-muted">
                  {r.libelle}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default AboutSection;
