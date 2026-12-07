import { ArrowRight, BookOpen, CheckCircle2, ExternalLink, MapPin } from 'lucide-react';
import { useState } from 'react';
import { Container } from '@/components/common/Container';
import { LinkButton, ExternalLinkButton } from '@/components/common/Button';
import { ProfileImage } from '@/components/common/ProfileImage';
import { QualificationCard } from '@/components/common/QualificationCard';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SocialLinks } from '@/components/common/SocialLinks';
import { TopicCard } from '@/components/common/TopicCard';
import { OfficialResourceCard } from '@/components/education/ResourceCard';
import { LectureCard } from '@/components/lectures/LectureCard';
import { VideoModal } from '@/components/lectures/VideoModal';
import { SEO } from '@/components/common/SEO';
import { features } from '@/config/site.config';
import { afmTopics, teachingPhilosophyPrinciples } from '@/data/education';
import { lectures, YOUTUBE_CHANNEL_URL } from '@/data/lectures';
import { profile, qualifications } from '@/data/profile';
import { officialResources } from '@/data/resources';
import { getRouteMeta } from '@/utils/seo';
import type { Lecture } from '@/types';

export function HomePage() {
  const [activeLecture, setActiveLecture] = useState<Lecture | null>(null);
  const meta = getRouteMeta('/', features);

  const showEducationalHero = features.afmEducation;
  const featuredLectures = lectures.filter((l) => l.approved).slice(0, 3);

  const professionalDomains = [
    {
      id: 'ca',
      title: 'Chartered Accountancy',
      description:
        'A professional background in accountancy and finance, guided by integrity, professional responsibility, and applicable standards.',
      enabled: features.professionalProfile,
    },
    {
      id: 'education',
      title: 'Finance Education',
      description:
        'Simplifying Advanced Financial Management concepts through logical explanations and structured learning.',
      enabled: features.afmEducation,
    },
    {
      id: 'fdp',
      title: 'Faculty Development',
      description:
        'Supporting conceptual teaching and knowledge-sharing through faculty development activities.',
      enabled: features.facultyDevelopment,
    },
    {
      id: 'entrepreneurship',
      title: 'Entrepreneurship',
      description: 'An entrepreneurial journey in finance as Co-Founder of 3Alpha Capital.',
      enabled: features.entrepreneurship,
    },
  ].filter((domain) => domain.enabled);

  return (
    <>
      <SEO title={meta.title} description={meta.description} path="/" includePersonSchema />

      {/* Section A: Hero */}
      <section className="relative border-b border-gold-500/20 bg-navy-900 py-14 sm:py-18 lg:py-22 text-white">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)] lg:gap-14">
            <div>
              <div className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
                <span aria-hidden="true" className="h-px w-8 bg-gold-500" />
                <span>
                  {showEducationalHero
                    ? 'CHARTERED ACCOUNTANT · FINANCE EDUCATOR'
                    : 'PROFESSIONAL PROFILE'}
                </span>
              </div>

              <h1 className="heading-hero font-serif font-semibold text-white">{profile.name}</h1>

              <p className="mt-3 font-serif text-xl sm:text-2xl text-gold-400">
                {showEducationalHero
                  ? 'Financial Expertise. Conceptual Excellence.'
                  : profile.designation}
              </p>

              <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-ivory-100/85">
                {showEducationalHero
                  ? 'Bringing together professional financial knowledge and a passion for education, with a focus on simplifying complex concepts through logic, clarity, and practical understanding.'
                  : 'Based in Pune, Maharashtra, CA. Nikesh Shah holds a professional qualification from the Institute of Chartered Accountants of India and a Bachelor of Commerce degree in Entrepreneurship from Symbiosis College of Arts & Commerce.'}
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                {showEducationalHero ? (
                  <>
                    <LinkButton to="/professional-profile" variant="secondary" size="lg">
                      <span>Explore My Profile</span>
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </LinkButton>
                    {features.videoLectures && (
                      <LinkButton to="/lectures" variant="outlineDark" size="lg">
                        <span>Explore AFM Lectures</span>
                      </LinkButton>
                    )}
                  </>
                ) : (
                  <>
                    <LinkButton to="/professional-profile" variant="secondary" size="lg">
                      <span>View Professional Profile</span>
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </LinkButton>
                    <LinkButton to="/about#qualifications" variant="outlineDark" size="lg">
                      <span>Educational Qualifications</span>
                    </LinkButton>
                  </>
                )}
              </div>
            </div>

            <div className="w-full">
              <ProfileImage src={profile.profileImage} alt={profile.profileImageAlt} />
            </div>
          </div>
        </Container>
      </section>

      {/* Section B: Professional Introduction */}
      <section className="border-b border-border-200 bg-white py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <SectionHeading eyebrow="Introduction" title="About CA. Nikesh Shah" />
              </div>
              <div className="space-y-4 text-base leading-relaxed text-slate-700 lg:col-span-7">
                <p>
                  CA. Nikesh Shah is a Chartered Accountant based in Pune, Maharashtra. He holds a
                  Bachelor of Commerce degree in Entrepreneurship from Symbiosis College of Arts
                  &amp; Commerce and a Chartered Accountant qualification from the Institute of
                  Chartered Accountants of India.
                </p>
                {features.afmEducation && (
                  <p>
                    Alongside his professional practice, he is involved in finance education, with a
                    particular focus on Advanced Financial Management for CA Final students. His
                    approach emphasizes logical understanding and conceptual clarity.
                  </p>
                )}
                <div className="pt-2">
                  <LinkButton to="/professional-profile" variant="outline">
                    <span>Read Professional Profile</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </LinkButton>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Section C: Educational Qualifications */}
      <section
        id="qualifications"
        className="border-b border-border-200 bg-ivory-50 py-16 sm:py-20"
      >
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Credentials" title="Academic & Professional Qualifications" />
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {qualifications.map((qualification, index) => (
                <QualificationCard
                  key={qualification.id}
                  qualification={qualification}
                  index={index}
                />
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Section D: Professional Domains */}
      {professionalDomains.length > 0 && (
        <section className="border-b border-border-200 bg-white py-16 sm:py-20">
          <Container>
            <Reveal>
              <SectionHeading
                eyebrow="Overview"
                title={
                  professionalDomains.length > 1
                    ? 'Professional & Academic Domains'
                    : 'Professional Practice'
                }
              />
              <div
                className={
                  professionalDomains.length === 1
                    ? 'mt-10 max-w-2xl'
                    : 'mt-10 grid grid-cols-1 gap-6 md:grid-cols-2'
                }
              >
                {professionalDomains.map((domain, idx) => (
                  <article
                    key={domain.id}
                    className="rounded-sm border border-border-200 bg-ivory-50/60 p-6 sm:p-7"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                      0{idx + 1}
                    </p>
                    <h3 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-navy-900">
                      {domain.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-700">
                      {domain.description}
                    </p>
                  </article>
                ))}
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      {/* Section E: Educational Focus (only when AFM Education is enabled) */}
      {features.afmEducation && (
        <section className="border-b border-border-200 bg-ivory-50 py-16 sm:py-20">
          <Container>
            <Reveal>
              <SectionHeading
                eyebrow="CA Final AFM"
                title="Understanding Finance Through Logic"
                description="Financial concepts become easier to understand when their underlying principles are clear. Explore educational topics designed to develop conceptual understanding of Advanced Financial Management."
                actions={
                  <LinkButton to="/afm" variant="outline">
                    <span>Explore AFM Education</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </LinkButton>
                }
              />
              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {afmTopics.map((topic) => (
                  <TopicCard key={topic.id} topic={topic} />
                ))}
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      {/* Section F: Featured Lectures (only when Video Lectures are enabled) */}
      {features.videoLectures && (
        <section className="border-b border-border-200 bg-white py-16 sm:py-20">
          <Container>
            <Reveal>
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <SectionHeading
                  eyebrow="Lecture Library · Nov 2026 & May 2027"
                  title="Featured AFM Lectures"
                  description="Structured educational sessions covering foundational time value concepts and bond valuation."
                />
                <div className="shrink-0">
                  <LinkButton to="/lectures" variant="primary">
                    <span>View All Lectures</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </LinkButton>
                </div>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {featuredLectures.map((lecture) => (
                  <LectureCard
                    key={lecture.id}
                    lecture={lecture}
                    onSelectLecture={setActiveLecture}
                  />
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-border-200 bg-ivory-50 px-5 py-4 text-sm text-slate-700">
                <span className="inline-flex items-center gap-2">
                  <BookOpen aria-hidden="true" className="h-4 w-4 text-gold-600" />
                  <span>
                    All published educational lectures are hosted on the official YouTube channel.
                  </span>
                </span>
                <ExternalLinkButton href={YOUTUBE_CHANNEL_URL} variant="outline" size="sm">
                  <span>Visit @canikeshshah</span>
                  <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                </ExternalLinkButton>
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      {/* Section G: Teaching Philosophy (only when AFM Education is enabled) */}
      {features.afmEducation && (
        <section className="border-b border-gold-500/20 bg-navy-900 py-16 sm:py-20 text-white">
          <Container>
            <Reveal>
              <SectionHeading
                eyebrow="Teaching Philosophy"
                title="Understand the Logic Behind the Formula"
                description="Financial education should go beyond memorization. By understanding the principles behind financial models and formulas, students can develop a stronger conceptual foundation and approach complex problems with greater clarity."
                theme="dark"
              />
              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {teachingPhilosophyPrinciples.map((principle) => (
                  <div
                    key={principle.title}
                    className="rounded-sm border border-white/10 bg-navy-800/70 p-6"
                  >
                    <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-gold-400" />
                    <h3 className="mt-4 font-serif text-xl font-semibold text-white">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ivory-100/80">
                      {principle.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      {/* Section H: Knowledge Resources */}
      <section className="border-b border-border-200 bg-ivory-50 py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                eyebrow="Reference Portals"
                title="Knowledge & Resources"
                description={
                  features.afmEducation
                    ? 'Explore educational material and official resources related to accountancy, finance, and Advanced Financial Management.'
                    : 'Access official statutory and regulatory portals relevant to accountancy, taxation, corporate law, and finance in India.'
                }
              />
              <div className="shrink-0">
                <LinkButton to="/resources" variant="outline">
                  <span>View All Resources</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </LinkButton>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {officialResources.slice(0, 3).map((resource) => (
                <OfficialResourceCard key={resource.id} resource={resource} />
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Section I: Contact Information */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <SectionHeading
                  eyebrow="Connect"
                  title="Professional Contact Information"
                  description="Verified location and official public communication channels."
                />
                <div className="mt-6 flex items-start gap-3 rounded-sm border border-border-200 bg-ivory-50 p-5">
                  <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-500">
                      Location
                    </p>
                    <p className="mt-1 font-medium text-navy-900">{profile.location}</p>
                  </div>
                </div>
                <div className="mt-6">
                  <LinkButton to="/contact" variant="primary">
                    <span>View Contact Details</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </LinkButton>
                </div>
              </div>

              <div className="lg:col-span-7">
                <SocialLinks showDescriptions />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <VideoModal lecture={activeLecture} onClose={() => setActiveLecture(null)} />
    </>
  );
}
