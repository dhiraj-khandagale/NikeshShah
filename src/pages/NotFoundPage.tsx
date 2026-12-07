import { ArrowLeft } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { LinkButton } from '@/components/common/Button';
import { SEO } from '@/components/common/SEO';

export function NotFoundPage() {
  return (
    <>
      <SEO
        title="Page Not Found | CA. Nikesh Shah"
        description="The requested page could not be found or is currently unavailable."
        noindex
      />

      <section className="bg-ivory-50 py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-xl rounded-sm border border-border-200 bg-white p-8 sm:p-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
              404 · Page Unavailable
            </p>
            <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-navy-900">
              Page Not Found
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700">
              The page you requested could not be found or is not currently available in the public
              site configuration.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <LinkButton to="/" variant="primary">
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                <span>Return to Homepage</span>
              </LinkButton>
              <LinkButton to="/contact" variant="outline">
                <span>Contact Information</span>
              </LinkButton>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
