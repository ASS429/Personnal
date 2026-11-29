/**
 * Repère de chapitre, comme un intertitre de film : numéro, filet doré, nom de la section.
 * Le même numéro, géant et détouré, flotte derrière le titre (la section doit être `isolate`).
 */
const Chapitre = ({ numero, titre }: { numero: string; titre: string }) => (
  <>
    {/*
      Frère du repère et non enfant : la transformation que GSAP laisse sur le
      repère l'aurait fait passer devant le titre. Sans top ni left, il reste à
      sa place dans le flux.
    */}
    <span
      aria-hidden="true"
      data-parallax="0.35"
      className="numero-geant pointer-events-none absolute -z-10 -ml-[0.06em] -mt-[0.3em] select-none font-display font-semibold"
    >
      {numero}
    </span>
    <p
      data-reveal
      className="mb-8 flex items-center gap-4 text-fluid--1 font-semibold uppercase tracking-[0.22em] text-accent md:mb-10"
    >
      <span className="tabular-nums">{numero}</span>
      <span data-trait aria-hidden="true" className="h-px w-12 bg-accent" />
      <span className="text-muted">{titre}</span>
    </p>
  </>
);

export default Chapitre;
