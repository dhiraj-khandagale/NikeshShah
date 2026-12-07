import { useSyncExternalStore, type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

const emptySubscribe = () => () => {};

/**
 * SSR-safe reveal animation: renders fully visible on initial server/pre-hydration pass
 * so static HTML never hides above-the-fold or prerendered content, then applies a subtle
 * upward transition on client viewports when motion is permitted.
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  if (!hydrated) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
