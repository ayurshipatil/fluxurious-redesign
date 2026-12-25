import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ProjectBriefModal } from './components/ProjectBriefModal';
import { LiquidGlassDefs } from './components/LiquidGlassDefs';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { STUDIO_EASE } from './components/Reveal';

const PAGE_TITLES: Record<string, string> = {
  '/': 'Fluxurious Tech — Spatial Product & MVP Engineering Studio',
  '/services': 'Services — Spatial Capabilities & Sprint Specs | Fluxurious Tech',
  '/about': 'About Us — Creative Tech Studio in Mumbai | Fluxurious Tech',
};

function AppShell() {
  const location = useLocation();
  const [briefOpen, setBriefOpen] = useState(false);
  const [briefService, setBriefService] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.title =
      PAGE_TITLES[location.pathname] ??
      'Fluxurious Tech — Spatial Product & MVP Engineering Studio';

    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);

  const openBrief = (service?: string) => {
    setBriefService(service);
    setBriefOpen(true);
  };

  return (
    <div className="min-h-dvh flex flex-col bg-void text-ink">
      <LiquidGlassDefs />
      <Header onOpenBrief={openBrief} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: STUDIO_EASE }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage onOpenBrief={openBrief} />} />
              <Route
                path="/services"
                element={<ServicesPage onOpenBrief={openBrief} />}
              />
              <Route
                path="/about"
                element={<AboutPage onOpenBrief={openBrief} />}
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onOpenBrief={openBrief} />

      <ProjectBriefModal
        open={briefOpen}
        initialService={briefService}
        onClose={() => setBriefOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
