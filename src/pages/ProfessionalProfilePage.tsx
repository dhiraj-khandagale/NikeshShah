import { Award, Briefcase, MapPin } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { LinkButton } from '@/components/common/Button';
import { QualificationCard } from '@/components/common/QualificationCard';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SEO } from '@/components/common/SEO';
import { PageHero } from '@/components/layout/PageHero';
import { features } from '@/config/site.config';
import { profile, qualifications } from '@/data/profile';
import { proposedServiceCategories } from '@/data/services';
import { getRouteMeta } from '@/utils/seo';

export function ProfessionalProfilePage() {
  const meta = getRouteMeta('/professional-profile', features);

  const approvedServices = features.professionalServices
    ? proposedServiceCategories.filter((service) => service.enabled)
    : [];

  const profileFields = [
    { label: 'Full Name', value: profile.name },
    { label: 'Professional Designation', value: profile.designation },
    { label: 'Employment Status', value: profile.employment },
    { label: 'Professional Location', value: profile.district },
    ...(profile.membershipNumber
      ? [{ label: 'ICAI Membership Number', value: profile.membershipNumber }]
      : []),
    ...(profile.firmName ? [{ label: 'Firm Name', value: profile.firmName }] : []),
    ...(profile.firmRegistrationNumber
      ? [{ label: 'Firm Registration Number', value: profile.firmRegistrationNumber }]
      : []),
    ...(profile.yearsOfExperience
      ? [{ label: 'Years of Experience', value: profile.yearsOfExperience }]
      : []),
  ];

  return (
    <>
      <SEO
        title={meta.title}
        description={meta.description}
        path="/professional-profile"
        includePersonSchema
      />

      <PageHero
        eyebrow="Chartered Accountancy"
        title="Professional Profile"
        description="An overview of the professional qualifications and background of CA. Nikesh Shah."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Professional Profile' }]}
      />

      <section className="border-b border-border-200 bg-white py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionHeading
                  eyebrow="Verified Summary"
                  title="Practice & Credentials"
                  description="Factual professional standing presented in accordance with conservative ethical guidelines."
                />
                <div className="mt-6 rounded-sm border border-gold-500/30 bg-ivory-50 p-5 text-sm leading-relaxed text-slate-700">
                  <p className="font-semibold text-navy-900">Professional Notice</p>
                  <p className="mt-1.5">
                    This profile provides factual information about professional qualifications and
                    location. Specific practice engagements are undertaken independently following
                    direct communication and applicable regulatory requirements.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-sm border border-border-200 bg-white">
                  <div className="border-b border-border-200 bg-navy-900 px-6 py-4 text-white">
                    <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-400">
                      <Briefcase aria-hidden="true" className="h-4 w-4" />
                      <span>Professional Particulars</span>
                    </div>
                  </div>
                  <dl className="divide-y divide-border-200">
                    {profileFields.map((field) => (
                      <div
                        key={field.label}
                        className="grid grid-cols-1 gap-1 px-6 py-4 sm:grid-cols-3 sm:gap-4"
                      >
                        <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-500 sm:self-center">
                          {field.label}
                        </dt>
                        <dd className="text-sm sm:text-base font-medium text-navy-900 sm:col-span-2">
                          {field.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3 rounded-sm border border-border-200 bg-ivory-50/70 p-4">
                    <Award aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                    <div className="text-sm">
                      <p className="font-semibold text-navy-900">Statutory Body</p>
                      <p className="mt-0.5 text-slate-700">
                        The Institute of Chartered Accountants of India (ICAI)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-sm border border-border-200 bg-ivory-50/70 p-4">
                    <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                    <div className="text-sm">
                      <p className="font-semibold text-navy-900">Base Location</p>
                      <p className="mt-0.5 text-slate-700">{profile.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-b border-border-200 bg-ivory-50 py-16 sm:py-20">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Qualifications" title="Academic & Professional Background" />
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

      {approvedServices.length > 0 && (
        <section className="border-b border-border-200 bg-white py-16 sm:py-20">
          <Container>
            <Reveal>
              <SectionHeading
                eyebrow="Practice Areas"
                title="Confirmed Professional Areas"
                description="Factual overview of approved practice categories."
              />
              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {approvedServices.map((service) => (
                  <article
                    key={service.id}
                    className="rounded-sm border border-border-200 bg-ivory-50/60 p-6"
                  >
                    <h3 className="font-serif text-xl font-semibold text-navy-900">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {service.description}
                    </p>
                  </article>
                ))}
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      <section className="bg-white py-14 sm:py-16">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-sm border border-border-200 bg-ivory-50 p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-navy-900">
                Verified Communication Channels
              </h2>
              <p className="mt-1.5 text-sm text-slate-700">
                Access verified location details and public communication channels.
              </p>
            </div>
            <LinkButton to="/contact" variant="primary">
              <span>View Contact Information</span>
            </LinkButton>
          </div>
        </Container>
      </section>
    </>
  );
}
