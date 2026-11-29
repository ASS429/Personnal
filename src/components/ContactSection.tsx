import { ArrowUpRight, FileText, Mail } from "lucide-react";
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

      <h2 data-split className="text-5xl leading-[1.05] tracking-tight text-ink md:text-7xl lg:text-8xl">
        Construisons <span className="font-display italic text-accent">quelque chose</span> ensemble.
      </h2>

      <a
        data-reveal
        href={`mailto:${EMAIL}`}
        className="panel flex items-center gap-3 rounded-full py-2 pl-6 pr-2 transition-transform duration-300 ease-out-quint hover:scale-[1.03]"
      >
        <Mail size={18} className="text-muted" />
        <span className="text-sm text-ink md:text-base">{EMAIL}</span>
        <span className="rounded-full bg-accent p-2.5 text-accent-ink">
          <ArrowUpRight size={16} />
        </span>
      </a>

      <div data-reveal className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
        <a
          href="https://wa.me/221781571009"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 text-fluid--1 font-medium text-muted transition-colors hover:text-ink"
        >
          <WhatsAppIcon size={16} /> WhatsApp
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

      <p className="pt-16 text-xs uppercase tracking-widest text-faint">
        © {new Date().getFullYear()} Arfang Souleymane Sané
      </p>
    </div>
  </section>
);

export default ContactSection;
