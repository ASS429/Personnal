import { ArrowUp, ArrowUpRight, FileText } from "lucide-react";
import GmailIcon from "@/components/GmailIcon";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const EMAIL = "sanarfang429@gmail.com";

const ContactSection = () => (
  <section
    id="contact"
    className="relative overflow-hidden bg-bg px-6 pb-16 pt-28 md:pb-20 md:pt-40"
  >
    <div aria-hidden="true" className="contact-lueur pointer-events-none absolute inset-0" />

    <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-10 text-center">
      <p
        data-reveal
        className="flex items-center gap-4 text-fluid--1 font-semibold uppercase tracking-[0.22em] text-accent"
      >
        <span className="tabular-nums">07</span>
        <span aria-hidden="true" className="h-px w-12 bg-accent" />
        <span className="text-muted">Contact</span>
      </p>

      <h2 data-split="lettres" className="text-5xl leading-[1.05] tracking-tight text-ink md:text-7xl lg:text-8xl">
        Construisons <span className="font-display italic text-accent">quelque chose</span> ensemble.
      </h2>

      {/* L'enveloppe porte l'apparition, le lien porte l'aimant : deux transformations séparées. */}
      <div data-reveal>
        <a
          href={`mailto:${EMAIL}`}
          data-magnetique
          className="faisceau flex items-center gap-3 rounded-full py-2 pl-6 pr-2 shadow-[var(--shadow)]"
        >
          <GmailIcon size={20} />
          <span className="text-sm font-medium text-ink md:text-base">{EMAIL}</span>
          <span className="rounded-full bg-accent p-2.5 text-accent-ink">
            <ArrowUpRight size={16} />
          </span>
        </a>
      </div>

      <div data-reveal className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
        <a
          href="https://wa.me/221781571009"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp inline-flex min-h-11 items-center gap-2.5 rounded-full px-5 text-fluid--1 font-semibold"
        >
          <WhatsAppIcon size={18} /> Écrire sur WhatsApp
        </a>
        <a
          href="/cv"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 text-fluid--1 font-medium text-muted transition-colors hover:text-ink"
        >
          <FileText size={16} /> Mon CV
        </a>
      </div>

      <div className="flex w-full flex-col items-center gap-6 pt-16 sm:flex-row sm:justify-between">
        <p className="text-xs uppercase tracking-widest text-faint">
          © {new Date().getFullYear()} Arfang Souleymane Sané
        </p>
        <a
          href="#top"
          className="haut group inline-flex min-h-11 items-center gap-3 text-xs font-semibold uppercase tracking-widest text-muted transition-colors hover:text-ink"
        >
          Retour en haut
          <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-full border border-line transition-colors group-hover:border-accent">
            <ArrowUp size={15} className="haut-fleche" />
          </span>
        </a>
      </div>
    </div>
  </section>
);

export default ContactSection;
