import { Suspense, lazy, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, ExternalLink } from 'lucide-react';
import {
  AUDIENCES,
  CAPABILITIES,
  CORE_OFFERINGS,
  FEATURED_PROJECTS,
  FOUR_WEEK_ROADMAP,
  STUDIO_STANDARDS,
  STUDIO_STATS,
  TESTIMONIALS,
} from '../data/fluxurious';
import { Reveal, STUDIO_EASE } from '../components/Reveal';
import { CtaBand } from '../components/CtaBand';
import { OpticalFallback } from '../components/three/SceneShell';
import type { PrismAccent } from '../components/three/FluxPrismScene';

const FluxPrismScene = lazy(() => import('../components/three/FluxPrismScene'));
const StudioCubeScene = lazy(() => import('../components/three/StudioCubeScene'));
const AtmosphereShader = lazy(() => import('../components/three/AtmosphereShader'));

interface HomePageProps {
  onOpenBrief: (service?: string) => void;
}

const PRISM_ACCENTS: Array<{ id: PrismAccent; label: string; dot: string }> = [
  { id: 'iris', label: 'Iris', dot: '#B87CFF' },
  { id: 'mint', label: 'Mint', dot: '#4FF0B7' },
  { id: 'chrome', label: 'Chrome', dot: '#E8E6E1' },
];

