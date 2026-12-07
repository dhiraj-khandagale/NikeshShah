import { ArrowRight, BookOpen, CheckCircle2, ExternalLink } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { ExternalLinkButton, LinkButton } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { TopicCard } from '@/components/common/TopicCard';
import { SEO } from '@/components/common/SEO';
import { PageHero } from '@/components/layout/PageHero';
import { features } from '@/config/site.config';
import { afmSubjectAreas, afmTopics, teachingPhilosophyPrinciples } from '@/data/education';
import { YOUTUBE_CHANNEL_URL } from '@/data/lectures';
import { getRouteMeta } from '@/utils/seo';

export function AFMPage() {
  const meta = getRouteMeta('/afm', features);

  return (
    <>
      <SEO title={meta.title} description={meta.description} path="/afm" />

      <PageHero
        eyebrow="CA Final Education"
        title="Advanced Financial Management"
        subheading="Conceptual Understanding. Logical Learning."
        description="Advanced Financial Management brings together important concepts related to financial decision-making, valuation, risk management, and investment analysis."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'AFM Education' }]}
      />

      <section className="border-b border-border-200 bg-white py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <SectionHeading
                  eyebrow="Teaching Approach"
                  title="Logic-Driven Financial Education"
                />
                <p className="mt-5 text-base leading-relaxed text-slate-700">
                  This educational section focuses on understanding the principles behind financial
                  concepts through simplified explanations and structured learning. Rather than
                  relying on rote memorization of formulas, learners are encouraged to trace how
                  cash flows, discounting, interest rate sensitivity, and risk-return trade-offs
                  connect.
                </p>
                <div className="mt-7 flex flex-wrap gap-3.5">
                  {features.videoLectures ? (
                    <LinkButton to="/lectures" variant="primary">
                      <span>Explore Lecture Library</span>
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </LinkButton>
                  ) : (
                    <ExternalLinkButton href={YOUTUBE_CHANNEL_URL} variant="primary">
                      <span>Visit Official YouTube Channel</span>
                      <ExternalLink aria-hidden="true" className="h-4 w-4" />
                    </ExternalLinkButton>
                  )}
                  <LinkButton to="/resources" variant="outline">
                    <span>Resources &amp; FAQs</span>
                  </LinkButton>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-sm border border-border-200 bg-ivory-50 p-6 sm:p-7">
                  <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">
                    <BookOpen aria-hidden="true" className="h-4 w-4" />
                    <span>Core Teaching Pillars</span>
                  </div>
                  <ul className="mt-4 space-y-3.5">
                    {teachingPhilosophyPrinciples.map((item) => (
                      <li key={item.title} className="flex items-start gap-2.5 text-sm">
                        <CheckCircle2
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                        />
                        <div>
                          <span className="font-semibold text-navy-900">{item.title}: </span>
                          <span className="text-slate-700">{item.description}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-b border-border-200 bg-ivory-50 py-16 sm:py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Core Curriculum Areas"
              title="Educational Topics"
              description="Foundational concepts explored within CA Final Advanced Financial Management."
            />
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {afmTopics.map((topic) => (
                <TopicCard key={topic.id} topic={topic} />
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Academic Coverage"
              title="Subject Concepts Addressed"
              description="Educational subject areas covered for academic learning and conceptual revision."
            />
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {afmSubjectAreas.map((area) => (
                <li
                  key={area}
                  className="rounded-sm border border-border-200 bg-ivory-50 px-3.5 py-2 text-sm font-medium text-navy-900"
                >
                  {area}
                </li>
              ))}
            </ul>
            <div className="mt-10 rounded-sm border border-gold-500/30 bg-ivory-50 p-5 text-sm leading-relaxed text-slate-700">
              <strong className="text-navy-900">Academic Note:</strong> All explanations, lectures,
              and topic summaries are intended strictly for general academic understanding and CA
              Final preparation. They do not constitute personalized financial, investment, or
              advisory recommendations.
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
