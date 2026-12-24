import { useState } from 'react';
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
import { StudioCube } from '../components/StudioCube';

interface HomePageProps {
  onOpenBrief: (service?: string) => void;
}

const HERO_PREVIEWS = [
  FEATURED_PROJECTS[0], // NetWealth India
  FEATURED_PROJECTS[2], // DreamStack
  FEATURED_PROJECTS[1], // Bayside Sports
  FEATURED_PROJECTS[3], // FitZone Gym
];

export function HomePage({ onOpenBrief }: HomePageProps) {
  const [heroIndex, setHeroIndex] = useState(0);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [activeWeek, setActiveWeek] = useState(0);

  const heroProject = HERO_PREVIEWS[heroIndex];
  const activeProject = FEATURED_PROJECTS[activeProjectIndex];
  const currentWeek = FOUR_WEEK_ROADMAP[activeWeek];

  return (
    <div className="bg-paper text-ink">
      {/* ─── 1. HERO ─── */}
      <section className="editorial-grid border-b border-line">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
            {/* Left Copy */}
            <div className="lg:col-span-6 xl:col-span-6 flex flex-col">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: STUDIO_EASE }}
                className="inline-flex items-center gap-2.5 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-accent mb-6"
              >
                <span className="w-6 h-[1.5px] bg-accent inline-block" aria-hidden="true" />
                Rapid MVP &amp; Digital Product Studio
              </motion.p>

              <motion.h1
                id="main-heading"
                tabIndex={-1}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05, ease: STUDIO_EASE }}
                className="text-[clamp(2.55rem,5.4vw,4.6rem)] font-semibold leading-[1.0] tracking-[-0.04em] text-ink outline-none"
              >
                Launch-Ready Websites &amp; Apps.{' '}
                <span className="text-accent">MVPs Built in 1 Week*</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.14, ease: STUDIO_EASE }}
                className="mt-6 text-[1.05rem] sm:text-[1.125rem] leading-[1.65] text-ink-secondary max-w-[48ch]"
              >
                Custom digital products, designed with precision and delivered
                with speed — no shortcuts, no compromises. Built in Thane,
                Mumbai Metro for ambitious teams worldwide.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.22, ease: STUDIO_EASE }}
                className="mt-9 flex flex-col sm:flex-row gap-3"
              >
                <button
                  type="button"
                  onClick={() => onOpenBrief()}
                  className="inline-flex items-center justify-center gap-2 bg-obsidian text-ink-on-dark px-7 py-4 text-[0.95rem] font-medium transition-all duration-200 hover:bg-accent active:scale-[0.98] cursor-pointer"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 border border-line-strong bg-paper/70 px-7 py-4 text-[0.95rem] font-medium text-ink transition-colors hover:border-obsidian hover:bg-surface"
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

              {/* Inline Studio Proof Bar */}
              <motion.dl
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.32, ease: STUDIO_EASE }}
                className="mt-10 pt-7 border-t border-line grid grid-cols-3 gap-4 sm:gap-6"
              >
                {STUDIO_STATS.slice(0, 3).map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-mono text-[0.68rem] uppercase tracking-[0.06em] text-ink-muted">
                      {stat.label}
                    </dt>
                    <dd className="font-[family-name:var(--font-display)] text-[1.5rem] sm:text-[1.85rem] font-semibold tracking-[-0.03em] text-ink tabular-nums mt-0.5">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </motion.dl>
            </div>

            {/* Right Interactive Product Showcase */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: STUDIO_EASE }}
              className="lg:col-span-6 xl:col-span-6"
            >
              <div className="hairline-card border border-line-strong bg-surface">
                {/* Browser Chrome Bar */}
                <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-line bg-tint/60">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2.5 h-2.5 border border-line-strong bg-surface shrink-0" aria-hidden="true" />
                    <span className="font-mono text-[0.72rem] text-ink-secondary truncate">
                      {heroProject.category} · {heroProject.name}
                    </span>
                  </div>
                  {heroProject.liveUrl && (
                    <a
                      href={heroProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[0.68rem] uppercase tracking-[0.06em] text-accent hover:text-accent-hover shrink-0"
                    >
                      <span>Live</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>

                {/* Screenshot Frame (matches 2:1 desktop viewport ratio so text never clips) */}
                <div className="relative aspect-[1440/710] bg-surface overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={heroProject.id}
                      src={heroProject.image}
                      alt={heroProject.imageAlt}
                      width={1440}
                      height={710}
                      initial={{ opacity: 0, scale: 1.015 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, ease: STUDIO_EASE }}
                      className="absolute inset-0 w-full h-full object-contain bg-surface"
                      fetchPriority={heroIndex === 0 ? 'high' : 'auto'}
                    />
                  </AnimatePresence>
                </div>

                {/* Preview Switcher Tabs */}
                <div
                  role="tablist"
                  aria-label="Preview shipped Fluxurious Tech projects"
                  className="grid grid-cols-2 sm:grid-cols-4 border-t border-line divide-y sm:divide-y-0 sm:divide-x divide-line"
                >
                  {HERO_PREVIEWS.map((project, idx) => {
                    const active = idx === heroIndex;
                    return (
                      <button
                        key={project.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setHeroIndex(idx)}
                        className={`relative px-3.5 py-3 text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-obsidian text-ink-on-dark'
                            : 'bg-surface text-ink-secondary hover:bg-tint/70 hover:text-ink'
                        }`}
                      >
                        <span
                          className={`block font-mono text-[0.65rem] tabular-nums ${
                            active ? 'text-accent-bright' : 'text-ink-muted'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="block text-[0.8rem] font-medium truncate mt-0.5">
                          {project.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <p className="mt-3 font-mono text-[0.7rem] text-ink-muted flex items-center justify-between gap-4">
                <span>Shipped client &amp; studio builds — zero mockups</span>
                <span className="tabular-nums">0{heroIndex + 1} / 0{HERO_PREVIEWS.length}</span>
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── 2. AUDIENCE STRIP ─── */}
      <section aria-label="Who we build for" className="border-b border-line bg-tint/55">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-ink-muted shrink-0">
              Built for high-growth teams
            </p>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.9rem] font-medium text-ink-secondary">
              {AUDIENCES.map((audience, i) => (
                <li key={audience} className="inline-flex items-center gap-3">
                  {i > 0 && (
                    <span className="hidden sm:inline-block w-1 h-1 bg-line-strong" aria-hidden="true" />
                  )}
                  <span>{audience}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ─── 3. COMPANY INTRO & CORE OFFERINGS (DARK BAND) ─── */}
      <section className="dark-band bg-obsidian text-ink-on-dark border-b border-line-dark">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 lg:items-end mb-14 lg:mb-16">
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-accent-bright">
                Core Offerings
              </p>
              <h2 className="text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
                What We Build
              </h2>
              <p className="text-[1rem] leading-[1.65] text-ink-on-dark-muted max-w-[44ch]">
                High-performance websites, sleek mobile apps, and reliable
                backend systems — structured with clear deliverables and direct
                senior engineering access.
              </p>
            </div>
            <div className="lg:col-span-4 hidden lg:block" />
            <div className="lg:col-span-3 w-full max-w-[300px] lg:max-w-none">
              <StudioCube />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-l border-line-dark">
            {CORE_OFFERINGS.map((offering, idx) => (
              <Reveal
                key={offering.title}
                delay={idx * 0.08}
                className="border-r border-b border-line-dark flex flex-col bg-obsidian-soft/40 hover:bg-obsidian-soft transition-colors duration-300"
              >
                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-[0.72rem] text-accent-bright tabular-nums">
                      {offering.index}
                    </span>
                    <span className="font-mono text-[0.68rem] uppercase tracking-[0.08em] text-ink-on-dark-muted">
                      Core Discipline
                    </span>
                  </div>

                  {/* Framed authentic media */}
                  <div className="relative aspect-[16/10] bg-obsidian border border-line-dark mb-7 overflow-hidden flex items-center justify-center p-2">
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

                  <h3 className="text-[1.55rem] font-semibold tracking-[-0.025em] text-ink-on-dark">
                    {offering.title}
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-[1.65] text-ink-on-dark-muted flex-1">
                    {offering.summary}
                  </p>

                  <ul className="mt-6 pt-5 border-t border-line-dark flex flex-wrap gap-x-4 gap-y-2 font-mono text-[0.7rem] uppercase tracking-[0.05em] text-ink-on-dark-muted">
                    {offering.deliverables.map((item) => (
                      <li key={item} className="inline-flex items-center gap-1.5">
                        <span className="w-1 h-1 bg-accent-bright" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/services"
                  className="px-6 sm:px-8 py-4 border-t border-line-dark flex items-center justify-between text-[0.875rem] font-medium text-ink-on-dark hover:bg-accent-bright hover:text-obsidian transition-colors"
                >
                  <span>View specifications</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. FEATURED WORK (INTERACTIVE SPLIT INDEX) ─── */}
      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
          <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 lg:mb-16">
            <div className="space-y-4">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-accent">
                Proven Execution
              </p>
              <h2 className="text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
                Featured Projects
              </h2>
            </div>
            <p className="text-[1rem] leading-[1.65] text-ink-secondary max-w-[44ch]">
              Transforming ideas into digital products. Select any project below
              to inspect the live interface and scope.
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
                        ? 'bg-surface border-l-2 border-l-accent'
                        : 'hover:bg-tint/60 border-l-2 border-l-transparent'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-mono text-[0.72rem] tabular-nums shrink-0 ${
                          isActive ? 'text-accent font-medium' : 'text-ink-muted'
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
                        isActive ? 'text-accent translate-x-0.5' : 'text-ink-muted'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Project Showcase */}
            <div className="lg:col-span-7">
              <div className="border border-line-strong bg-surface">
                <div className="relative aspect-[1440/740] bg-tint overflow-hidden border-b border-line flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeProject.id}
                      src={activeProject.image}
                      alt={activeProject.imageAlt}
                      width={1440}
                      height={740}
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
                          className="font-mono text-[0.68rem] uppercase tracking-[0.06em] border border-line px-2.5 py-1 text-ink-secondary"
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
                    <p className="text-[0.95rem] font-medium text-accent mt-1">
                      {activeProject.tagline}
                    </p>
                    <p className="text-[0.98rem] leading-[1.65] text-ink-secondary mt-3">
                      {activeProject.description}
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 bg-obsidian text-ink-on-dark px-5 py-3 text-[0.875rem] font-medium hover:bg-accent transition-colors"
                      >
                        <span>Visit Live Site</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenBrief(activeProject.category)}
                      className="inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-ink underline underline-offset-4 hover:text-accent transition-colors cursor-pointer"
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
      <section className="border-b border-line bg-tint/45">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-end mb-14">
            <div className="lg:col-span-6 space-y-4">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-accent">
                Tech Stack &amp; Capabilities
              </p>
              <h2 className="text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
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
                delay={(idx % 3) * 0.06}
                className="group border-r border-b border-line bg-paper p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200 hover:bg-surface"
              >
                <div>
                  <span className="font-mono text-[0.72rem] text-accent tabular-nums">
                    {cap.index}
                  </span>
                  <h3 className="mt-5 text-[1.35rem] font-semibold tracking-[-0.02em] text-ink">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-[0.94rem] leading-[1.6] text-ink-secondary">
                    {cap.description}
                  </p>
                </div>
                <p className="mt-7 pt-4 border-t border-line font-mono text-[0.7rem] tracking-[0.03em] text-ink-muted">
                  {cap.stack}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 6. 4-WEEK SPRINT ROADMAP ─── */}
      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-end mb-14">
            <div className="lg:col-span-6 space-y-4">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-accent">
                4-Week Sprint Roadmap
              </p>
              <h2 className="text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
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

          {/* Interactive Stepper Bar */}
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
                    active ? 'bg-surface' : 'hover:bg-tint/60'
                  }`}
                >
                  <span
                    className={`font-mono text-[0.7rem] uppercase tracking-[0.1em] ${
                      active ? 'text-accent font-medium' : 'text-ink-muted'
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
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-accent"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Week Detail Panel */}
          <div className="mt-0 border-x border-b border-line bg-surface">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentWeek.week}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: STUDIO_EASE }}
                className="p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-center"
              >
                <div className="lg:col-span-8 space-y-4">
                  <p className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-accent">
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
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-ink-muted mb-4">
                    Key Milestones
                  </p>
                  <ul className="space-y-3">
                    {currentWeek.outputs.map((output) => (
                      <li
                        key={output}
                        className="flex items-center gap-3 text-[0.95rem] font-medium text-ink"
                      >
                        <Check className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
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
      <section className="border-b border-line bg-tint/45">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
          <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="space-y-4">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-accent">
                Why Fluxurious Tech
              </p>
              <h2 className="text-[clamp(2rem,3.8vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.03em]">
                Built for speed, designed for ownership
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 font-medium text-[0.95rem] text-ink border-b border-obsidian pb-1 hover:text-accent hover:border-accent transition-colors self-start md:self-auto"
            >
              <span>Read our studio approach</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-line">
            {STUDIO_STANDARDS.map((item, idx) => (
              <Reveal
                key={item.index}
                delay={idx * 0.06}
                className={`py-8 ${
                  idx > 0 ? 'lg:pl-7 lg:border-l lg:border-line' : ''
                } ${idx % 2 === 1 ? 'md:pl-7 md:border-l md:border-line lg:pl-7' : ''} ${
                  idx < 2 ? 'border-b border-line lg:border-b-0' : ''
                } ${idx === 2 ? 'border-b md:border-b-0 border-line' : ''} pr-6`}
              >
                <span className="font-mono text-[0.72rem] text-accent tabular-nums">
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

      {/* ─── 8. TESTIMONIALS (PURE TYPOGRAPHIC EDITORIAL) ─── */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28">
          <Reveal className="mb-14 space-y-4">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-accent">
              Trust &amp; Feedback
            </p>
            <h2 className="text-[clamp(2rem,3.8vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.03em]">
              What clients say about working with us
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-line">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal
                key={item.author}
                delay={idx * 0.08}
                className={`py-8 lg:py-10 flex flex-col justify-between gap-8 border-b lg:border-b-0 border-line ${
                  idx > 0 ? 'lg:border-l lg:border-line lg:pl-8' : ''
                } lg:pr-8`}
              >
                <div>
                  <span
                    className="block font-[family-name:var(--font-display)] text-[3rem] leading-none text-accent select-none"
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
                  <span className="font-mono text-[0.7rem] text-ink-muted tabular-nums">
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
