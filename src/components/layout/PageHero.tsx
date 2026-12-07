import type { ReactNode } from 'react';
import { Breadcrumb, type BreadcrumbItem } from '@/components/common/Breadcrumb';
import { Container } from '@/components/common/Container';

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subheading?: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  children?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  subheading,
  description,
  breadcrumbs,
  children,
}: PageHeroProps) {
  return (
    <section className="border-b border-gold-500/20 bg-navy-900 py-14 sm:py-18 lg:py-20 text-white">
      <Container>
        <Breadcrumb items={breadcrumbs} theme="dark" />
        <div className="max-w-3xl">
          {eyebrow && (
            <div className="mb-3 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              <span aria-hidden="true" className="h-px w-6 bg-gold-500" />
              <span>{eyebrow}</span>
            </div>
          )}
          <h1 className="heading-page font-serif font-semibold text-white">{title}</h1>
          {subheading && (
            <p className="mt-3 font-serif text-lg sm:text-xl text-gold-400">{subheading}</p>
          )}
          {description && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory-100/85">
              {description}
            </p>
          )}
          {children && <div className="mt-6">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
