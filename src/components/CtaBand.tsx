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
    <section className="relative bg-stage text-ink spatial-grid border-t border-line overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 spatial-vignette opacity-80"
      />
      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:items-end">
          <div className="lg:col-span-8 space-y-5">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-mint">
              {eyebrow}
            </p>
            <h2 className="text-[clamp(2.2rem,5vw,4.25rem)] font-semibold leading-[1.0] tracking-[-0.038em]">
              {heading}
            </h2>
            <p className="text-[1.05rem] leading-[1.65] text-ink-secondary max-w-[54ch]">
              {description}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <button
              type="button"
              onClick={() => onOpenBrief()}
              className="liquid-glass-cta rounded-full w-full sm:w-auto lg:w-full max-w-[300px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[0.95rem] font-semibold active:scale-[0.97] cursor-pointer"
            >
              <span>{primaryLabel}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={STUDIO_CONTACT.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="liquid-glass-pill liquid-glass-refract rounded-full w-full sm:w-auto lg:w-full max-w-[300px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[0.95rem] font-medium text-ink transition-colors hover:border-iris hover:text-mint"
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
