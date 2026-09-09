# Developer guide

## Commands

```bash
npm run dev
npm run lint
npx tsc --noEmit --pretty false
npm run build
git diff --check
```

The development server uses port `3000` by default.

## First files to edit

- [`src/data/siteContent.ts`](../src/data/siteContent.ts): copy, metrics, roles, projects, tags, and links
- [`src/components/Portfolio.module.css`](../src/components/Portfolio.module.css): responsive layout and visual system
- [`src/app/layout.tsx`](../src/app/layout.tsx): site-wide metadata and fonts
- [`src/app/page.tsx`](../src/app/page.tsx): page order and structured data

## Content rules

1. Treat the site as Steven's employer-facing portfolio and reputation hub, not a consulting funnel.
2. Lead with growth, marketing operations, ecommerce, digital acquisition, and leadership.
3. Present technology, systems thinking, and AI-assisted building as professional differentiators.
4. Keep every metric, role, client reference, testimonial, and project claim truthful.
5. Never expose private repositories, profiles, or hosting and database dashboards.
6. Keep Smart Marketing Digital secondary.
7. Keep exactly six homepage projects in the approved order unless Steven explicitly changes it.
8. Do not restore the removed ADHD/community-building homepage content without an explicit request.

## Design rules

1. Preserve the near-black, navy, blue, and cyan palette.
2. Use Geist for display/body type and JetBrains Mono for interface labels.
3. Keep the numbered section rail coherent with navigation.
4. Keep projects text-first unless Steven supplies or approves accurate screenshots.
5. Use thin custom SVG icons instead of adding a large icon dependency.
6. Maintain three, two, and one project columns at desktop, tablet, and phone widths.
7. Maintain strong layouts at 390px, around 768px, and standard desktop widths.

## Technical rules

1. Read the relevant local Next.js 16 documentation before changing framework behavior.
2. Prefer Server Components and ordinary HTML navigation.
3. Keep client JavaScript out unless an interaction genuinely requires it.
4. Respect `prefers-reduced-motion`.
5. Use `next/image` for raster site assets.
6. Keep `https://www.stevenmorano.com/` consistent across canonical and discoverability metadata.
7. Run the complete validation and browser-review checklist before pushing.
