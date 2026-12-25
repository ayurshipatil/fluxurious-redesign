import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { STUDIO_CONTACT } from '../data/fluxurious';
import { STUDIO_EASE } from './Reveal';

const NAV_ITEMS = [
  { to: '/', label: 'Home', index: '01' },
  { to: '/services', label: 'Services', index: '02' },
  { to: '/about', label: 'About', index: '03' },
] as const;

interface HeaderProps {
  onOpenBrief: (service?: string) => void;
}

export function Header({ onOpenBrief }: HeaderProps) {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 px-3 sm:px-6 pt-3 pb-2 pointer-events-none">
      <a href="#main-heading" className="skip-link visually-hidden pointer-events-auto">
        Skip to main content
      </a>

      {/* Selective Liquid Glass Floating Navigation Capsule */}
      <div
        className={`pointer-events-auto relative z-[60] mx-auto max-w-[1340px] h-[62px] rounded-full px-4 sm:px-6 flex items-center justify-between gap-4 transition-all duration-300 liquid-glass-nav liquid-glass-refract ${
          scrolled ? 'shadow-[0_22px_50px_-16px_rgba(0,0,0,0.92)]' : ''
        }`}
      >
        <Link
          to="/"
          aria-label="Fluxurious Tech — Home"
          className="relative z-10 py-1.5 pl-1 shrink-0 transition-opacity hover:opacity-85"
        >
          <BrandMark />
        </Link>

        {/* Desktop Primary Nav */}
        <nav aria-label="Primary" className="relative z-10 hidden md:flex items-center gap-1">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.to;
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-full text-[0.87rem] font-medium transition-colors whitespace-nowrap ${
                      active ? 'text-ink' : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-glass-pill"
                        transition={{ duration: 0.35, ease: STUDIO_EASE }}
                        className="absolute inset-0 rounded-full bg-white/[0.11] border border-white/[0.2]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10 font-mono text-[0.65rem] text-ink-muted tabular-nums">
                      {item.index}
                    </span>
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="relative z-10 hidden md:flex items-center gap-4 shrink-0">
          <span className="hidden lg:inline-flex items-center gap-2 font-mono text-[0.66rem] tracking-[0.08em] uppercase text-ink-secondary whitespace-nowrap">
            <span
              className="status-dot w-1.5 h-1.5 rounded-full bg-mint"
              aria-hidden="true"
            />
            Mumbai · IST
          </span>

          <button
            type="button"
            onClick={() => onOpenBrief()}
            className="liquid-glass-cta inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[0.84rem] font-semibold tracking-[0.01em] active:scale-[0.97] whitespace-nowrap cursor-pointer"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="relative z-10 md:hidden inline-flex items-center justify-center gap-2 min-w-[42px] min-h-[40px] rounded-full px-3.5 border border-white/20 bg-white/[0.06] text-ink hover:border-iris transition-colors cursor-pointer"
        >
          <span className="font-mono text-[0.66rem] uppercase tracking-[0.08em]">
            {menuOpen ? 'Close' : 'Menu'}
          </span>
          {menuOpen ? (
            <X className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Menu className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              className="pointer-events-auto md:hidden fixed inset-0 bg-void/82 backdrop-blur-sm z-40"
              aria-hidden="true"
            />
            <motion.nav
              key="mobile-drawer"
              id="mobile-nav-drawer"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: STUDIO_EASE }}
              className="pointer-events-auto md:hidden fixed inset-x-3 top-[86px] z-50 rounded-2xl liquid-glass-nav px-5 py-6 max-h-[calc(100dvh-104px)] overflow-y-auto"
            >
              <ul className="divide-y divide-line border-t border-b border-line">
                {NAV_ITEMS.map((item) => {
                  const active = pathname === item.to;
                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        aria-current={active ? 'page' : undefined}
                        className="flex items-center justify-between py-4 text-[1.4rem] font-[family-name:var(--font-display)] font-medium tracking-[-0.02em] text-ink"
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="font-mono text-[0.75rem] text-ink-muted">
                            {item.index}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        {active ? (
                          <span className="font-mono text-[0.65rem] uppercase tracking-[0.08em] text-mint border border-mint/60 rounded-full px-2.5 py-0.5">
                            Current
                          </span>
                        ) : (
                          <ArrowUpRight className="w-5 h-5 text-ink-muted" aria-hidden="true" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 space-y-4">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenBrief();
                  }}
                  className="liquid-glass-cta w-full rounded-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-[0.95rem] font-semibold cursor-pointer"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <div className="pt-2 flex flex-col gap-1.5 text-[0.875rem] text-ink-secondary">
                  <a
                    href={`mailto:${STUDIO_CONTACT.email}`}
                    className="hover:text-mint transition-colors"
                  >
                    {STUDIO_CONTACT.email}
                  </a>
                  <a
                    href={STUDIO_CONTACT.phoneHref}
                    className="font-mono text-[0.82rem] hover:text-mint transition-colors"
                  >
                    {STUDIO_CONTACT.phoneDisplay}
                  </a>
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.06em] text-ink-muted pt-1">
                    {STUDIO_CONTACT.location}
                  </p>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
