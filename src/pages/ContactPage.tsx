import { Mail, MapPin, Phone, ShieldCheck, User } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SocialLinks } from '@/components/common/SocialLinks';
import { SEO } from '@/components/common/SEO';
import { PageHero } from '@/components/layout/PageHero';
import { features } from '@/config/site.config';
import { profile } from '@/data/profile';
import { getRouteMeta } from '@/utils/seo';

export function ContactPage() {
  const meta = getRouteMeta('/contact', features);

  return (
    <>
      <SEO title={meta.title} description={meta.description} path="/contact" />

      <PageHero
        eyebrow="Communication Channels"
        title="Contact Information"
        description="Professional contact details and approved communication channels for CA. Nikesh Shah."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section className="border-b border-border-200 bg-white py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-5">
                <SectionHeading
                  eyebrow="Verified Particulars"
                  title="Direct Information"
                  description="Only verified and approved contact details are published here."
                />

                <div className="divide-y divide-border-200 rounded-sm border border-border-200 bg-ivory-50/60">
                  <div className="flex items-start gap-3.5 p-5">
                    <User aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-500">
                        Name &amp; Designation
                      </p>
                      <p className="mt-1 font-medium text-navy-900">
                        {profile.name} — {profile.designation}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-5">
                    <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-500">
                        Location
                      </p>
                      <p className="mt-1 font-medium text-navy-900">{profile.location}</p>
                    </div>
                  </div>

                  {profile.email && (
                    <div className="flex items-start gap-3.5 p-5">
                      <Mail aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-500">
                          Email
                        </p>
                        <a
                          href={`mailto:${profile.email}`}
                          className="mt-1 inline-block font-medium text-navy-900 underline decoration-gold-500 underline-offset-4 hover:text-navy-800"
                        >
                          {profile.email}
                        </a>
                      </div>
                    </div>
                  )}

                  {profile.phone && (
                    <div className="flex items-start gap-3.5 p-5">
                      <Phone aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-500">
                          Phone
                        </p>
                        <a
                          href={`tel:${profile.phone}`}
                          className="mt-1 inline-block font-medium text-navy-900 underline decoration-gold-500 underline-offset-4 hover:text-navy-800"
                        >
                          {profile.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {profile.officeAddress && (
                    <div className="flex items-start gap-3.5 p-5">
                      <MapPin
                        aria-hidden="true"
                        className="mt-0.5 h-5 w-5 shrink-0 text-gold-600"
                      />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-500">
                          Office Address
                        </p>
                        <p className="mt-1 text-sm text-navy-900">{profile.officeAddress}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-start gap-3 rounded-sm border border-gold-500/30 bg-ivory-50 p-4 text-xs leading-relaxed text-slate-700">
                  <ShieldCheck
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                  />
                  <p>
                    Please do not share confidential financial documents, PAN details, Aadhaar
                    numbers, or bank information through public social channels.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <h2 className="font-serif text-2xl font-semibold text-navy-900">
                  Official Public Channels
                </h2>
                <p className="mt-2 text-sm text-slate-700">
                  Use the verified external channels below to connect professionally or follow
                  approved academic updates.
                </p>
                <div className="mt-6">
                  <SocialLinks showDescriptions />
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
