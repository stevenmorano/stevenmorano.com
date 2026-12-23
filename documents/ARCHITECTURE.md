# Architecture

## Rendering model

The site is a statically generated Next.js 16 App Router portfolio with three route layers:

- `/` (`src/app/page.tsx`): Employer-facing homepage with Hero, Career Scope (`Proof`), Professional Experience (`Experience`), curated 6-item Featured Portfolio (`Projects`), `About`, and `Connect`.
- `/portfolio` (`src/app/portfolio/page.tsx`): Dedicated visual portfolio with client-side type/category filtering (`PortfolioCatalog.tsx`) and an Aggregated Technology Showcase.
- `/portfolio/[slug]` (`src/app/portfolio/[slug]/page.tsx`): Statically generated (`generateStaticParams`, `dynamicParams = false`) detail pages with per-item `generateMetadata`, structured Problem / Solution / Contribution sections, verified technical breakdowns (distinguishing application stack from development tools), screenshots, and reduced-motion-safe video demos (`ReducedMotionVideo.tsx`).

Client boundaries are kept minimal (`Navigation.tsx`, `PortfolioCatalog.tsx`, `ReducedMotionVideo.tsx`); all primary content and metadata remain server-rendered and statically built.

## Content model

- [`src/data/siteContent.ts`](../src/data/siteContent.ts): Identity, target career areas, verified career scope metrics, multi-position work history (including Bolt Technology Corp. / Teledyne Marine), About narrative, and profile links.
- [`src/data/portfolio.ts`](../src/data/portfolio.ts): Reusable typed portfolio catalog supporting both independent software/AI projects (`kind: "project"`) and professional case studies (`kind: "case-study"`), multi-category tagging, optional repo/live URLs, verified technical breakdowns, and the aggregated technology showcase.

## Design system & accessibility

- Dark product-studio palette in [`src/app/globals.css`](../src/app/globals.css) and [`src/components/Portfolio.module.css`](../src/components/Portfolio.module.css) with WCAG AA-compliant contrast (`--text-faint: #8796ab`).
- Geist display/body typography and JetBrains Mono interface labels.
- Responsive breakpoints at `1020px`, `820px` (labeled mobile navigation menu), and `680px`.
- Respects `prefers-reduced-motion` across CSS transitions and embedded `<video>` demos.

## Assets

- Portrait: `public/images/steven-morano.png`
- Visual portfolio media: `public/portfolio/<slug>/*.webp` (and selective `.webm` demos), captured from local apps using sanitized/synthetic demo data or truthful architecture diagrams for private/case-study entries.

## SEO architecture

- Canonical production origin: `https://www.stevenmorano.com/`.
- `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/portfolio/page.tsx`, `src/app/portfolio/[slug]/page.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/manifest.ts`, and `src/app/opengraph-image.tsx` all align on `10+ years` positioning and the canonical `www` origin.
