import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { features, navigationItems } from '@/config/site.config';
import { profile } from '@/data/profile';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { cn } from '@/utils/cn';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  const { pathname } = useLocation();
  const drawerRef = useRef<HTMLDivElement>(null);

  useFocusTrap(isOpen, drawerRef, onClose);

  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  const visibleItems = navigationItems.filter(
    (item) => !item.featureKey || features[item.featureKey],
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-x-clip lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            aria-hidden="true"
            onClick={onClose}
            className="fixed inset-0 bg-navy-950/60 backdrop-blur-[1px]"
          />

          <motion.div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            tabIndex={-1}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-border-200 bg-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-border-200 px-5 py-4">
              <div>
                <p className="font-serif text-lg font-semibold text-navy-900">{profile.name}</p>
                <p className="text-xs uppercase tracking-[0.16em] text-gold-600">
                  {profile.designation}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-sm text-navy-900 transition-colors hover:bg-ivory-50 cursor-pointer"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-4 py-5">
              <ul className="space-y-1">
                {visibleItems.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn(
                          'flex min-h-[44px] items-center rounded-sm px-3.5 py-2.5 text-base font-medium transition-colors',
                          isActive
                            ? 'border-l-2 border-gold-500 bg-ivory-50 font-semibold text-navy-900'
                            : 'text-slate-700 hover:bg-ivory-50 hover:text-navy-900',
                        )
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="border-t border-border-200 bg-ivory-50 px-5 py-4 text-xs text-muted-500">
              <p className="font-medium text-navy-900">{profile.location}</p>
              <div className="mt-2 flex gap-4">
                <NavLink
                  to="/privacy-policy"
                  onClick={onClose}
                  className="hover:text-navy-900 underline underline-offset-4"
                >
                  Privacy Policy
                </NavLink>
                <NavLink
                  to="/disclaimer"
                  onClick={onClose}
                  className="hover:text-navy-900 underline underline-offset-4"
                >
                  Disclaimer
                </NavLink>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
