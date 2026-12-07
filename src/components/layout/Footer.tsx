import { ExternalLink, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/common/Container';
import { features, navigationItems } from '@/config/site.config';
import { profile } from '@/data/profile';
import { socialLinks } from '@/data/socialLinks';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const approvedNavLinks = navigationItems.filter(
    (item) => !item.featureKey || features[item.featureKey],
  );

  const visibleSocials = socialLinks.filter((item) => {
    if (item.id === 'linkedin') return true;
    if (item.id === 'youtube') return features.afmEducation || features.videoLectures;
    if (item.id === 'telegram') return features.telegramCommunity;
    return false;
  });

  return (
    <footer className="border-t border-gold-500/20 bg-navy-900 text-ivory-100">
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-serif text-2xl font-semibold text-white">{profile.name}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              {profile.designation}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory-100/80">
              Based in {profile.location}. Qualified as a Chartered Accountant from The Institute of
              Chartered Accountants of India (ICAI) and Bachelor of Commerce from Symbiosis College
              of Arts &amp; Commerce, Pune.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-sm text-ivory-100/85">
              <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-gold-400" />
              <span>{profile.location}</span>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {approvedNavLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-ivory-100/80 transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
              Approved Channels &amp; Governance
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {visibleSocials.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ivory-100/80 transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    <span>
                      {item.label} ({item.handle})
                    </span>
                    <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 text-gold-400" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  to="/resources"
                  className="text-ivory-100/80 transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Official Statutory Resources
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-ivory-100/80 transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/disclaimer"
                  className="text-ivory-100/80 transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs text-ivory-100/65 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} CA. Nikesh Shah. All rights reserved.</p>
          <p>Informational digital presence · Non-soliciting professional profile</p>
        </div>
      </Container>
    </footer>
  );
}
