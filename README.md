# CA. Nikesh Shah — Professional Website

A static, multi-page React + TypeScript web application designed as a dignified, non-soliciting, and compliant digital presence for **CA. Nikesh Shah** (Chartered Accountant, Finance Educator, Faculty Development Programme Trainer, and Co-Founder of 3Alpha Capital), based in Pune, Maharashtra, India.

> **Private Review Configuration:** This build is currently configured for private client review with all prepared sections enabled and search engine indexing disabled (`allowIndexing: false` in `src/config/site.config.ts`, `noindex, nofollow` meta tag, and `Disallow: /` in `public/robots.txt`). Before public launch, review the compliance checklist below and adjust `features` and `allowIndexing` as approved by the client.

---

## Technology Stack

- **Framework:** React 19 + TypeScript 5.9
- **Build Tool & Prerendering:** Vite 8 + Node build-time SSR prerendering (`scripts/prerender.mjs`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with custom editorial design tokens
- **Routing:** React Router DOM v7 (`BrowserRouter` + `StaticRouter` for prerendering)
- **Motion:** Framer Motion v15 (respecting `prefers-reduced-motion`)
- **Icons:** Lucide React + custom minimal SVG brand icons
- **Typography:** Locally bundled `@fontsource/playfair-display` and `@fontsource/manrope`
- **Code Quality:** ESLint 10 (flat config), TypeScript strict checks, Prettier

---

## Installation & Commands

### Prerequisites

- Node.js `20+` (verified on `v22.22.0`)
- npm `10+` (verified on `11.10.1`)

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npm run dev
```

### Code Quality & Verification

```bash
npm run typecheck     # TypeScript strict check
npm run lint          # ESLint check
npm run format        # Format codebase with Prettier
npm run format:check  # Verify formatting
```

### Production Build & Local Preview

```bash
npm run build         # Type-check, Vite client bundle, and SSR prerendering into dist/
npm run preview       # Serve dist/ locally for verification
```

---

## Project Folder Structure

```text
ca-nikesh-shah-website/
├── public/
│   ├── documents/                 # Approved downloadable PDFs (when supplied)
│   ├── fonts/                     # Optional custom font assets (fonts bundled via @fontsource)
│   ├── images/
│   │   ├── lectures/              # Optional local lecture assets
│   │   ├── profile/               # Approved professional photograph
│   │   └── resources/             # Optional resource assets
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/
│   └── prerender.mjs              # Build-time SSR HTML, metadata, and sitemap generator
├── src/
│   ├── components/
│   │   ├── common/                # Button, Container, SEO, Reveal, ProfileImage, etc.
│   │   ├── education/             # ResourceCard, FAQAccordion
│   │   ├── layout/                # Header, Desktop/MobileNavigation, Footer, PageHero
│   │   └── lectures/              # LectureCard, LectureFilters, VideoModal
│   ├── config/
│   │   └── site.config.ts         # Centralized feature/approval flags, navigation, route guards
│   ├── data/
│   │   ├── education.ts           # AFM topics, subject areas, teaching philosophy
│   │   ├── entrepreneurship.ts    # 3Alpha Capital factual overview
│   │   ├── faq.ts                 # Frequently asked questions
│   │   ├── lectures.ts            # CA Final AFM lecture dataset
│   │   ├── profile.ts             # Personal info, qualifications, roles, values
│   │   ├── resources.ts           # Official regulatory portals & study resource schema
│   │   ├── services.ts            # Proposed service categories (all disabled by default)
│   │   ├── socialLinks.ts         # LinkedIn, YouTube, Telegram links
│   │   └── workshops.ts           # Faculty development categories & event schema
│   ├── hooks/
│   │   └── useFocusTrap.ts        # Accessible modal/drawer focus trap & Escape handler
│   ├── layouts/
│   │   └── PageLayout.tsx         # Skip link, header, main landmark, footer, back-to-top
│   ├── pages/                     # Home, About, ProfessionalProfile, AFM, Lectures, Resources,
│   │                              # Workshops, Entrepreneurship, Contact, PrivacyPolicy, Disclaimer, 404
│   ├── routes/
│   │   └── AppRoutes.tsx          # Lazy-loaded routes protected by feature flags
│   ├── types/
│   │   └── index.ts               # Shared TypeScript interfaces
│   ├── utils/
│   │   ├── cn.ts
│   │   └── seo.ts                 # Route metadata & JSON-LD Person schema builder
│   ├── App.tsx
│   ├── entry-server.tsx           # SSR entry for prerender.mjs
│   ├── index.css                  # Tailwind v4 theme tokens & typography scale
│   └── main.tsx                   # Client hydration/mount + local font imports
├── eslint.config.js
├── netlify.toml
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## Content & Configuration Maintenance Guide

All factual content is centralized in `src/config/site.config.ts` and `src/data/*` so updates do not require editing page components. The same configuration governs both `npm run dev` and `npm run build`.

### 1. Update Professional Information

Edit `src/data/profile.ts`:

- `name`, `designation`, `location`, `district`, `employment`
- `membershipNumber`, `firmName`, `firmRegistrationNumber`, `yearsOfExperience` (set to strings once supplied; when `null`, they are automatically omitted from the UI)

### 2. Replace the Profile Photograph

1. Place the optimized image (WebP or AVIF recommended, e.g., `nikesh-shah.webp`) inside `public/images/profile/`.
2. Update `profile.profileImage` in `src/data/profile.ts`:
   ```ts
   profileImage: '/images/profile/nikesh-shah.webp',
   ```
3. When `profileImage` is `null` or fails to load, `ProfileImage` automatically renders a text-focused credential card without fake portraits.

### 3. Add Verified Contact Details

Edit `src/data/profile.ts`:

- `email`: e.g. `'contact@example.com'` (automatically enables a `mailto:` link on Contact and Privacy Policy pages)
- `phone`: e.g. `'+91-...'` (automatically enables a `tel:` link on the Contact page)
- `officeAddress`: e.g. `'...'` (displayed on the Contact page when non-null)

### 4. Add New Lectures & YouTube Video IDs

Edit `src/data/lectures.ts`:

- Each lecture uses the `Lecture` interface (`id`, `lectureNumber`, `title`, `originalTitle`, `description`, `duration`, `category`, `examSession`, `videoId`, `videoUrl`, `thumbnailUrl`, `fallbackThumbnailUrl`, `approved`).
- All 6 initial lectures from `https://www.youtube.com/@canikeshshah` are configured with their verified `videoId`, `videoUrl`, `maxresdefault.jpg` thumbnail, and `hqdefault.jpg` fallback.
- `LectureCard` displays each lecture's 16:9 thumbnail with a play overlay and duration badge, and `VideoModal` loads `https://www.youtube-nocookie.com/embed/<VIDEO_ID>?autoplay=0&rel=0` only after user interaction.

### 5. Add Educational Resources

Edit `src/data/resources.ts` (`studyResources` array) and place verified PDFs in `public/documents/`. Set `approved: true` on each verified entry and enable `downloadableResources: true` in `src/config/site.config.ts`.

### 6. Enable or Disable Sections for Public Publication

Edit `features` in `src/config/site.config.ts`:

```ts
export const features: FeatureFlags = {
  professionalProfile: true,
  professionalServices: false, // Also set enabled: true per service in src/data/services.ts
  afmEducation: true,
  videoLectures: true,
  facultyDevelopment: true,
  entrepreneurship: true,
  telegramCommunity: true,
  downloadableResources: false,
  contactForm: false,
  googleMaps: false,
};
```

- Setting any flag to `false` hides its navigation links, renders the custom 404 page on direct visits, and automatically excludes its route from `scripts/prerender.mjs` and the generated `sitemap.xml`.

---

## SEO Configuration

- **Private Review Non-Indexability:** Currently `siteConfig.allowIndexing` is `false`, `index.html` and all prerendered routes carry `<meta name="robots" content="noindex, nofollow" />`, and `public/robots.txt` is set to `Disallow: /`.
- **Build-Time Prerendering & Sitemap:** `npm run build` executes `scripts/prerender.mjs`, generating static HTML with route-specific `<title>`, `<meta name="description">`, Open Graph metadata, Person JSON-LD structured data, and `sitemap.xml` for every route enabled in `src/config/site.config.ts`.
- **Public Launch Steps:** Once the client approves public publication and confirms the official domain:
  1. Set `domain` in `src/config/site.config.ts` (e.g., `'https://canikeshshah.in'`).
  2. Set `allowIndexing: true` in `src/config/site.config.ts`.
  3. Update `public/robots.txt` from `Disallow: /` to `Allow: /` and uncomment the `Sitemap:` line.
  4. Re-run `npm run build` so `dist/` and `sitemap.xml` regenerate cleanly.

---

## Deployment Instructions (Vercel & Netlify)

Both `vercel.json` and `netlify.toml` are preconfigured with:

- Build command: `npm run build`
- Output directory: `dist`
- SPA fallback rewrite to `/index.html` (serving prerendered route HTML files directly when present)
- Security headers: `Content-Security-Policy` (restricting `frame-src` to `https://www.youtube-nocookie.com` and `img-src` to `'self'` and `https://i.ytimg.com`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, and `Permissions-Policy`.

Suggested domains for later owner evaluation (availability not verified):

- `canikeshshah.com`
- `nikeshshah.in`
- `canikeshshah.in`

---

## Testing Results & Known Limitations

### Verified Checks

- `npm run format:check`: Passed (`All matched files use Prettier code style!`).
- `npm run typecheck` (`tsc -b --noEmit`): Passed with 0 errors.
- `npm run lint` (`eslint .`): Passed with 0 errors and 0 warnings.
- `npm run build` (`tsc -b && vite build && node scripts/prerender.mjs`): Passed; generated production bundle, prerendered HTML for all 11 enabled routes (`/`, `/about`, `/professional-profile`, `/afm`, `/lectures`, `/resources`, `/workshops`, `/entrepreneurship`, `/contact`, `/privacy-policy`, `/disclaimer`), and updated `sitemap.xml`.
- Output verification (`verify_dist.mjs`): Confirmed exact per-route `<title>`, `<h1>`, `noindex, nofollow` meta tags, `Disallow: /` in `robots.txt`, and all 11 routes in `dist/sitemap.xml`.

### Known Limitations

- **Live Chrome / Lighthouse Testing:** Automated Chrome DevTools browser inspection could not execute in this environment because Chrome remote debugging (`chrome://inspect/#remote-debugging`) was not active. Visual inspection across viewports (`320px`–`1920px`), interactive modal/accordion checks, and Lighthouse audits should be run in Chrome before public launch.
- **Profile Photograph Source:** `public/images/profile/nikesh-shah.webp` (`900x900`, WebP) was sourced from the official public YouTube channel (`https://www.youtube.com/@canikeshshah`) for private review. Confirm owner approval or replace with a direct studio upload before public deployment.

---

## Information Awaiting Client Supply / Approval

- Owner confirmation / high-resolution studio replacement for the profile photograph (`public/images/profile/nikesh-shah.webp`)
- Official logo (if permitted under ICAI guidelines)
- Verified professional email address, phone number, and complete office address
- ICAI membership number & firm registration details (if applicable)
- Confirmed list of professional services (`src/data/services.ts`)
- Years of professional experience
- Teaching institution names & approved FDP workshop details (`src/data/workshops.ts`)
- Approved 3Alpha Capital corporate details (`src/data/entrepreneurship.ts`)
- Approved downloadable study resources (`src/data/resources.ts`)
- Final confirmed domain name (`src/config/site.config.ts`)
- Final owner approval of Privacy Policy (`PrivacyPolicyPage.tsx`) and Disclaimer (`DisclaimerPage.tsx`)

---

## Pre-Publication Compliance Checklist

Before publishing this website to a public domain, complete every item below:

- [ ] **ICAI Code of Ethics Review:** Review the applicable ICAI Code of Ethics—including the revised edition effective **1 April 2026**—and current ICAI website/advertisement guidelines at [https://www.icai.org/](https://www.icai.org/).
- [ ] **Feature Flag Audit:** Confirm which sections (`afmEducation`, `videoLectures`, `facultyDevelopment`, `entrepreneurship`, `telegramCommunity`) are permissible to publish alongside practicing CA credentials in `src/config/site.config.ts`.
- [ ] **Factual Accuracy Verification:** Confirm exact spelling of qualifications, location, roles, and any newly added contact details, membership numbers, or firm registration numbers.
- [ ] **No Prohibited Claims:** Verify zero "best/top/leading" claims, zero return/exam/tax guarantees, zero fabricated testimonials, zero client names/logos, and zero unauthorized ICAI/government emblems.
- [ ] **Legal & Governance Approval:** Review and approve the final text of the **Privacy Policy** (`/privacy-policy`) and **Disclaimer** (`/disclaimer`).
- [ ] **Indexing & Domain Configuration:** Set `domain` and `allowIndexing: true` in `src/config/site.config.ts`, update `public/robots.txt`, and rebuild before public deployment.
- [ ] **Post-Build Browser & Accessibility QA:** Run keyboard-only navigation, screen-reader spot checks, responsive checks (`320px`–`1920px`), and Lighthouse audits in Chrome against `npm run preview`.