export function HomePage({ onOpenBrief }: HomePageProps) {
  const [prismAccent, setPrismAccent] = useState<PrismAccent>('iris');
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [activeWeek, setActiveWeek] = useState(0);

  const activeProject = FEATURED_PROJECTS[activeProjectIndex];
  const currentWeek = FOUR_WEEK_ROADMAP[activeWeek];

  return (
    <div className="bg-void text-ink">
      {/* ─── 1. IMMERSIVE SPATIAL HERO (SHADERGRADIENT + R3F PRISM) ─── */}
      <section className="relative -mt-[82px] pt-[82px] min-h-[100dvh] flex flex-col justify-between overflow-hidden border-b border-line">
        {/* Layer 1: Atmospheric ShaderGradient Fluid Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-75"
        >
          <Suspense fallback={null}>
            <AtmosphereShader accent={prismAccent} />
          </Suspense>
        </div>

        {/* Subtle drafting grid overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] spatial-grid opacity-75"
        />

        {/* Layer 2: Primary R3F Refractive Diamond Sculpture */}
        <div className="pointer-events-none absolute inset-0 lg:left-[28%] z-[2] opacity-85 lg:opacity-100">
          <Suspense fallback={<OpticalFallback accentColor="#B87CFF" />}>
            <FluxPrismScene accent={prismAccent} />
          </Suspense>
        </div>

        {/* Contrast protection scrim behind left typography & bottom fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-r from-void/92 via-void/58 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 z-[3] bg-gradient-to-t from-void to-transparent"
        />

        {/* Main Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 pt-10 pb-8 sm:pt-12 lg:pt-14 flex-1 flex flex-col justify-center">
          <div className="max-w-[680px]">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: STUDIO_EASE }}
              className="inline-flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-mint mb-5"
            >
              <span className="w-7 h-[1.5px] bg-mint inline-block" aria-hidden="true" />
              Rapid MVP &amp; Digital Product Studio
            </motion.p>

            <motion.h1
              id="main-heading"
              tabIndex={-1}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: STUDIO_EASE }}
              className="text-[clamp(2.5rem,5.2vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.042em] text-ink outline-none"
            >
              Launch-Ready Websites &amp; Apps.{' '}
              <span className="text-iris">MVPs Built in 1 Week*</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: STUDIO_EASE }}
              className="mt-5 text-[1.02rem] sm:text-[1.1rem] leading-[1.62] text-ink-secondary max-w-[48ch]"
            >
              Custom digital products, designed with serious intent and
              engineered with speed — no shortcuts, no compromises. Built in
              Thane, Mumbai Metro for ambitious teams worldwide.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: STUDIO_EASE }}
              className="mt-7 flex flex-col sm:flex-row gap-3.5"
            >
              <button
                type="button"
                onClick={() => onOpenBrief()}
                className="liquid-glass-cta rounded-full inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[0.95rem] font-semibold active:scale-[0.97] cursor-pointer"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <Link
                to="/services"
                className="liquid-glass-pill liquid-glass-refract rounded-full inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[0.95rem] font-medium text-ink transition-colors hover:border-iris hover:text-mint"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-4 font-mono text-[0.7rem] text-ink-muted leading-relaxed"
            >
              * Focused single-sprint MVPs &amp; prototypes; full-stack platforms follow our structured 4-week roadmap.
            </motion.p>
          </div>
        </div>

        {/* Bottom Hero Telemetry Bar & Liquid-Glass Prism Optics Control */}
        <div className="relative z-10 border-t border-line bg-void/55 backdrop-blur-md">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <dl className="grid grid-cols-3 gap-5 sm:gap-10">
              {STUDIO_STATS.slice(0, 3).map((stat) => (
                <div key={stat.label} className="flex flex-col justify-between gap-1">
                  <dt className="font-mono text-[0.64rem] sm:text-[0.66rem] uppercase tracking-[0.08em] text-ink-muted leading-snug">
                    {stat.label}
                  </dt>
                  <dd className="font-[family-name:var(--font-display)] text-[1.4rem] sm:text-[1.75rem] font-semibold tracking-[-0.03em] text-ink tabular-nums">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4 border-t lg:border-t-0 border-line pt-4 lg:pt-0">
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-ink-secondary">
                Prism Optics
              </span>
              <div
                role="group"
                aria-label="Hero 3D prism finish"
                className="liquid-glass-pill liquid-glass-refract rounded-full inline-flex items-center p-1 gap-0.5"
              >
                {PRISM_ACCENTS.map((item) => {
                  const active = prismAccent === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setPrismAccent(item.id)}
                      className={`relative z-10 rounded-full inline-flex items-center gap-2 px-3.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                        active
                          ? 'bg-white/[0.16] text-ink'
                          : 'bg-transparent text-ink-secondary hover:text-ink'
                      }`}
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: item.dot }}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. AUDIENCE STRIP ─── */}
      <section aria-label="Who we build for" className="border-b border-line bg-stage">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-ink-muted shrink-0">
              Built for high-growth teams
            </p>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.88rem] font-medium text-ink-secondary">
              {AUDIENCES.map((audience, i) => (
                <li key={audience} className="inline-flex items-center gap-3">
                  {i > 0 && (
                    <span className="hidden sm:inline-block w-1 h-1 bg-iris/70" aria-hidden="true" />
                  )}
                  <span>{audience}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ─── 3. CORE OFFERINGS + INTERACTIVE R3F CUBE ─── */}
      <section className="bg-void border-b border-line">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:items-end mb-16">
            <div className="lg:col-span-6 space-y-4">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-mint">
                Core Offerings
              </p>
              <h2 className="text-[clamp(2.1rem,4.2vw,3.5rem)] font-semibold leading-[1.03] tracking-[-0.035em]">
                What We Build
              </h2>
              <p className="text-[1.02rem] leading-[1.68] text-ink-secondary max-w-[46ch]">
                High-performance websites, sleek mobile apps, and scalable
                backend systems — structured with clear deliverables and direct
                senior engineering access.
              </p>
            </div>

            <div className="lg:col-span-2 hidden lg:block" />

            <div className="lg:col-span-4 w-full">
              <Suspense
                fallback={
                  <div className="optical-frame h-[280px] flex items-center justify-center">
                    <OpticalFallback accentColor="#4FF0B7" label="Loading 3D" />
                  </div>
                }
              >
                <StudioCubeScene />
              </Suspense>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-l border-line">
            {CORE_OFFERINGS.map((offering, idx) => (
              <Reveal
                key={offering.title}
                delay={idx * 0.06}
                className="border-r border-b border-line flex flex-col bg-stage/60 hover:bg-panel transition-colors duration-300"
              >
                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-[0.72rem] text-iris tabular-nums">
                      {offering.index}
                    </span>
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ink-muted">
                      Core Discipline
                    </span>
                  </div>

                  {/* Uncropped authentic media */}
                  <div className="relative aspect-[16/10] bg-void border border-line mb-7 overflow-hidden flex items-center justify-center p-2">
                    {offering.aspect === 'portrait' ? (
                      <img
                        src={offering.image}
                        alt={offering.imageAlt}
                        loading="lazy"
                        width={352}
                        height={720}
                        className="h-[92%] w-auto object-contain"
                      />
                    ) : (
                      <img
                        src={offering.image}
                        alt={offering.imageAlt}
                        loading="lazy"
                        width={1440}
                        height={710}
                        className="w-full h-full object-contain"
                      />
                    )}
                  </div>

                  <h3 className="text-[1.55rem] font-semibold tracking-[-0.025em] text-ink">
                    {offering.title}
                  </h3>
                  <p className="mt-3 text-[0.94rem] leading-[1.65] text-ink-secondary flex-1">
                    {offering.summary}
                  </p>

                  <ul className="mt-6 pt-5 border-t border-line flex flex-wrap gap-x-4 gap-y-2 font-mono text-[0.68rem] uppercase tracking-[0.06em] text-ink-muted">
                    {offering.deliverables.map((item) => (
                      <li key={item} className="inline-flex items-center gap-1.5">
                        <span className="w-1 h-1 bg-mint" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/services"
                  className="px-6 sm:px-8 py-4 border-t border-line flex items-center justify-between text-[0.875rem] font-medium text-ink hover:bg-iris hover:text-void transition-colors"
                >
                  <span>Explore 3D specifications</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. FEATURED WORK (INTERACTIVE SPLIT INDEX) ─── */}
      <section className="border-b border-line bg-stage">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
          <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 lg:mb-16">
            <div className="space-y-4">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-iris">
                Proven Execution
              </p>
              <h2 className="text-[clamp(2.1rem,4.2vw,3.5rem)] font-semibold leading-[1.03] tracking-[-0.035em]">
                Featured Projects
              </h2>
            </div>
            <p className="text-[1rem] leading-[1.65] text-ink-secondary max-w-[44ch]">
              Authentic shipped client &amp; studio builds. Select any project
              below to inspect the full interface and live link.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Project Index List */}
            <div
              role="tablist"
              aria-label="Featured projects"
              className="lg:col-span-5 border-t border-line divide-y divide-line"
            >
              {FEATURED_PROJECTS.map((project, idx) => {
                const isActive = idx === activeProjectIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveProjectIndex(idx)}
                    className={`w-full text-left py-4 sm:py-5 px-3 sm:px-4 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-panel border-l-2 border-l-mint'
                        : 'hover:bg-panel/50 border-l-2 border-l-transparent'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-mono text-[0.72rem] tabular-nums shrink-0 ${
                          isActive ? 'text-mint font-medium' : 'text-ink-muted'
                        }`}
                      >
                        {project.index}
                      </span>
                      <div className="min-w-0">
                        <span className="block font-[family-name:var(--font-display)] text-[1.15rem] sm:text-[1.25rem] font-semibold tracking-[-0.02em] text-ink truncate">
                          {project.name}
                        </span>
                        <span className="block text-[0.8rem] text-ink-muted mt-0.5 truncate">
                          {project.category} · {project.tags.slice(0, 2).join(', ')}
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

            {/* Active Project Showcase */}
            <div className="lg:col-span-7">
              <div className="border border-line-strong bg-panel">
                <div className="relative aspect-[1440/720] bg-void overflow-hidden border-b border-line flex items-center justify-center p-2">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeProject.id}
                      src={activeProject.image}
                      alt={activeProject.imageAlt}
                      width={1440}
                      height={720}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.28, ease: STUDIO_EASE }}
                      className="w-full h-full object-contain"
                    />
                  </AnimatePresence>
                </div>

                <div className="p-6 sm:p-8 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                      {activeProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[0.66rem] uppercase tracking-[0.06em] border border-line px-2.5 py-1 text-ink-secondary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-[0.72rem] text-ink-muted tabular-nums">
                      {activeProject.index} / 0{FEATURED_PROJECTS.length}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-[1.6rem] sm:text-[1.85rem] font-semibold tracking-[-0.025em] text-ink">
                      {activeProject.name}
                    </h3>
                    <p className="text-[0.95rem] font-medium text-iris mt-1">
                      {activeProject.tagline}
                    </p>
                    <p className="text-[0.96rem] leading-[1.65] text-ink-secondary mt-3">
                      {activeProject.description}
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-5">
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 bg-ink text-void px-5 py-3 text-[0.875rem] font-semibold hover:bg-mint transition-colors"
                      >
                        <span>Visit Live Site</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenBrief(activeProject.category)}
                      className="inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-ink underline underline-offset-4 hover:text-iris transition-colors cursor-pointer"
                    >
                      <span>Build something similar</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 5. UNDER THE HOOD (6-CAPABILITY LEDGER) ─── */}
      <section className="border-b border-line bg-void spatial-grid">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-end mb-14">
            <div className="lg:col-span-6 space-y-4">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-mint">
                Tech Stack &amp; Capabilities
              </p>
              <h2 className="text-[clamp(2.1rem,4vw,3.35rem)] font-semibold leading-[1.05] tracking-[-0.032em]">
                What&apos;s Under the Hood
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-[1rem] leading-[1.65] text-ink-secondary max-w-[56ch]">
                A seamless build process powered by performance-first code,
                scalable design systems, and clean delivery — because good tech
                should feel invisible.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-line">
            {CAPABILITIES.map((cap, idx) => (
              <Reveal
                key={cap.index}
                delay={(idx % 3) * 0.05}
                className="group border-r border-b border-line bg-void/85 p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200 hover:bg-panel"
              >
                <div>
                  <span className="font-mono text-[0.72rem] text-iris tabular-nums">
                    {cap.index}
                  </span>
                  <h3 className="mt-5 text-[1.35rem] font-semibold tracking-[-0.02em] text-ink">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-[0.94rem] leading-[1.6] text-ink-secondary">
                    {cap.description}
                  </p>
                </div>
                <p className="mt-7 pt-4 border-t border-line font-mono text-[0.68rem] tracking-[0.04em] text-ink-muted group-hover:text-mint transition-colors">
                  {cap.stack}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 6. 4-WEEK SPRINT ROADMAP ─── */}
      <section className="border-b border-line bg-stage">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-end mb-14">
            <div className="lg:col-span-6 space-y-4">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-iris">
                4-Week Sprint Roadmap
              </p>
              <h2 className="text-[clamp(2.1rem,4vw,3.35rem)] font-semibold leading-[1.05] tracking-[-0.032em]">
                How We Deliver Fast
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-[1rem] leading-[1.65] text-ink-secondary max-w-[54ch]">
                A streamlined, 4-week end-to-end build process engineered for
                speed, precision, and full design-to-development readiness.
              </p>
            </div>
          </Reveal>

          <div
            role="tablist"
            aria-label="4-week sprint phases"
            className="grid grid-cols-2 lg:grid-cols-4 border-t border-b border-line"
          >
            {FOUR_WEEK_ROADMAP.map((item, idx) => {
              const active = idx === activeWeek;
              return (
                <button
                  key={item.week}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveWeek(idx)}
                  className={`relative text-left px-4 sm:px-6 py-5 transition-colors cursor-pointer ${
                    active ? 'bg-panel' : 'hover:bg-panel/45'
                  }`}
                >
                  <span
                    className={`font-mono text-[0.7rem] uppercase tracking-[0.1em] ${
                      active ? 'text-mint font-medium' : 'text-ink-muted'
                    }`}
                  >
                    {item.week}
                  </span>
                  <span className="block font-[family-name:var(--font-display)] text-[1rem] sm:text-[1.08rem] font-semibold tracking-[-0.015em] text-ink mt-1">
                    {item.phase}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="roadmap-active-bar"
                      transition={{ duration: 0.35, ease: STUDIO_EASE }}
                      className="absolute inset-x-0 bottom-0 h-[2.5px] bg-mint"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="border-x border-b border-line bg-panel">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentWeek.week}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: STUDIO_EASE }}
                className="p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-center"
              >
                <div className="lg:col-span-8 space-y-4">
                  <p className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-mint">
                    {currentWeek.week} — {currentWeek.phase}
                  </p>
                  <h3 className="text-[clamp(1.5rem,2.6vw,2.15rem)] font-semibold tracking-[-0.025em] leading-[1.15] text-ink">
                    {currentWeek.title}
                  </h3>
                  <p className="text-[1rem] leading-[1.7] text-ink-secondary max-w-[62ch]">
                    {currentWeek.description}
                  </p>
                </div>

                <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-line pt-6 lg:pt-0 lg:pl-8">
                  <p className="font-mono text-[0.66rem] uppercase tracking-[0.1em] text-ink-muted mb-4">
                    Key Milestones
                  </p>
                  <ul className="space-y-3">
                    {currentWeek.outputs.map((output) => (
                      <li
                        key={output}
                        className="flex items-center gap-3 text-[0.95rem] font-medium text-ink"
                      >
                        <Check className="w-4 h-4 text-mint shrink-0" aria-hidden="true" />
                        <span>{output}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ─── 7. WHY CHOOSE FLUXURIOUS TECH ─── */}
      <section className="border-b border-line bg-void">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
          <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="space-y-4">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-mint">
                Why Fluxurious Tech
              </p>
              <h2 className="text-[clamp(2rem,3.8vw,3.15rem)] font-semibold leading-[1.06] tracking-[-0.03em]">
                Built for speed, designed for ownership
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 font-medium text-[0.95rem] text-ink border-b border-line-strong pb-1 hover:text-iris hover:border-iris transition-colors self-start md:self-auto"
            >
              <span>Explore our studio orbit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-line">
            {STUDIO_STANDARDS.map((item, idx) => (
              <Reveal
                key={item.index}
                delay={idx * 0.05}
                className={`py-8 pr-6 ${
                  idx > 0 ? 'lg:pl-7 lg:border-l lg:border-line' : ''
                } ${idx % 2 === 1 ? 'md:pl-7 md:border-l md:border-line lg:pl-7' : ''} ${
                  idx < 2 ? 'border-b border-line lg:border-b-0' : ''
                } ${idx === 2 ? 'border-b md:border-b-0 border-line' : ''}`}
              >
                <span className="font-mono text-[0.72rem] text-iris tabular-nums">
                  {item.index}
                </span>
                <h3 className="mt-4 text-[1.2rem] font-semibold tracking-[-0.02em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[0.92rem] leading-[1.65] text-ink-secondary">
                  {item.summary}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 8. TESTIMONIALS (PURE TYPOGRAPHIC) ─── */}
      <section className="bg-void">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28 border-t border-line">
          <Reveal className="mb-14 space-y-4">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-iris">
              Trust &amp; Feedback
            </p>
            <h2 className="text-[clamp(2rem,3.8vw,3.15rem)] font-semibold leading-[1.06] tracking-[-0.03em]">
              What clients say about working with us
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-line">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal
                key={item.author}
                delay={idx * 0.06}
                className={`py-8 lg:py-10 flex flex-col justify-between gap-8 border-b lg:border-b-0 border-line ${
                  idx > 0 ? 'lg:border-l lg:border-line lg:pl-8' : ''
                } lg:pr-8`}
              >
                <div>
                  <span
                    className="block font-[family-name:var(--font-display)] text-[3rem] leading-none text-iris select-none"
                    aria-hidden="true"
                  >
                    &ldquo;
                  </span>
                  <blockquote className="mt-3 text-[1.02rem] leading-[1.7] text-ink">
                    {item.quote}
                  </blockquote>
                </div>

                <div className="pt-5 border-t border-line flex items-baseline justify-between gap-4">
                  <div>
                    <p className="font-[family-name:var(--font-display)] font-semibold text-[1rem] text-ink">
                      {item.author}
                    </p>
                    <p className="text-[0.84rem] text-ink-muted mt-0.5">{item.role}</p>
                  </div>
                  <span className="font-mono text-[0.7rem] text-mint tabular-nums">
                    {item.index}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 9. FINAL CTA BAND ─── */}
      <CtaBand
        eyebrow="Ready to launch?"
        heading="Bring your next digital product to life with intent."
        description="Share your goals, timeline, and core features. Our technical team responds directly with a clear scope and sprint plan."
        primaryLabel="Start a Project"
        onOpenBrief={onOpenBrief}
      />
    </div>
  );
}
