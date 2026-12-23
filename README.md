# Steven Morano — Personal Website

The source for [www.stevenmorano.com](https://www.stevenmorano.com/), Steven Morano's employer-facing professional portfolio.

The site presents Steven as a growth and marketing-operations leader whose technical fluency, systems thinking, and AI-assisted product work complement more than 12 years of marketing experience. It is intentionally distinct from the consulting-focused Smart Marketing Digital site.

## Current status

- `main` is the production branch and deploys through Vercel.
- The homepage uses a dark, technology-forward product-studio design.
- The September 2026 content release refreshes the professional positioning, experience copy, About narrative, featured projects, location, SEO metadata, and final homepage wording.
- Start with [`documents/NEXT_SESSION.md`](documents/NEXT_SESSION.md) before making another release.

## Positioning

- Lead with growth, marketing operations, ecommerce, digital acquisition, and leadership.
- Use technology and AI-assisted building as evidence of practical problem-solving, not as a claim that Steven is a traditional software engineer.
- Present independent consulting accurately as a selective practice, not the site's primary purpose.
- Keep calls to action focused on experience, projects, LinkedIn, GitHub, and email rather than a sales funnel.

The complete strategy and content rules live in [`documents/PERSONAL_SITE_REDESIGN.md`](documents/PERSONAL_SITE_REDESIGN.md).

## Technology

- Next.js 16 App Router
- React 19
- TypeScript
- CSS Modules and global CSS
- `next/image` for optimized local imagery
- `next/font` with Geist and JetBrains Mono
- Static metadata routes for robots, sitemap, manifest, icon, and Open Graph imagery

The homepage is composed of React Server Components. Ordinary anchor links provide navigation without client-side state.

## Project structure

```text
public/
  images/                  Portrait
  projects/                Legacy captures retained for reference
src/
  app/
    layout.tsx             Fonts, global metadata, and page shell
    page.tsx               Homepage composition and JSON-LD
    globals.css            Reset, tokens, and global behavior
    icon.svg               Site icon
    manifest.ts            Web app metadata
    opengraph-image.tsx    Generated social-sharing image
    robots.ts              robots.txt
    sitemap.ts             sitemap.xml
  components/
    Navigation.tsx         Desktop and numbered mobile navigation
    Hero.tsx               Identity and positioning
    Proof.tsx              Career evidence
    Experience.tsx         Capabilities and professional history
    Projects.tsx           Six equal-status featured project cards
    About.tsx              Portrait, personal story, and technical origin
    Connect.tsx            Professional and secondary links
    Footer.tsx             Site footer
    Portfolio.module.css   Responsive dark product-studio design system
  data/
    siteContent.ts         Canonical editable content source
```

## Featured projects

The homepage presents exactly six projects, in this order:

1. Field Atlas
2. HomeKeep
3. Threads Content Engine
4. Floorplan Digitizer & CAD Engine
5. CivicReceipt
6. ChatGPT Bulk Delete

Project descriptions, repository links, and three badges per card are maintained in [`src/data/siteContent.ts`](src/data/siteContent.ts). Do not infer project claims from repository contents when Steven supplies approved copy.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation and publishing

Run all checks before pushing:

```bash
npm run lint
npx tsc --noEmit --pretty false
npm run build
git diff --check
```

Review the homepage at desktop, tablet, and phone widths, including browser-console output and horizontal overflow. Push `main`, verify the Vercel deployment, and confirm the public domain serves the intended title and content.

## Documentation

- [`documents/NEXT_SESSION.md`](documents/NEXT_SESSION.md) — current handoff and publishing checklist
- [`documents/PERSONAL_SITE_REDESIGN.md`](documents/PERSONAL_SITE_REDESIGN.md) — positioning, content, and design strategy
- [`documents/ARCHITECTURE.md`](documents/ARCHITECTURE.md) — rendering, content, responsive, and SEO architecture
- [`documents/ANTIGRAVITY.md`](documents/ANTIGRAVITY.md) — implementation guardrails
- [`documents/ROADMAP.md`](documents/ROADMAP.md) — prioritized follow-up work
- [`documents/SEO_AUDIT_2026-07-29.md`](documents/SEO_AUDIT_2026-07-29.md) — historical audit with a September 2026 current-state addendum

## Project handoff

- [Project status](PROJECT_STATUS.md) records the current milestone, verification, and first next step.
- [Project instructions](AGENTS.md) apply to Codex and Antigravity.
