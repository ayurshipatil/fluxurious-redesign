import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

export const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Architectural entrance animation.
 * Always uses `once: true` so elements never unmount or disappear on scroll back.
 */
export function Reveal({ children, className = '', delay = 0, y = 14 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.45, delay: Math.min(delay, 0.16), ease: STUDIO_EASE }}
    >
      {children}
    </motion.div>
  );
}
