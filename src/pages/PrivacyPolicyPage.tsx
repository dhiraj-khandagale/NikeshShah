import { AlertCircle } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { SEO } from '@/components/common/SEO';
import { PageHero } from '@/components/layout/PageHero';
import { features } from '@/config/site.config';
import { profile } from '@/data/profile';
import { getRouteMeta } from '@/utils/seo';

export function PrivacyPolicyPage() {
  const meta = getRouteMeta('/privacy-policy', features);

  return (
    <>
      <SEO title={meta.title} description={meta.description} path="/privacy-policy" />

      <PageHero
        eyebrow="Governance"
        title="Privacy Policy"
        description="Draft privacy notice reflecting the actual technical implementation of this static website."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl space-y-8 text-base leading-relaxed text-slate-700">
            <div className="flex items-start gap-3 rounded-sm border border-gold-500/40 bg-ivory-50 p-5 text-sm">
              <AlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
              <div>
                <p className="font-semibold text-navy-900">Draft Notice — Pending Owner Review</p>
                <p className="mt-1">
                  This Privacy Policy is a draft aligned with the website&apos;s current static
                  implementation and requires review and final approval by CA. Nikesh Shah prior to
                  public launch.
                </p>
              </div>
            </div>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl font-semibold text-navy-900">
                1. Static Website Functionality
              </h2>
              <p>
                This website operates as a static informational frontend application. It does not
                provide user registration, visitor accounts, login portals, payment processing, or
                server-side database collection of personal, financial, tax, or identity records.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl font-semibold text-navy-900">
                2. Hosting Infrastructure &amp; Server Logs
              </h2>
              <p>
                When you access pages on this website, the static hosting provider (such as Vercel
                or Netlify, once deployed) may automatically process standard technical request
                metadata—including IP addresses, browser user-agent strings, requested URLs, and
                timestamps—in operational access logs for security, reliability, and diagnostics in
                accordance with the hosting provider&apos;s privacy practices.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl font-semibold text-navy-900">
                3. Cookies and Analytics
              </h2>
              <p>
                By default, this website does not embed third-party advertising trackers or external
                analytics scripts. No non-essential first-party tracking cookies are set by the
                application.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl font-semibold text-navy-900">
                4. Embedded YouTube Media
              </h2>
              <p>
                Where educational video lectures are enabled and embedded, playback utilizes
                YouTube&apos;s privacy-enhanced mode (<code>youtube-nocookie.com</code>) and loads
                only after you explicitly choose to play a lecture. Once loaded, YouTube / Google
                may process technical and interaction information subject to Google&apos;s own
                privacy policy.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl font-semibold text-navy-900">
                5. External Website Links &amp; Communication Channels
              </h2>
              <p>
                This website contains links to external official portals (such as ICAI, Income Tax
                Department, GST Portal, MCA, RBI, and SEBI) as well as external communication
                platforms (LinkedIn, and where approved, YouTube and Telegram). Any information you
                voluntarily share through external platforms or third-party links is governed by the
                respective platform&apos;s terms and privacy policies.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-2xl font-semibold text-navy-900">
                6. Privacy Enquiries
              </h2>
              <p>
                {profile.email ? (
                  <>
                    For enquiries regarding this policy, please contact{' '}
                    <a
                      href={`mailto:${profile.email}`}
                      className="font-medium text-navy-900 underline decoration-gold-500 underline-offset-4"
                    >
                      {profile.email}
                    </a>
                    .
                  </>
                ) : (
                  'Dedicated email contact details for privacy enquiries will be published here once confirmed and supplied by the website owner.'
                )}
              </p>
            </section>
          </div>
        </Container>
      </section>
    </>
  );
}
