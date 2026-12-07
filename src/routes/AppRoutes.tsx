import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Container } from '@/components/common/Container';
import { features } from '@/config/site.config';
import { PageLayout } from '@/layouts/PageLayout';
import { HomePage } from '@/pages/HomePage';

const AboutPage = lazy(() => import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ProfessionalProfilePage = lazy(() =>
  import('@/pages/ProfessionalProfilePage').then((m) => ({
    default: m.ProfessionalProfilePage,
  })),
);
const AFMPage = lazy(() => import('@/pages/AFMPage').then((m) => ({ default: m.AFMPage })));
const LecturesPage = lazy(() =>
  import('@/pages/LecturesPage').then((m) => ({ default: m.LecturesPage })),
);
const ResourcesPage = lazy(() =>
  import('@/pages/ResourcesPage').then((m) => ({ default: m.ResourcesPage })),
);
const WorkshopsPage = lazy(() =>
  import('@/pages/WorkshopsPage').then((m) => ({ default: m.WorkshopsPage })),
);
const EntrepreneurshipPage = lazy(() =>
  import('@/pages/EntrepreneurshipPage').then((m) => ({
    default: m.EntrepreneurshipPage,
  })),
);
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const PrivacyPolicyPage = lazy(() =>
  import('@/pages/PrivacyPolicyPage').then((m) => ({
    default: m.PrivacyPolicyPage,
  })),
);
const DisclaimerPage = lazy(() =>
  import('@/pages/DisclaimerPage').then((m) => ({ default: m.DisclaimerPage })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

function RouteFallback() {
  return (
    <div className="py-24">
      <Container>
        <p className="text-sm text-muted-500">Loading page...</p>
      </Container>
    </div>
  );
}

export function AppRoutes() {
  return (
    <PageLayout>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route
            path="/professional-profile"
            element={features.professionalProfile ? <ProfessionalProfilePage /> : <NotFoundPage />}
          />
          <Route path="/afm" element={features.afmEducation ? <AFMPage /> : <NotFoundPage />} />
          <Route
            path="/lectures"
            element={features.videoLectures ? <LecturesPage /> : <NotFoundPage />}
          />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route
            path="/workshops"
            element={features.facultyDevelopment ? <WorkshopsPage /> : <NotFoundPage />}
          />
          <Route
            path="/entrepreneurship"
            element={features.entrepreneurship ? <EntrepreneurshipPage /> : <NotFoundPage />}
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </PageLayout>
  );
}
