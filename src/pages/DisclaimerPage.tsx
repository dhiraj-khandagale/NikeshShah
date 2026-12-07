import { AlertCircle } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { SEO } from '@/components/common/SEO';
import { PageHero } from '@/components/layout/PageHero';
import { features } from '@/config/site.config';
import { getRouteMeta } from '@/utils/seo';

export function DisclaimerPage() {
  const meta = getRouteMeta('/disclaimer', features);

  return (
    <>
      <SEO title={meta.title} description={meta.description} path="/disclaimer" />

      <PageHero
        eyebrow="Governance"
        title="Disclaimer"
        description="General informational and educational terms governing use of this website."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Disclaimer' }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl space-y-6 text-base leading-relaxed text-slate-700">
            <div className="flex items-start gap-3 rounded-sm border border-gold-500/40 bg-ivory-50 p-5 text-sm">
              <AlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
              <div>
                <p className="font-semibold text-navy-900">
                  Draft Notice — Pending Client Approval
                </p>
                <p className="mt-1">
                  The following disclaimer text requires review and final approval by CA. Nikesh
                  Shah prior to public deployment.
                </p>
              </div>
            </div>

            <div className="space-y-5 rounded-sm border border-border-200 bg-ivory-50/40 p-6 sm:p-8">
              <p>
                The information available on this website is provided for general informational and
                educational purposes.
              </p>
              <p>
                Educational content relating to Advanced Financial Management, financial concepts,
                valuation, and risk management is intended to support academic understanding and
                does not constitute personalized financial, investment, tax, or legal advice.
              </p>
              <p>
                Visitors should obtain appropriate professional advice before making decisions based
                on their individual circumstances.
              </p>
              <p>
                External resources are provided for reference. Their content and availability are
                subject to the respective third-party websites.
              </p>
              <p>
                Professional engagements, where applicable, are subject to separate communication,
                agreed terms, and relevant professional requirements.
              </p>
              <p>
                This website does not imply endorsement by ICAI, SEBI, RBI, or any other
                institution.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
