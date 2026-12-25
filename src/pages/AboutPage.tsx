import { Suspense, lazy, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  AUDIENCES,
  DELIVERY_METHOD,
  SHOWCASE_GALLERY,
  STUDIO_CONTACT,
  STUDIO_STANDARDS,
  STUDIO_STATS,
} from '../data/fluxurious';
import { Reveal, STUDIO_EASE } from '../components/Reveal';
import { CtaBand } from '../components/CtaBand';
import { OpticalFallback } from '../components/three/SceneShell';

const StudioOrbitScene = lazy(() => import('../components/three/StudioOrbitScene'));
const LiquidBrandMark = lazy(() => import('../components/LiquidBrandMark'));

interface AboutPageProps {
  onOpenBrief: (service?: string) => void;
}

const PHILOSOPHY_PILLARS = [
  {
    index: '01',
    title: 'Serious intent over surface polish',
    body: 'We treat every website, app, and backend system as a real business asset — balancing editorial clarity with maintainable, production-ready engineering.',
  },
  {
    index: '02',
    title: 'Speed without shortcuts',
    body: 'Structured sprints keep momentum high without cutting corners on responsiveness, architecture, testing, or visual craft.',
  },
  {
    index: '03',
    title: 'Clarity before code',
    body: 'Deliverables, tech stacks, and milestones are aligned upfront so your team knows exactly what is being built and handed over.',
  },
  {
    index: '04',
    title: 'Engineered for full ownership',
    body: 'When a sprint ships, the repository, design source files, and deployment privileges belong completely to you.',
  },
];

