import { useEffect, useId, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Mail, MessageCircle, X } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/fluxurious';
import { STUDIO_EASE } from './Reveal';

const PROJECT_TYPES = [
  'Web Development',
  'Web Design',
  'Mobile App Development',
  'Full Stack Development',
  'UI/UX Design',
  'AI Agents & Smart Chatbots',
  'Consultation',
  'Other',
];

interface ProjectBriefModalProps {
  open: boolean;
  initialService?: string;
  onClose: () => void;
}

export function ProjectBriefModal({
  open,
  initialService,
  onClose,
}: ProjectBriefModalProps) {
  const titleId = useId();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [projectType, setProjectType] = useState(initialService || PROJECT_TYPES[0]);
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setProjectType(
        initialService && PROJECT_TYPES.includes(initialService)
          ? initialService
          : initialService
            ? initialService
            : PROJECT_TYPES[0],
      );
      setSubmitted(false);
    }
  }, [open, initialService]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const mailtoLink = `mailto:${STUDIO_CONTACT.email}?subject=${encodeURIComponent(
    `Project Inquiry: ${projectType} — ${name || 'New Brief'}`,
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nCompany: ${company || 'N/A'}\nProject Type: ${projectType}\n\nProject Details:\n${details}`,
  )}`;

  const whatsappSummary = `https://wa.me/918591903004?text=${encodeURIComponent(
    `Hi Fluxurious Tech, I'm ${name || 'interested in starting a project'} (${projectType}). ${details}`,
  )}`;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <motion.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-obsidian/70 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.div
            key="modal-panel"
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.3, ease: STUDIO_EASE }}
            className="relative w-full max-w-[640px] max-h-[90dvh] overflow-y-auto bg-paper text-ink border border-line-strong"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 bg-paper border-b border-line px-6 sm:px-8 py-5 flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-accent">
                  Start a Conversation
                </p>
                <h2
                  id={titleId}
                  className="text-[1.5rem] sm:text-[1.75rem] font-semibold tracking-[-0.025em] leading-tight mt-1"
                >
                  Tell us about your build
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project inquiry dialog"
                className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center border border-line hover:border-ink transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 sm:px-8 py-7">
              {submitted ? (
                <div className="space-y-6 py-4">
                  <div className="flex items-start gap-4 border-l-2 border-accent pl-5">
                    <CheckCircle2
                      className="w-6 h-6 text-accent shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-[1.25rem] font-semibold tracking-[-0.02em]">
                        Brief prepared for Fluxurious Tech
                      </h3>
                      <p className="text-[0.95rem] text-ink-secondary mt-1.5 leading-relaxed">
                        Send your inquiry directly via email or WhatsApp below so
                        it reaches our studio team in {STUDIO_CONTACT.location}.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href={mailtoLink}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-obsidian text-ink-on-dark px-5 py-3.5 text-[0.92rem] font-medium hover:bg-accent transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Send via Email</span>
                    </a>
                    <a
                      href={whatsappSummary}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 border border-ink px-5 py-3.5 text-[0.92rem] font-medium text-ink hover:bg-tint transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                  </div>

                  <div className="pt-2 flex items-center justify-between border-t border-line">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="font-mono text-[0.75rem] uppercase tracking-[0.08em] text-ink-muted hover:text-ink cursor-pointer"
                    >
                      Edit brief
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="font-mono text-[0.75rem] uppercase tracking-[0.08em] text-accent hover:text-ink cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="brief-name"
                        className="block font-mono text-[0.7rem] uppercase tracking-[0.08em] text-ink-secondary mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="brief-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full bg-surface border border-line-strong px-3.5 py-2.5 text-[0.95rem] text-ink placeholder:text-ink-muted/70 focus:border-accent"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="brief-email"
                        className="block font-mono text-[0.7rem] uppercase tracking-[0.08em] text-ink-secondary mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="brief-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full bg-surface border border-line-strong px-3.5 py-2.5 text-[0.95rem] text-ink placeholder:text-ink-muted/70 focus:border-accent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="brief-phone"
                        className="block font-mono text-[0.7rem] uppercase tracking-[0.08em] text-ink-secondary mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="brief-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 00000 00000"
                        className="w-full bg-surface border border-line-strong px-3.5 py-2.5 text-[0.95rem] text-ink placeholder:text-ink-muted/70 focus:border-accent"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="brief-company"
                        className="block font-mono text-[0.7rem] uppercase tracking-[0.08em] text-ink-secondary mb-1.5"
                      >
                        Company Name
                      </label>
                      <input
                        id="brief-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Optional"
                        className="w-full bg-surface border border-line-strong px-3.5 py-2.5 text-[0.95rem] text-ink placeholder:text-ink-muted/70 focus:border-accent"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="brief-type"
                      className="block font-mono text-[0.7rem] uppercase tracking-[0.08em] text-ink-secondary mb-1.5"
                    >
                      Project Type
                    </label>
                    <select
                      id="brief-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full bg-surface border border-line-strong px-3.5 py-2.5 text-[0.95rem] text-ink focus:border-accent"
                    >
                      {!PROJECT_TYPES.includes(projectType) && (
                        <option value={projectType}>{projectType}</option>
                      )}
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="brief-details"
                      className="block font-mono text-[0.7rem] uppercase tracking-[0.08em] text-ink-secondary mb-1.5"
                    >
                      Project Details *
                    </label>
                    <textarea
                      id="brief-details"
                      required
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Share your goals, key features, and target launch window."
                      className="w-full bg-surface border border-line-strong px-3.5 py-2.5 text-[0.95rem] text-ink placeholder:text-ink-muted/70 focus:border-accent resize-y"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <p className="text-[0.8rem] text-ink-muted">
                      Prefer direct chat?{' '}
                      <a
                        href={STUDIO_CONTACT.whatsappHref}
                        target="_blank"
                        rel="noreferrer"
                        className="text-accent underline underline-offset-4 hover:text-accent-hover"
                      >
                        WhatsApp us
                      </a>
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 bg-obsidian text-ink-on-dark px-6 py-3 text-[0.92rem] font-medium hover:bg-accent transition-colors active:scale-[0.98] cursor-pointer"
                    >
                      <span>Prepare Brief</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
