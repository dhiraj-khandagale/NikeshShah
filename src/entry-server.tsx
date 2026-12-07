import { Writable } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { features, isRouteEnabled, siteConfig } from './config/site.config';
import { buildPersonJsonLd, getRouteMeta } from './utils/seo';

const ALL_ROUTES = [
  '/',
  '/about',
  '/professional-profile',
  '/afm',
  '/lectures',
  '/resources',
  '/workshops',
  '/entrepreneurship',
  '/contact',
  '/privacy-policy',
  '/disclaimer',
];

export function getPrerenderConfig() {
  return {
    enabledRoutes: ALL_ROUTES.filter((route) => isRouteEnabled(route, features)),
    allowIndexing: siteConfig.allowIndexing,
    domain: siteConfig.domain,
  };
}

export function renderRoute(url: string): Promise<{
  html: string;
  title: string;
  description: string;
  personSchema: string | null;
}> {
  const meta = getRouteMeta(url, features);
  const includePersonSchema = url === '/' || url === '/about' || url === '/professional-profile';
  const personSchema = includePersonSchema ? JSON.stringify(buildPersonJsonLd(features)) : null;

  return new Promise((resolve, reject) => {
    let html = '';
    const writable = new Writable({
      write(chunk, _encoding, callback) {
        html += chunk.toString();
        callback();
      },
      final(callback) {
        callback();
        resolve({
          html,
          title: meta.title,
          description: meta.description,
          personSchema,
        });
      },
    });

    const { pipe } = renderToPipeableStream(
      <StaticRouter location={url}>
        <App />
      </StaticRouter>,
      {
        onAllReady() {
          pipe(writable);
        },
        onError(err) {
          reject(err);
        },
      },
    );
  });
}
