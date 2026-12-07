import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleClick}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.25 }}
          aria-label="Back to top"
          className="fixed right-5 bottom-6 z-40 flex h-11 w-11 items-center justify-center rounded-sm border border-gold-500/50 bg-navy-900 text-white shadow-md transition-colors hover:bg-navy-800 hover:border-gold-400 cursor-pointer"
        >
          <ArrowUp aria-hidden="true" className="h-4 w-4 text-gold-400" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
