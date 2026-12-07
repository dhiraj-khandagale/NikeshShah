import { ArrowRight, Shield } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { LinkButton } from '@/components/common/Button';
import { ProfessionalRoleCard } from '@/components/common/ProfessionalRoleCard';
import { ProfileImage } from '@/components/common/ProfileImage';
import { QualificationCard } from '@/components/common/QualificationCard';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SEO } from '@/components/common/SEO';
import { PageHero } from '@/components/layout/PageHero';
import { features } from '@/config/site.config';
import { professionalRoles, professionalValues, profile, qualifications } from '@/data/profile';
import { getRouteMeta } from '@/utils/seo';

export function AboutPage() {
  const meta = getRouteMeta('/about', features);

  const visibleRoles = professionalRoles.filter(
    (role) => !role.featureKey || features[role.featureKey],
  );

  return (
    <>
      <SEO title={meta.title} description={meta.description} path="/about" includePersonSchema />

      <PageHero
        eyebrow="Biography & Credentials"
        title="About CA. Nikesh Shah"
        description="Chartered Accountant based in Pune, Maharashtra, India."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      />

      {/* Biography */}
      <section className="border-b border-border-200 bg-white py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-4">
                <SectionHeading eyebrow="Background" title="Profile Overview" />
                <ProfileImage
                  src={profile.profileImage}
                  alt={profile.profileImageAlt}
                  showCredentialFallback={false}
                  priority={false}
                  className="max-w-xs sm:max-w-sm lg:max-w-full"
                />
              </div>
              <div className="space-y-5 text-base leading-relaxed text-slate-700 lg:col-span-8">
                <p>
                  CA. Nikesh Shah is a Chartered Accountant based in Pune, Maharashtra, India. He
                  holds a Bachelor of Commerce degree in Entrepreneurship from Symbiosis College of
                  Arts &amp; Commerce and a professional Chartered Accountant qualification from the
                  Institute of Chartered Accountants of India.
                </p>
                <p>
                  His academic background brings together commerce, entrepreneurship, accountancy,
                  and financial knowledge.
                </p>
                {features.afmEducation && (
                  <p>
                    In addition to his professional practice, he is passionate about finance
                    education and conceptual learning. As a visiting faculty member, he focuses on
                    Advanced Financial Management for CA Final students, helping them understand
                    complex financial concepts through simplified and logical explanations.
                  </p>
                )}
                {(features.facultyDevelopment || features.entrepreneurship) && (
                  <p>
                    {features.facultyDevelopment &&
                      'He is also involved in faculty development activities'}
                    {features.facultyDevelopment && features.entrepreneurship && ' and '}
                    {features.entrepreneurship && 'is a Co-Founder of 3Alpha Capital'}
                    {'.'}
                  </p>
                )}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Education Section */}
      <section
        id="qualifications"
        className="border-b border-border-200 bg-ivory-50 py-16 sm:py-20"
      >
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Education" title="Academic & Professional Qualifications" />
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {qualifications.map((qualification, idx) => (
                <QualificationCard
                  key={qualification.id}
                  qualification={qualification}
                  index={idx}
                />
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Professional Roles & Interests */}
      <section className="border-b border-border-200 bg-white py-16 sm:py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Background"
              title="Professional Roles & Interests"
              description="Current roles based on verified professional and public academic profile information."
            />
            <div
              className={
                visibleRoles.length === 1
                  ? 'mt-10 max-w-xl'
                  : 'mt-10 grid grid-cols-1 gap-6 md:grid-cols-2'
              }
            >
              {visibleRoles.map((role) => (
                <ProfessionalRoleCard key={role.id} role={role} />
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Professional Values */}
      <section className="bg-ivory-50 py-16 sm:py-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Guiding Standards"
              title="Professional Values"
              description="Core principles guiding professional practice, study, and educational engagement."
            />
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {professionalValues.map((value) => (
                <article
                  key={value.title}
                  className="rounded-sm border border-border-200 bg-white p-6"
                >
                  <Shield aria-hidden="true" className="h-5 w-5 text-gold-600" />
                  <h3 className="mt-4 font-serif text-xl font-semibold text-navy-900">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{value.description}</p>
                </article>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <LinkButton to="/professional-profile" variant="primary">
                <span>View Professional Profile</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </LinkButton>
              <LinkButton to="/contact" variant="outline">
                <span>Contact Information</span>
              </LinkButton>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
