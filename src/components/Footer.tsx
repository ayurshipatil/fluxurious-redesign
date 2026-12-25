import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { STUDIO_CONTACT } from '../data/fluxurious';

interface FooterProps {
  onOpenBrief: (service?: string) => void;
}

const SOLUTION_LINKS = [
  'UI/UX Design',
  'Frontend Development',
  'Backend & Database Systems',
  'Mobile App Development',
  'Full Stack & Cloud Deployment',
  'AI Agents & Smart Chatbots',
];

export function Footer({ onOpenBrief }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-void text-ink border-t border-line">
      {/* Top Status Strip */}
      <div className="border-b border-line">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="inline-flex items-center gap-2.5 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-ink">
            <span
              className="status-dot w-2 h-2 rounded-full bg-mint shrink-0"
              aria-hidden="true"
            />
            <span>{STUDIO_CONTACT.availability}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.875rem]">
            <a
              href={STUDIO_CONTACT.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-mint hover:text-ink transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Direct</span>
            </a>
            <a
              href={`mailto:${STUDIO_CONTACT.email}`}
              className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-ink transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{STUDIO_CONTACT.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" aria-label="Fluxurious Tech — Home" className="inline-block">
              <BrandMark />
            </Link>
            <p className="text-[0.95rem] leading-[1.65] text-ink-secondary max-w-[34ch]">
              Custom digital products and high-performance MVPs, designed with
              serious intent and delivered in structured 4-week sprints.
            </p>
            <p className="inline-block border border-line px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-ink-secondary">
              Direct Founder &amp; Senior Engineer Access
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink-muted mb-5">
              Pages
            </h2>
            <ul className="space-y-3 text-[0.92rem]">
              <li>
                <Link to="/" className="text-ink hover:text-mint transition-colors">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-ink hover:text-mint transition-colors">
                  Services &amp; Process
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-ink hover:text-mint transition-colors">
                  About Our Studio
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenBrief()}
                  className="inline-flex items-center gap-1 text-iris hover:text-ink transition-colors cursor-pointer"
                >
                  <span>Schedule a Briefing</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </li>
            </ul>
          </div>

          {/* Solutions Column */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink-muted mb-5">
              Solutions
            </h2>
            <ul className="space-y-3 text-[0.92rem]">
              {SOLUTION_LINKS.map((item) => (
                <li key={item}>
                  <Link
                    to={`/services#${item.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    className="text-ink-secondary hover:text-ink transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Standards Column */}
          <div className="lg:col-span-3 space-y-5">
            <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink-muted">
              Studio Standards
            </h2>
            <div className="space-y-4 border-l border-line pl-4">
              <div>
                <p className="text-[0.9rem] font-medium text-ink">100% IP Ownership</p>
                <p className="text-[0.82rem] text-ink-secondary mt-0.5">
                  Full code repository &amp; Figma source handover
                </p>
              </div>
              <div>
                <p className="text-[0.9rem] font-medium text-ink">4-Week Production Handover</p>
                <p className="text-[0.82rem] text-ink-secondary mt-0.5">
                  From kickoff to live verified deployment
                </p>
              </div>
            </div>

            <div className="pt-2 space-y-2 text-[0.85rem] text-ink-secondary">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-iris shrink-0" aria-hidden="true" />
                <span>{STUDIO_CONTACT.location}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-iris shrink-0" aria-hidden="true" />
                <a
                  href={STUDIO_CONTACT.phoneHref}
                  className="hover:text-ink transition-colors tabular-nums"
                >
                  {STUDIO_CONTACT.phoneDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-line">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[0.8rem] text-ink-muted">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
            <p>© 2026 Fluxurious Tech. All rights reserved.</p>
            <p className="font-mono text-[0.7rem] tracking-[0.04em]">
              Engineered in Mumbai, India · {STUDIO_CONTACT.timezone}
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 self-start sm:self-auto font-mono text-[0.7rem] uppercase tracking-[0.08em] text-ink hover:text-mint transition-colors cursor-pointer py-1"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
