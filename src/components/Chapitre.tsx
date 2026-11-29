/** Repère de chapitre, comme un intertitre de film : numéro, filet doré, nom de la section. */
const Chapitre = ({ numero, titre }: { numero: string; titre: string }) => (
  <p
    data-reveal
    className="mb-8 flex items-center gap-4 text-fluid--1 font-semibold uppercase tracking-[0.22em] text-accent md:mb-10"
  >
    <span className="tabular-nums">{numero}</span>
    <span data-trait aria-hidden="true" className="h-px w-12 bg-accent" />
    <span className="text-muted">{titre}</span>
  </p>
);

export default Chapitre;