export function AboutPage({ onOpenBrief }: AboutPageProps) {
  const [activeOrbitStep, setActiveOrbitStep] = useState(0);

  return (
    <div className="bg-void text-ink">
      {/* ─── 1. SPATIAL STUDIO MANIFESTO HERO ─── */}
      <section className="relative spatial-grid border-b border-line overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 spatial-vignette opacity-75"
        />
        <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 pt-14 pb-16 sm:pt-20 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: STUDIO_EASE }}
                className="inline-flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-mint"
              >
                <span className="w-7 h-[1.5px] bg-mint inline-block" aria-hidden="true" />
                About Our Studio · Thane, Mumbai Metro
              </motion.p>

              <motion.h1
                id="main-heading"
                tabIndex={-1}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05, ease: STUDIO_EASE }}
                className="text-[clamp(2.55rem,5.2vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.04em] outline-none"
              >
                A creative tech team building smart digital solutions.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.14, ease: STUDIO_EASE }}
                className="text-[1.06rem] leading-[1.68] text-ink-secondary max-w-[52ch]"
              >
                We design and develop web experiences, mobile applications, and
                scalable backend systems that help businesses grow and ideas
                come to life — delivered in structured sprints with direct
                founder and senior engineer access.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.22, ease: STUDIO_EASE }}
                className="pt-2 flex flex-col sm:flex-row gap-3.5"
              >
                <button
                  type="button"
                  onClick={() => onOpenBrief()}
                  className="liquid-glass-cta rounded-full inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[0.95rem] font-semibold active:scale-[0.97] cursor-pointer"
                >
                  <span>Start Your Project</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <Link
                  to="/services"
                  className="liquid-glass-pill liquid-glass-refract rounded-full inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[0.95rem] font-medium text-ink hover:border-iris hover:text-mint transition-colors"
                >
                  <span>Explore Capabilities</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </motion.div>
            </div>

            {/* Interactive 3D Orbital Studio Environment */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.15, ease: STUDIO_EASE }}
              className="lg:col-span-6 optical-frame bg-stage/75 flex flex-col"
            >
              <div className="px-4 py-2.5 border-b border-line flex items-center justify-between font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ink-muted">
                <span>Spatial Rhythm · 5 Sprint Orbits</span>
                <span className="text-mint tabular-nums">
                  {DELIVERY_METHOD[activeOrbitStep].step} · {DELIVERY_METHOD[activeOrbitStep].title}
                </span>
              </div>

              <div className="h-[340px] sm:h-[400px] w-full">
                <Suspense
                  fallback={<OpticalFallback accentColor="#4FF0B7" label="Loading Studio Orbit" />}
                >
                  <StudioOrbitScene activeStep={activeOrbitStep} />
                </Suspense>
              </div>

              <div
                role="tablist"
                aria-label="Highlight studio sprint orbit"
                className="grid grid-cols-5 border-t border-line divide-x divide-line"
              >
                {DELIVERY_METHOD.map((step, idx) => {
                  const active = activeOrbitStep === idx;
                  return (
                    <button
                      key={step.step}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onMouseEnter={() => setActiveOrbitStep(idx)}
                      onClick={() => setActiveOrbitStep(idx)}
                      className={`py-3 font-mono text-[0.7rem] tabular-nums transition-colors cursor-pointer ${
                        active
                          ? 'bg-panel-elevated text-mint'
                          : 'bg-transparent text-ink-muted hover:text-ink'
                      }`}
                    >
                      {step.step}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── 2. ONE SIGNATURE BRAND INTERACTION (LIQUID METAL WORDMARK) ─── */}
      <section className="bg-void border-b border-line">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
          <Reveal>
            <Suspense
              fallback={
                <div className="optical-frame h-[240px] flex items-center justify-center bg-[#08080D]">
                  <img
                    src="/assets/logo.png"
                    alt="Fluxurious Tech"
                    className="w-full max-w-[380px] h-auto object-contain opacity-90 px-6"
                  />
                </div>
              }
            >
              <LiquidBrandMark />
            </Suspense>
          </Reveal>
        </div>
      </section>

      {/* ─── 3. MONUMENTAL STATS BAND ─── */}
      <section className="bg-stage border-b border-line">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-iris mb-10">
            Studio By the Numbers
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-line">
            {STUDIO_STATS.map((stat, idx) => (
              <Reveal
                key={stat.label}
                delay={idx * 0.05}
                className="border-r border-b border-line bg-void/60 p-7 sm:p-8 flex flex-col justify-between gap-6"
              >
                <p className="font-[family-name:var(--font-display)] text-[clamp(2.4rem,4vw,3.5rem)] font-semibold leading-none tracking-[-0.035em] text-ink tabular-nums">
                  {stat.value}
                </p>
                <div>
                  <p className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-mint">
                    {stat.label}
                  </p>
                  <p className="text-[0.88rem] leading-[1.55] text-ink-secondary mt-2">
                    {stat.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. STUDIO STORY & STANDARDS ─── */}
      <section className="border-b border-line bg-void">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <Reveal className="lg:col-span-5 space-y-5">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-mint">
                How We Operate
              </p>
              <h2 className="text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
                Engineered in Mumbai. Built for direct collaboration.
              </h2>
              <p className="text-[1rem] leading-[1.7] text-ink-secondary">
                Operating from {STUDIO_CONTACT.location} ({STUDIO_CONTACT.timezone}),
                Fluxurious Tech partners directly with startup founders,
                creative agencies, and product-first brands to move ideas from
                brief to live production.
              </p>
              <p className="text-[1rem] leading-[1.7] text-ink-secondary">
                Instead of fragmented handoffs across vendors, design,
                frontend, backend, AI workflows, and deployment run inside one
                cohesive sprint cadence — with every source file and repository
                owned outright by your team.
              </p>
            </Reveal>

            <div className="lg:col-span-7 border-t border-line divide-y divide-line">
              {STUDIO_STANDARDS.map((standard, idx) => (
                <Reveal
                  key={standard.index}
                  delay={idx * 0.05}
                  className="py-7 grid grid-cols-12 gap-4 items-start"
                >
                  <span className="col-span-2 sm:col-span-1 font-mono text-[0.75rem] text-iris tabular-nums pt-1">
                    {standard.index}
                  </span>
                  <div className="col-span-10 sm:col-span-11 space-y-1.5">
                    <h3 className="text-[1.28rem] font-semibold tracking-[-0.02em] text-ink">
                      {standard.title}
                    </h3>
                    <p className="text-[0.95rem] leading-[1.65] text-ink-secondary max-w-[54ch]">
                      {standard.summary}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. WORKING PHILOSOPHY ─── */}
      <section className="border-b border-line bg-stage spatial-grid">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
          <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div className="space-y-3">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-iris">
                Working Philosophy
              </p>
              <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
                Principles behind every sprint
              </h2>
            </div>
            <p className="text-[0.96rem] text-ink-secondary max-w-[42ch]">
              Consistent habits that keep builds predictable, legible, and
              ready to ship without compromises.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-line">
            {PHILOSOPHY_PILLARS.map((pillar, idx) => (
              <Reveal
                key={pillar.index}
                delay={idx * 0.05}
                className="border-r border-b border-line bg-void/85 p-8 sm:p-10 space-y-4"
              >
                <span className="font-mono text-[0.72rem] text-mint tabular-nums">
                  {pillar.index}
                </span>
                <h3 className="text-[1.4rem] font-semibold tracking-[-0.02em] text-ink">
                  {pillar.title}
                </h3>
                <p className="text-[0.96rem] leading-[1.68] text-ink-secondary max-w-[48ch]">
                  {pillar.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. CRAFT ACROSS DISCIPLINES (UNCROPPED GALLERY) ─── */}
      <section className="border-b border-line bg-void">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
          <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="space-y-3">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-mint">
                Craft Across Disciplines
              </p>
              <h2 className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
                Web design &amp; mobile interfaces
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-medium text-[0.92rem] text-ink border-b border-line-strong pb-1 hover:text-iris hover:border-iris transition-colors self-start md:self-auto"
            >
              <span>See all 8 services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SHOWCASE_GALLERY.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06} className="space-y-3">
                <div className="border border-line bg-stage overflow-hidden aspect-[4/3] flex items-center justify-center p-3">
                  {item.kind === 'mobile' ? (
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="h-[92%] w-auto object-contain"
                    />
                  ) : (
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  )}
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                  <p className="font-[family-name:var(--font-display)] text-[1.1rem] font-semibold text-ink">
                    {item.title}
                  </p>
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.06em] text-ink-muted">
                    {item.discipline}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 6. PROCESS & WHO WE PARTNER WITH ─── */}
      <section className="bg-void">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
            <div className="lg:col-span-7 space-y-6">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-iris">
                Our Rhythm
              </p>
              <h2 className="text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
                Five disciplined steps from kickoff to launch
              </h2>
              <ol className="border-t border-line divide-y divide-line pt-2">
                {DELIVERY_METHOD.map((step, idx) => (
                  <li
                    key={step.step}
                    onMouseEnter={() => setActiveOrbitStep(idx)}
                    className={`py-4 px-3 -mx-3 flex items-baseline gap-5 transition-colors ${
                      activeOrbitStep === idx ? 'bg-panel' : ''
                    }`}
                  >
                    <span
                      className={`font-mono text-[0.75rem] tabular-nums shrink-0 ${
                        activeOrbitStep === idx ? 'text-mint' : 'text-iris'
                      }`}
                    >
                      {step.step}
                    </span>
                    <div>
                      <p className="font-[family-name:var(--font-display)] font-semibold text-[1.08rem] text-ink">
                        {step.title}
                      </p>
                      <p className="text-[0.9rem] text-ink-secondary mt-1">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-mint">
                  Who We Partner With
                </p>
                <ul className="grid grid-cols-2 border-t border-l border-line">
                  {AUDIENCES.map((group) => (
                    <li
                      key={group}
                      className="border-r border-b border-line px-4 py-4 text-[0.9rem] font-medium text-ink bg-stage"
                    >
                      {group}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-line-strong bg-panel p-6 sm:p-7 space-y-4">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-iris">
                  Direct Studio Contact
                </p>
                <ul className="space-y-3 text-[0.92rem]">
                  <li className="flex items-center gap-3 text-ink">
                    <MapPin className="w-4 h-4 text-mint shrink-0" aria-hidden="true" />
                    <span>{STUDIO_CONTACT.location}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-mint shrink-0" aria-hidden="true" />
                    <a
                      href={STUDIO_CONTACT.phoneHref}
                      className="text-ink hover:text-mint transition-colors tabular-nums"
                    >
                      {STUDIO_CONTACT.phoneDisplay}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-mint shrink-0" aria-hidden="true" />
                    <a
                      href={`mailto:${STUDIO_CONTACT.email}`}
                      className="text-ink hover:text-mint transition-colors break-all"
                    >
                      {STUDIO_CONTACT.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <MessageCircle className="w-4 h-4 text-mint shrink-0" aria-hidden="true" />
                    <a
                      href={STUDIO_CONTACT.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="text-mint underline underline-offset-4 hover:text-ink transition-colors"
                    >
                      WhatsApp Direct
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Work with us"
        heading="Let's build something sharp together."
        description="Whether you're shipping a focused 1-week MVP or a full-stack platform across a 4-week sprint, talk directly with our team."
        primaryLabel="Start Your Project"
        onOpenBrief={onOpenBrief}
      />
    </div>
  );
}
