import { MotionConfig } from 'framer-motion';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { ScrollToTop } from '@/components/common/ScrollToTop';
import { AppRoutes } from '@/routes/AppRoutes';

export function AppShell() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <ScrollToTop />
        <AppRoutes />
      </MotionConfig>
    </ErrorBoundary>
  );
}

export default AppShell;
