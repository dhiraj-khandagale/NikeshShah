import { ArrowRight, Info } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { LinkButton } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SEO } from '@/components/common/SEO';
import { FAQAccordion } from '@/components/education/FAQAccordion';
import { OfficialResourceCard, StudyResourceCard } from '@/components/education/ResourceCard';
import { PageHero } from '@/components/layout/PageHero';
import { features } from '@/config/site.config';
import { faqItems } from '@/data/faq';
import { officialResources, studyResources } from '@/data/resources';
import { getRouteMeta } from '@/utils/seo';

export function ResourcesPage() {
  const meta = getRouteMeta('/resources', features);

  const approvedStudyResources = features.downloadableResources
    ? studyResources.filter((item) => item.approved)
    : [];

  return (
    <>
      <SEO title={meta.title} description={meta.description} path="/resources" />

      <PageHero
        eyebrow="Reference & Learning"
        title="Knowledge & Resources"
        description="Official statutory portals, educational information, and answers to common questions."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Resources' }]}
      />

      {/* Official Professional Resources */}
      <section className="border-b border-border-200 bg-white py-16 sm:py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="External Official Portals"
              title="Official Professional Resources"
              description="Direct links to statutory, regulatory, and government websites in India for authoritative notifications and reference."
            />

            <div className="mt-6 flex items-start gap-3 rounded-sm border border-gold-500/30 bg-ivory-50 p-4 text-sm text-slate-700">
              <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
              <p>
                These links point to external official websites maintained by respective statutory
                authorities. Listing these resources is for general informational convenience only
                and does not imply affiliation, endorsement, or partnership.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {officialResources.map((resource) => (
                <OfficialResourceCard key={resource.id} resource={resource} />
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Financial Education */}
      {features.afmEducation && (
        <section className="border-b border-border-200 bg-ivory-50 py-16 sm:py-20">
          <Container>
            <Reveal>
              <div className="grid grid-cols-1 gap-8 rounded-sm border border-border-200 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                    Financial Education
                  </p>
                  <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-navy-900">
                    CA Final Advanced Financial Management
                  </h2>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                    Explore structured educational topics in Security Valuation, Time Value of
                    Money, Derivatives, Forex Management, and Portfolio Management designed around
                    conceptual clarity.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                  <LinkButton to="/afm" variant="primary">
                    <span>AFM Education</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </LinkButton>
                  {features.videoLectures && (
                    <LinkButton to="/lectures" variant="outline">
                      <span>Video Lectures</span>
                    </LinkButton>
                  )}
                </div>
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      {/* AFM Study Material & Revision Resources (shown only when approved files exist) */}
      {approvedStudyResources.length > 0 && (
        <section className="border-b border-border-200 bg-white py-16 sm:py-20">
          <Container>
            <Reveal>
              <SectionHeading
                eyebrow="Academic Downloads"
                title="AFM Study Material & Revision Resources"
                description="Approved study notes and revision summaries."
              />
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {approvedStudyResources.map((resource) => (
                  <StudyResourceCard key={resource.id} resource={resource} />
                ))}
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      {/* Frequently Asked Questions */}
      <section className="bg-ivory-50 py-16 sm:py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Questions & Clarifications"
              title="Frequently Asked Questions"
              description="Answers to common questions regarding Advanced Financial Management education and resource usage."
            />
            <div className="mt-10 max-w-3xl">
              <FAQAccordion items={faqItems} />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
