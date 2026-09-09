# Antigravity / Codex project guide

This repository contains Steven Morano's employer-facing professional portfolio and personal reputation site.

## Commands

```bash
npm run dev
npm run lint
npx tsc --noEmit --pretty false
npm run build
git diff --check
```

## Product direction

- Lead with growth, marketing operations, ecommerce, digital acquisition, leadership, and execution.
- Use AI-assisted software projects to demonstrate technical fluency, systems thinking, and practical problem-solving.
- Keep Smart Marketing Digital secondary; this site is not a consulting landing page or booking funnel.
- Preserve the approved six-project order: Field Atlas, HomeKeep, Threads Content Engine, Floorplan Digitizer & CAD Engine, CivicReceipt, and ChatGPT Bulk Delete.
- Do not restore the removed ADHD/community-building project to the homepage unless Steven explicitly requests it.
- Never invent metrics, clients, testimonials, project functionality, or technologies.

## Visual direction

- Dark product-studio aesthetic
- Near-black and navy surfaces with restrained blue and cyan signals
- Geist display/body type and JetBrains Mono interface labels
- Numbered section rail and crisp bordered cards
- Authentic About portrait and text-first project cards
- Three-column desktop, two-column tablet, and one-column mobile project grid

Avoid pale editorial styling, neon dashboards, glass-heavy bento layouts, generic AI-agency visuals, and invented product screenshots.

## Key files

- `src/data/siteContent.ts`: content, evidence, projects, and links
- `src/components/Portfolio.module.css`: layout and design system
- `src/app/layout.tsx`: metadata and fonts
- `src/app/page.tsx`: page composition and structured data
- `documents/PERSONAL_SITE_REDESIGN.md`: approved strategy
- `documents/ARCHITECTURE.md`: current technical architecture

## Implementation rules

- Read the relevant local Next.js 16 guide under `node_modules/next/dist/docs/` before changing framework behavior.
- Prefer Server Components, semantic HTML, and navigation that works without client JavaScript.
- Use custom thin SVG icons rather than adding a large icon dependency.
- Respect reduced-motion preferences and maintain visible keyboard focus.
- Keep the canonical production URL at `https://www.stevenmorano.com/` across metadata, structured data, sitemap, and robots.
- Run lint, TypeScript, the production build, `git diff --check`, and responsive browser review before pushing.
