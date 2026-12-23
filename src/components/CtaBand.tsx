import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/fluxurious';
import { Reveal } from './Reveal';

interface CtaBandProps {
  eyebrow: string;
  heading: string;
  description: string;
  primaryLabel?: string;
  onOpenBrief: (service?: string) => void;
}

export function CtaBand({
  eyebrow,
  heading,
  description,
  primaryLabel = 'Start a Project',
  onOpenBrief,
}: CtaBandProps) {
  return (
    <section className="dark-band bg-obsidian text-ink-on-dark editorial-grid-dark border-t border-line-dark">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:items-end">
          <div className="lg:col-span-8 space-y-5">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-accent-bright">
              {eyebrow}
            </p>
            <h2 className="text-[clamp(2.1rem,4.8vw,4rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              {heading}
            </h2>
            <p className="text-[1.05rem] leading-[1.65] text-ink-on-dark-muted max-w-[54ch]">
              {description}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <button
              type="button"
              onClick={() => onOpenBrief()}
              className="w-full sm:w-auto lg:w-full max-w-[300px] inline-flex items-center justify-center gap-2 bg-paper text-obsidian px-6 py-4 text-[0.95rem] font-semibold transition-colors hover:bg-accent-bright active:scale-[0.98] cursor-pointer"
            >
              <span>{primaryLabel}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={STUDIO_CONTACT.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto lg:w-full max-w-[300px] inline-flex items-center justify-center gap-2 border border-line-dark px-6 py-4 text-[0.95rem] font-medium text-ink-on-dark transition-colors hover:border-accent-bright hover:text-accent-bright"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
