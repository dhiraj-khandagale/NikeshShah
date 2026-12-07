import { Compass, Shield } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SEO } from '@/components/common/SEO';
import { PageHero } from '@/components/layout/PageHero';
import { features } from '@/config/site.config';
import { entrepreneurshipInfo } from '@/data/entrepreneurship';
import { getRouteMeta } from '@/utils/seo';

export function EntrepreneurshipPage() {
  const meta = getRouteMeta('/entrepreneurship', features);

  return (
    <>
      <SEO title={meta.title} description={meta.description} path="/entrepreneurship" />

      <PageHero
        eyebrow="Independent Venture"
        title="Entrepreneurial Journey"
        description="Factual overview of entrepreneurial involvement maintained separately from Chartered Accountancy practice."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Entrepreneurship' }]}
      />

      <section className="border-b border-border-200 bg-white py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionHeading
                  eyebrow={entrepreneurshipInfo.role}
                  title={entrepreneurshipInfo.companyName}
                />
              </div>
              <div className="space-y-5 lg:col-span-7">
                <div className="rounded-sm border border-border-200 bg-ivory-50 p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-gold-500/30 bg-white">
                      <Compass aria-hidden="true" className="h-5 w-5 text-gold-600" />
                    </div>
                    <div>
                      <p className="font-serif text-xl font-semibold text-navy-900">
                        {entrepreneurshipInfo.companyName}
                      </p>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-600">
                        {entrepreneurshipInfo.role}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-slate-700">
                    {entrepreneurshipInfo.summary}
                  </p>
                </div>

                <div className="flex items-start gap-3 rounded-sm border border-gold-500/30 bg-white p-5 text-sm leading-relaxed text-slate-700">
                  <Shield aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <div>
                    <p className="font-semibold text-navy-900">Role Separation &amp; Compliance</p>
                    <p className="mt-1">{entrepreneurshipInfo.separationNote}</p>
                    <p className="mt-2 text-muted-500">
                      Additional corporate information is omitted pending verified documentation and
                      owner approval.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
