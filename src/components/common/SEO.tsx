import { useEffect } from 'react';
import { features, siteConfig } from '@/config/site.config';
import { buildPersonJsonLd } from '@/utils/seo';

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  noindex?: boolean;
  includePersonSchema?: boolean;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SEO({
  title,
  description,
  path = '/',
  noindex = false,
  includePersonSchema = false,
}: SEOProps) {
  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', 'website');

    if (noindex || !siteConfig.allowIndexing) {
      upsertMeta('name', 'robots', 'noindex, nofollow');
    } else {
      const existingRobots = document.head.querySelector('meta[name="robots"]');
      existingRobots?.remove();
    }

    const existingCanonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (siteConfig.domain) {
      const canonicalHref = `${siteConfig.domain.replace(/\/$/, '')}${path === '/' ? '/' : path}`;
      if (existingCanonical) {
        existingCanonical.href = canonicalHref;
      } else {
        const link = document.createElement('link');
        link.rel = 'canonical';
        link.href = canonicalHref;
        document.head.appendChild(link);
      }
      upsertMeta('property', 'og:url', canonicalHref);
    } else {
      existingCanonical?.remove();
    }

    const schemaId = 'person-structured-data';
    const existingScript = document.getElementById(schemaId);
    if (includePersonSchema) {
      const script = existingScript ?? document.createElement('script');
      script.id = schemaId;
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(buildPersonJsonLd(features));
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, path, noindex, includePersonSchema]);

  return null;
}
