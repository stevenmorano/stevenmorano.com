# Next session handoff

Last updated: September 9, 2026

## Release state

- Production site: [www.stevenmorano.com](https://www.stevenmorano.com/)
- Repository: [github.com/stevenmorano/stevenmorano.com](https://github.com/stevenmorano/stevenmorano.com)
- Production branch: `main`
- Hosting: Vercel
- The September 2026 release is employer-facing and centers growth marketing, marketing operations, ecommerce, digital acquisition, and AI-assisted technology.

## Decisions to preserve

1. This is Steven's professional portfolio and reputation site, not the Smart Marketing Digital sales site.
2. Marketing is the primary identity; technology and software projects demonstrate how Steven solves problems.
3. Do not position Steven as a traditional software engineer or imply a large consulting roster.
4. Preserve the dark product-studio direction: near-black, navy, blue, cyan, Geist, and JetBrains Mono.
5. Keep the portrait in the About section and project cards text-first.
6. Keep exactly six equal-status projects in this order: Field Atlas, HomeKeep, Threads Content Engine, Floorplan Digitizer & CAD Engine, CivicReceipt, and ChatGPT Bulk Delete.
7. Each project has exactly three approved badges. Do not infer or invent technologies.
8. Keep the ADHD/community-building project off the homepage.
9. Use `Westchester, New York` for broad public location references; retain more specific locations only when they are part of truthful job history.
10. Keep `https://www.stevenmorano.com/` as the canonical production URL.

## September 2026 release contents

- Removed repetition between the hero and Professional Experience heading.
- Updated Smart Marketing Digital's current title and practice description.
- Added the approved Autobrush context to the BASIS role.
- Refined the hero introduction and About narrative.
- Removed the ADHD/community-building homepage content and link without leaving an empty card.
- Replaced the project section with six approved project cards, repository URLs, descriptions, and badge sets.
- Updated general location references from Rye Brook to Westchester outside job history.
- Repositioned title, description, Open Graph, X/Twitter, and structured data for employers.
- Standardized canonical, sitemap, robots, author, and structured-data URLs on the `www` HTTPS origin.
- Completed the final copy refinement: updated the hero signature, AI-and-software capability description, Projects heading, and About opening paragraph while retaining the Projects disclaimer.

## Required validation

```bash
npm run lint
npx tsc --noEmit --pretty false
npm run build
git diff --check
```

Also review the homepage at 390px, about 768px, and desktop width. Confirm no horizontal overflow, no browser-console errors, exactly six project cards in a 1/2/3-column grid, working repository links, and the intended metadata in rendered HTML.

## Dependency caveat

The July 2026 handoff recorded 12 high-severity transitive audit findings involving `brace-expansion`, `postcss`, and `sharp`. Do not run `npm audit fix --force`; re-evaluate against current stable releases and review breaking changes normally.

## Recommended next work

1. Submit `https://www.stevenmorano.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
2. Request recrawling after the employer-facing metadata release.
3. Validate the live structured data and social-sharing preview.
4. Consider a concise, truthful downloadable public resume.
5. Add screenshots or case studies only when Steven supplies or approves accurate evidence.
6. Keep GitHub, LinkedIn, and other owned profiles aligned with the current positioning and canonical URL.

## Files to open first

- `src/data/siteContent.ts`
- `src/components/Projects.tsx`
- `src/components/About.tsx`
- `src/components/Portfolio.module.css`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `documents/ROADMAP.md`
