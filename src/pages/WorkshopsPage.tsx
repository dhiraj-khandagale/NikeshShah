import { Presentation } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SEO } from '@/components/common/SEO';
import { PageHero } from '@/components/layout/PageHero';
import { features } from '@/config/site.config';
import { workshopCategories, workshopEvents } from '@/data/workshops';
import { getRouteMeta } from '@/utils/seo';

export function WorkshopsPage() {
  const meta = getRouteMeta('/workshops', features);
  const approvedEvents = workshopEvents.filter((event) => event.approved);

  return (
    <>
      <SEO title={meta.title} description={meta.description} path="/workshops" />

      <PageHero
        eyebrow="Academic Engagement"
        title="Faculty Development & Knowledge Sharing"
        description="Supporting conceptual teaching, financial education, and academic exchange."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Faculty Development' }]}
      />

      <section className="border-b border-border-200 bg-white py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionHeading eyebrow="Overview" title="Faculty Development Activities" />
              </div>
              <div className="space-y-4 text-base leading-relaxed text-slate-700 lg:col-span-7">
                <p>
                  CA. Nikesh Shah is involved in Faculty Development Programme activities with an
                  interest in conceptual teaching, financial education, and knowledge-sharing among
                  educators.
                </p>
                <p>
                  This section is prepared to document verified academic sessions and workshops once
                  explicit institutional approvals and factual session details are supplied for
                  publication.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-b border-border-200 bg-ivory-50 py-16 sm:py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Structured Format"
              title="Engagement Categories"
              description="Categories supported for future approved academic documentation."
            />
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {workshopCategories.map((category) => (
                <div
                  key={category}
                  className="flex items-start gap-3.5 rounded-sm border border-border-200 bg-white p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-gold-500/30 bg-ivory-50">
                    <Presentation aria-hidden="true" className="h-4 w-4 text-gold-600" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-navy-900">{category}</h3>
                    <p className="mt-1 text-xs text-muted-500">
                      Prepared category · Awaiting approved session records
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {approvedEvents.length > 0 && (
        <section className="bg-white py-16 sm:py-20">
          <Container>
            <SectionHeading eyebrow="Verified Records" title="Approved Sessions" />
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {approvedEvents.map((event) => (
                <article
                  key={event.id}
                  className="rounded-sm border border-border-200 bg-ivory-50/60 p-6"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-600">
                    {event.category}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-navy-900">
                    {event.title}
                  </h3>
                  {event.institution && (
                    <p className="mt-1 text-sm font-medium text-navy-800">{event.institution}</p>
                  )}
                  {event.date && <p className="mt-1 text-xs text-muted-500">{event.date}</p>}
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">{event.description}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
