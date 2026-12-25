import { Suspense, lazy, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Minus, Plus } from 'lucide-react';
import {
  DELIVERY_METHOD,
  FAQ_CATEGORIES,
  SERVICE_CATEGORIES,
  SERVICE_FAQS,
  SERVICE_PILLARS,
  SERVICES,
  type FaqCategory,
  type ServiceCategory,
} from '../data/fluxurious';
import { Reveal, STUDIO_EASE } from '../components/Reveal';
import { CtaBand } from '../components/CtaBand';
import { OpticalFallback } from '../components/three/SceneShell';
import type { ServiceId } from '../components/three/ServiceArtifactScene';

const ServiceArtifactScene = lazy(() => import('../components/three/ServiceArtifactScene'));

interface ServicesPageProps {
  onOpenBrief: (service?: string) => void;
}

export function ServicesPage({ onOpenBrief }: ServicesPageProps) {
  const { hash } = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('All');
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES[0].id);
  const [faqCategory, setFaqCategory] = useState<FaqCategory>('All');
  const [openFaqId, setOpenFaqId] = useState<string>(SERVICE_FAQS[0].id);

  // Deep-link support from footer solution links (e.g. /services#ui-ux-design)
  useEffect(() => {
    if (!hash) return;
    const targetId = hash.slice(1);
    const matched = SERVICES.find((s) => s.id === targetId);
    if (matched) {
      setSelectedCategory('All');
      setActiveServiceId(matched.id);
      requestAnimationFrame(() => {
        document.getElementById('spatial-stage')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, [hash]);

  const filteredServices =
    selectedCategory === 'All'
      ? SERVICES
      : SERVICES.filter((service) => service.category === selectedCategory);

  const activeService =
    SERVICES.find((s) => s.id === activeServiceId) ?? filteredServices[0] ?? SERVICES[0];

  const filteredFaqs =
    faqCategory === 'All'
      ? SERVICE_FAQS
      : SERVICE_FAQS.filter((faq) => faq.category === faqCategory);

  const categoryCount = (category: ServiceCategory) =>
    category === 'All'
      ? SERVICES.length
      : SERVICES.filter((s) => s.category === category).length;

  return (
    <div className="bg-void text-ink">
      {/* ─── 1. PAGE MASTHEAD ─── */}
      <section className="relative spatial-grid border-b border-line overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 spatial-vignette opacity-70"
        />
        <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 pt-14 pb-16 sm:pt-20 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:items-end">
            <div className="lg:col-span-8 space-y-5">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: STUDIO_EASE }}
                className="inline-flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-mint"
              >
                <span className="w-7 h-[1.5px] bg-mint inline-block" aria-hidden="true" />
                Spatial Capabilities &amp; Specs
              </motion.p>

              <motion.h1
                id="main-heading"
                tabIndex={-1}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05, ease: STUDIO_EASE }}
                className="text-[clamp(2.6rem,5.6vw,4.9rem)] font-semibold leading-[0.98] tracking-[-0.04em] outline-none"
              >
                Everything You Need to Launch
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.14, ease: STUDIO_EASE }}
                className="text-[1.08rem] leading-[1.65] text-ink-secondary max-w-[54ch]"
              >
                Select or hover any engineering discipline below to inspect its
                interactive 3D spatial representation, tech stack, deliverables,
                and 5-step sprint workflow.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: STUDIO_EASE }}
              className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end"
            >
              <button
                type="button"
                onClick={() => onOpenBrief()}
                className="w-full sm:w-auto lg:w-full max-w-[280px] inline-flex items-center justify-center gap-2 bg-ink text-void px-6 py-4 text-[0.95rem] font-semibold hover:bg-mint transition-colors active:scale-[0.98] cursor-pointer"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href="#spatial-stage"
                className="w-full sm:w-auto lg:w-full max-w-[280px] inline-flex items-center justify-center gap-2 border border-line-strong px-6 py-4 text-[0.95rem] font-medium text-ink hover:border-iris hover:text-iris transition-colors"
              >
                <span>Inspect 8 Disciplines</span>
              </a>
            </motion.div>
          </div>

          <div className="mt-14 pt-8 border-t border-line grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICE_PILLARS.map((pillar) => (
              <div key={pillar.index} className="space-y-2">
                <span className="font-mono text-[0.7rem] text-iris tabular-nums">
                  {pillar.index}
                </span>
                <h2 className="text-[1.08rem] font-semibold tracking-[-0.015em] text-ink">
                  {pillar.title}
                </h2>
                <p className="text-[0.88rem] leading-[1.55] text-ink-secondary">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 2. SPATIAL SPLIT STAGE (8 BESPOKE 3D ARTIFACTS) ─── */}
      <section id="spatial-stage" className="border-b border-line bg-void scroll-mt-[74px]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          {/* Category Filter Strip */}
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex items-center gap-1 overflow-x-auto no-scrollbar border-b border-line mb-12"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    const nextList =
                      category === 'All'
                        ? SERVICES
                        : SERVICES.filter((s) => s.category === category);
                    if (nextList.length > 0 && !nextList.some((s) => s.id === activeServiceId)) {
                      setActiveServiceId(nextList[0].id);
                    }
                  }}
                  className={`relative shrink-0 inline-flex items-center gap-2 px-4 py-3.5 text-[0.9rem] font-medium transition-colors cursor-pointer ${
                    active ? 'text-ink' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <span>{category}</span>
                  <span className="font-mono text-[0.68rem] tabular-nums opacity-70">
                    {categoryCount(category)}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="services-filter-line"
                      transition={{ duration: 0.3, ease: STUDIO_EASE }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-mint"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Split-Screen Editorial Index + Sticky 3D Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Interactive Index */}
            <div className="lg:col-span-5 border-t border-line divide-y divide-line">
              {filteredServices.map((service) => {
                const isActive = activeService.id === service.id;
                return (
                  <button
                    key={service.id}
                    id={service.id}
                    type="button"
                    aria-pressed={isActive}
                    onMouseEnter={() => setActiveServiceId(service.id)}
                    onFocus={() => setActiveServiceId(service.id)}
                    onClick={() => setActiveServiceId(service.id)}
                    className={`w-full text-left px-4 py-5 flex items-center justify-between gap-4 transition-all cursor-pointer scroll-mt-[100px] ${
                      isActive
                        ? 'bg-panel border-l-2 border-l-mint'
                        : 'bg-transparent hover:bg-stage border-l-2 border-l-transparent'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-mono text-[0.74rem] tabular-nums shrink-0 ${
                          isActive ? 'text-mint' : 'text-iris'
                        }`}
                      >
                        {service.index}
                      </span>
                      <div className="min-w-0">
                        <span className="block font-[family-name:var(--font-display)] text-[1.18rem] sm:text-[1.3rem] font-semibold tracking-[-0.02em] text-ink truncate">
                          {service.name}
                        </span>
                        <span className="block font-mono text-[0.68rem] uppercase tracking-[0.06em] text-ink-muted mt-1">
                          {service.category} · {service.timeline}
                        </span>
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isActive ? 'text-mint translate-x-0.5' : 'text-ink-muted'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Sticky Spatial Detail Panel */}
            <div className="lg:col-span-7 lg:sticky lg:top-[96px] space-y-6">
              <Suspense
                fallback={
                  <div className="optical-frame h-[300px] bg-stage flex items-center justify-center">
                    <OpticalFallback accentColor="#B87CFF" label="Loading 3D Artifact" />
                  </div>
                }
              >
                <ServiceArtifactScene
                  serviceId={activeService.id as ServiceId}
                  label={activeService.name}
                />
              </Suspense>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: STUDIO_EASE }}
                  className="optical-frame bg-stage p-6 sm:p-8 space-y-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[0.72rem] text-mint tabular-nums">
                        {activeService.index}
                      </span>
                      <span className="font-mono text-[0.66rem] uppercase tracking-[0.08em] border border-line px-2.5 py-1 text-iris">
                        {activeService.tag}
                      </span>
                    </div>
                    <span className="font-mono text-[0.74rem] text-ink-muted">
                      Sprint: {activeService.timeline}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-[1.65rem] sm:text-[1.95rem] font-semibold tracking-[-0.025em] text-ink">
                      {activeService.name}
                    </h2>
                    <p className="mt-3 text-[0.98rem] leading-[1.68] text-ink-secondary">
                      {activeService.summary}
                    </p>
                  </div>

                  <div className="border-l-2 border-mint pl-4">
                    <p className="font-mono text-[0.66rem] uppercase tracking-[0.08em] text-mint">
                      Business Outcome
                    </p>
                    <p className="text-[0.93rem] leading-[1.6] text-ink mt-1">
                      {activeService.outcome}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
                    <div>
                      <p className="font-mono text-[0.66rem] uppercase tracking-[0.08em] text-ink-muted mb-2">
                        Defined Deliverable
                      </p>
                      <p className="text-[0.92rem] font-medium text-ink leading-relaxed">
                        {activeService.deliverable}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[0.66rem] uppercase tracking-[0.08em] text-ink-muted mb-2">
                        Core Stack
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {activeService.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[0.68rem] bg-panel border border-line px-2.5 py-1 text-ink-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="font-mono text-[0.66rem] uppercase tracking-[0.08em] text-ink-muted mb-3">
                      Sprint Workflow (5 Steps)
                    </p>
                    <ol className="divide-y divide-line border-t border-b border-line">
                      {activeService.workflow.map((step, i) => (
                        <li
                          key={step}
                          className="py-2.5 flex items-baseline gap-4 text-[0.9rem]"
                        >
                          <span className="font-mono text-[0.68rem] text-iris tabular-nums">
                            0{i + 1}
                          </span>
                          <span className="text-ink">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Authentic Reference Preview */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center pt-2 border-t border-line">
                    <div
                      className={`sm:col-span-5 border border-line overflow-hidden flex items-center justify-center bg-void ${
                        activeService.previewKind === 'mobile'
                          ? 'aspect-[4/3] p-3'
                          : 'aspect-[16/10] p-1.5'
                      }`}
                    >
                      {activeService.previewKind === 'mobile' ? (
                        <img
                          src={activeService.previewImage}
                          alt={activeService.previewAlt}
                          loading="lazy"
                          className="h-[92%] w-auto object-contain"
                        />
                      ) : (
                        <img
                          src={activeService.previewImage}
                          alt={activeService.previewAlt}
                          loading="lazy"
                          className="w-full h-full object-contain"
                        />
                      )}
                    </div>
                    <div className="sm:col-span-7 flex flex-col gap-3">
                      <p className="font-mono text-[0.66rem] uppercase tracking-[0.08em] text-ink-muted">
                        Shipped Reference: {activeService.previewAlt}
                      </p>
                      <button
                        type="button"
                        onClick={() => onOpenBrief(activeService.name)}
                        className="inline-flex items-center justify-center gap-2 bg-ink text-void px-6 py-3.5 text-[0.9rem] font-semibold hover:bg-mint transition-colors active:scale-[0.98] cursor-pointer self-start"
                      >
                        <span>Start This Project</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. SPRINT TIERS ─── */}
      <section className="bg-stage border-b border-line">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-end mb-14">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-mint">
                Transparent Sprint Models
              </p>
              <h2 className="text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.03em]">
                Scoped upfront. Zero hidden fees.
              </h2>
            </div>
            <p className="lg:col-span-5 text-[0.96rem] leading-[1.65] text-ink-secondary">
              Indicative guidance published in Fluxurious Tech&apos;s services
              FAQ. Final scope and fixed milestones are locked before kickoff.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-l border-line">
            {[
              {
                label: 'Starter Sprint',
                price: 'From $2,499',
                turnaround: '3–7 Days',
                summary:
                  'Rapid web MVPs, UI/UX prototypes, or focused single-service launch sprints.',
                features: [
                  'Fixed-scope deliverables',
                  'Figma source or clean repo',
                  'Direct senior engineer access',
                ],
              },
              {
                label: 'Pro Full-Stack',
                price: '$4,999',
                turnaround: '2–3 Weeks',
                summary:
                  'Complete web platforms integrating frontend, backend APIs, database, and live deployment.',
                features: [
                  'End-to-end architecture & UI',
                  'API, database & CI/CD setup',
                  '100% IP & admin handover',
                ],
                featured: true,
              },
              {
                label: 'Combined Bundle',
                price: 'Custom Scope',
                turnaround: 'Save up to 20%',
                summary:
                  'Multi-service engagements pairing web, mobile, AI agents, or growth under one unified architecture.',
                features: [
                  'Multi-service bundle savings',
                  'Synchronized release cycles',
                  'Unified lead communication',
                ],
              },
            ].map((tier) => (
              <div
                key={tier.label}
                className={`border-r border-b border-line p-7 sm:p-9 flex flex-col justify-between gap-8 ${
                  tier.featured ? 'bg-panel-elevated' : 'bg-void/60'
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-iris">
                      {tier.label}
                    </p>
                    <span className="font-mono text-[0.68rem] text-ink-muted">
                      {tier.turnaround}
                    </span>
                  </div>
                  <p className="font-[family-name:var(--font-display)] text-[2.2rem] font-semibold tracking-[-0.03em] text-ink tabular-nums">
                    {tier.price}
                  </p>
                  <p className="text-[0.94rem] leading-[1.6] text-ink-secondary">
                    {tier.summary}
                  </p>
                  <ul className="space-y-2.5 pt-3 border-t border-line">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2.5 text-[0.88rem] text-ink"
                      >
                        <Check className="w-4 h-4 text-mint shrink-0" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenBrief(tier.label)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-[0.9rem] font-semibold transition-colors cursor-pointer ${
                    tier.featured
                      ? 'bg-ink text-void hover:bg-mint'
                      : 'border border-line-strong text-ink hover:border-iris hover:text-iris'
                  }`}
                >
                  <span>Request {tier.label}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. 5-STEP RAPID DELIVERY METHOD ─── */}
      <section className="border-b border-line bg-void spatial-grid">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
          <Reveal className="space-y-4 mb-14">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-iris">
              How We Execute
            </p>
            <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
              Our 5-Step Rapid Delivery Method
            </h2>
          </Reveal>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-line">
            {DELIVERY_METHOD.map((phase, idx) => (
              <Reveal
                key={phase.step}
                delay={idx * 0.04}
                className="border-r border-b border-line bg-void/90 p-6 sm:p-7 flex flex-col gap-4"
              >
                <span className="font-mono text-[0.76rem] font-medium text-mint tabular-nums">
                  {phase.step}
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-[1.15rem] font-semibold tracking-[-0.015em] text-ink">
                  {phase.title}
                </h3>
                <p className="text-[0.88rem] leading-[1.6] text-ink-secondary">
                  {phase.description}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ─── 5. FAQ LEDGER ─── */}
      <section className="bg-void">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4 space-y-5">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-mint">
                Frequently Asked Questions
              </p>
              <h2 className="text-[clamp(1.9rem,3.4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
                Clear answers before we start
              </h2>
              <p className="text-[0.95rem] leading-[1.65] text-ink-secondary">
                Filter by topic to confirm delivery timelines, code ownership,
                tech stack, and sprint pricing.
              </p>

              <div
                role="tablist"
                aria-label="Filter FAQs by category"
                className="flex flex-wrap gap-2 pt-2"
              >
                {FAQ_CATEGORIES.map((category) => {
                  const active = faqCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFaqCategory(category)}
                      className={`px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.06em] border transition-colors cursor-pointer ${
                        active
                          ? 'bg-ink text-void border-ink'
                          : 'bg-transparent text-ink-secondary border-line hover:border-iris'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-8 border-t border-line divide-y divide-line">
              {filteredFaqs.map((faq) => {
                const open = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <h3 className="m-0">
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={`faq-answer-${faq.id}`}
                        onClick={() => setOpenFaqId(open ? '' : faq.id)}
                        className="w-full py-5 sm:py-6 flex items-start justify-between gap-6 text-left cursor-pointer group"
                      >
                        <span className="font-[family-name:var(--font-display)] text-[1.1rem] sm:text-[1.2rem] font-medium tracking-[-0.015em] text-ink group-hover:text-mint transition-colors">
                          {faq.question}
                        </span>
                        <span
                          className="shrink-0 mt-1 text-ink-muted group-hover:text-mint transition-colors"
                          aria-hidden="true"
                        >
                          {open ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        </span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          id={`faq-answer-${faq.id}`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: STUDIO_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-8 text-[0.95rem] leading-[1.7] text-ink-secondary">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Still have questions?"
        heading="Speak directly with our technical team."
        description="Book a discovery call or message us on WhatsApp to scope your sprint, clarify timelines, and review the right architecture for your product."
        primaryLabel="Book Discovery Call"
        onOpenBrief={onOpenBrief}
      />
    </div>
  );
}
