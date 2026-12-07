import { Menu } from 'lucide-react';
import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/common/Container';
import { DesktopNavigation } from '@/components/layout/DesktopNavigation';
import { MobileNavigation } from '@/components/layout/MobileNavigation';
import { profile } from '@/data/profile';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleClose = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border-200 bg-white/95 backdrop-blur-xs">
      <Container>
        <div className="flex h-18 items-center justify-between gap-3 sm:h-20 sm:gap-4">
          <Link
            to="/"
            className="group inline-flex flex-col py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-500"
          >
            <span className="font-serif text-xl sm:text-[1.375rem] font-semibold tracking-tight text-navy-900 transition-colors group-hover:text-navy-800">
              {profile.name}
            </span>
            <span className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-600">
              {profile.designation}
            </span>
          </Link>

          <DesktopNavigation />

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-sm border border-border-200 text-navy-900 transition-colors hover:bg-ivory-50 lg:hidden cursor-pointer"
          >
            <Menu aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </Container>

      <MobileNavigation isOpen={mobileMenuOpen} onClose={handleClose} />
    </header>
  );
}
