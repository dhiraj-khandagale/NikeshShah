import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { features, navigationItems } from '@/config/site.config';
import { cn } from '@/utils/cn';

export function DesktopNavigation() {
  const { pathname } = useLocation();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const dropdownOpen = openForPath === pathname;

  const visibleItems = navigationItems.filter(
    (item) => !item.featureKey || features[item.featureKey],
  );

  const primaryItems = visibleItems.filter((item) => item.group !== 'secondary');
  const secondaryItems = visibleItems.filter((item) => item.group === 'secondary');

  const isSecondaryActive = secondaryItems.some((item) => item.to === pathname);

  useEffect(() => {
    if (!dropdownOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenForPath(null);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenForPath(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpen]);

  return (
    <nav aria-label="Primary navigation" className="hidden lg:flex lg:items-center lg:gap-1">
      {primaryItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          className={({ isActive }) =>
            cn(
              'relative px-3 py-2 text-sm font-medium transition-colors rounded-sm',
              isActive ? 'text-navy-900' : 'text-slate-700 hover:text-navy-900 hover:bg-navy-900/5',
            )
          }
        >
          {({ isActive }) => (
            <>
              <span>{item.label}</span>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-3 bottom-0.5 h-0.5 bg-gold-500"
                />
              )}
            </>
          )}
        </NavLink>
      ))}

      {secondaryItems.length > 0 && (
        <div ref={dropdownRef} className="relative">
          <button
            type="button"
            aria-expanded={dropdownOpen}
            aria-haspopup="true"
            onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
            className={cn(
              'relative inline-flex items-center gap-1 rounded-sm px-3 py-2 text-sm font-medium transition-colors cursor-pointer',
              isSecondaryActive || dropdownOpen
                ? 'text-navy-900 bg-navy-900/5'
                : 'text-slate-700 hover:text-navy-900 hover:bg-navy-900/5',
            )}
          >
            <span>Initiatives</span>
            <ChevronDown
              aria-hidden="true"
              className={cn(
                'h-4 w-4 text-muted-500 transition-transform duration-200',
                dropdownOpen && 'rotate-180',
              )}
            />
            {isSecondaryActive && (
              <span
                aria-hidden="true"
                className="absolute inset-x-3 bottom-0.5 h-0.5 bg-gold-500"
              />
            )}
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-60 rounded-sm border border-border-200 bg-white py-2 shadow-lg">
              {secondaryItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpenForPath(null)}
                  className={({ isActive }) =>
                    cn(
                      'block px-4 py-2.5 text-sm transition-colors',
                      isActive
                        ? 'bg-ivory-50 font-semibold text-navy-900 border-l-2 border-gold-500'
                        : 'text-slate-700 hover:bg-ivory-50 hover:text-navy-900',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
