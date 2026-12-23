# StevenMorano.com personal-site strategy

Status: Approved and implemented

Original approval: July 29, 2026

Current revision: September 9, 2026

Canonical domain: `https://www.stevenmorano.com/`

## Purpose

StevenMorano.com is Steven Morano's durable, employer-facing professional portfolio and personal reputation hub. It should help recruiters, hiring managers, collaborators, and professional contacts quickly understand his marketing experience, technical fluency, and practical product work.

The site is not primarily a consulting funnel, scheduling page, traditional developer portfolio, or exhaustive autobiography.

## Positioning

The central story is:

> Marketing is my career. Technology is how I work.

Supporting principles:

- Lead with 12+ years across growth, marketing operations, ecommerce, digital acquisition, CRM, automation, and analytics.
- Show AI-assisted software building as evidence of product thinking, systems thinking, research, and practical problem-solving.
- Do not position Steven as a traditional software engineer or as the operator of a large consulting agency.
- Keep independent consulting accurate and secondary to the employment-oriented professional story.

## Audience outcome

After a short visit, a reader should understand that Steven:

- Has legitimate senior marketing experience and director-level responsibility.
- Has managed meaningful budgets, teams, systems, funnels, and growth programs.
- Learns unfamiliar technology quickly and investigates how systems work.
- Builds useful software and workflows with AI assistance.
- Is open to remote and hybrid marketing roles.

## Homepage structure

### Hero

- Exact-name identity and the headline “Marketing is my career. Technology is how I work.”
- A concise introduction covering growth, marketing operations, ecommerce, digital strategy, and practical AI-assisted building.
- Final supporting copy uses “Growth strategy / Marketing operations / AI & technology” and keeps the software-background disclaimer in the Projects section.
- A restrained availability label and direct paths to experience and projects.

### Career evidence and experience

- Keep metrics defensible and attached to real employment context.
- Present Smart Marketing Digital as an independent consulting practice for select engagements.
- Preserve Above Ave's leadership, operations, revenue, funnel, team, and growth outcomes.
- Include BASIS's multibrand ecommerce context and its focus on Autobrush during early growth.
- Keep Bolt Technology in the technical-origin story rather than overstating it as a current identity.

### Projects

The homepage presents exactly six equal-status projects in this order:

1. Field Atlas
2. HomeKeep
3. Threads Content Engine
4. Floorplan Digitizer & CAD Engine
5. CivicReceipt
6. ChatGPT Bulk Delete

Each card contains Steven-approved title, description, repository link, and exactly three category or technology badges. Use the supplied copy as the source of truth; do not inspect other repositories to invent details. Keep cards text-first unless Steven provides or approves accurate imagery.

### About

The About section connects technical curiosity to Steven's professional approach: understanding how systems work, finding friction, and building better solutions across marketing, operations, and software projects.

The former ADHD/community-building project and its project-specific references are intentionally absent from the homepage. Broader personal interests may remain when they are not framed as part of that removed project.

Use `Westchester, New York` for broad public location labels. More specific places may remain when they are necessary parts of truthful employment history.

### Connect

Primary destinations are LinkedIn, GitHub, X, and email. Smart Marketing Digital, Steve Labs, and the travel archive remain secondary. Do not restore the removed ADHD community link without an explicit decision.

## Visual direction

The approved direction is a dark, modern product portfolio with technical precision:

- Near-black and navy surfaces
- Restrained cool-blue and cyan accents
- Geist typography with JetBrains Mono interface labels
- Crisp borders, numbered section rails, generous spacing, and text-first cards
- A real portrait in About rather than the hero
- Three project columns on desktop, two on tablet, and one on phone
- Subtle CSS motion that respects reduced-motion preferences

Avoid glass-heavy dashboards, fake charts, fictional counters, generic AI-generated imagery, excessive glow, and long resume-like walls of text.

## Relationship to other sites

Smart Marketing Digital remains the consulting and lead-generation site. It is a secondary destination here and must not dominate the personal site's identity or calls to action. Steve Labs remains a separate experimental technology property.

## Technical principles

- Static-first Next.js App Router rendering
- Server Components by default
- No database, authentication, CMS, contact form, or unnecessary client runtime
- Centralized, typed content in `src/data/siteContent.ts`
- Local optimized imagery and semantic HTML
- Navigation and essential content that work without JavaScript
- Relevant Next.js 16 documentation consulted before framework changes

## Accessibility and performance

- Clear mobile content priority and reliable touch targets
- No horizontal overflow
- Visible keyboard focus and sufficient contrast
- One logical heading hierarchy
- No essential information conveyed only through motion, color, hover, or imagery
- Reduced-motion support
- Validation at phone, tablet, and desktop widths

## SEO and social sharing

The SEO goal is to establish the site as the authoritative result for Steven's name and professional identity, not to function as a national consulting lead-generation page.

Required signals include:

- Employer-facing title and descriptions
- Canonical `https://www.stevenmorano.com/` URL
- Crawlable server-rendered copy and an exact-name H1
- Sitemap, robots, icon, manifest, Open Graph, and X/Twitter metadata
- `WebSite`, `ProfilePage`, and `Person` structured data
- Consistent professional descriptions and public `sameAs` profiles
- No duplicate canonicals, accidental `noindex`, or unsupported claims

Post-release work should submit the canonical sitemap, request recrawling, align owned profiles, and add only useful first-hand project or professional content.

## Truthfulness and privacy

- Every public claim must be supportable in a professional conversation.
- Do not publish fictional metrics, mock dashboards, invented clients, or unverified technologies.
- Keep private repositories, accounts, personal financial information, health details, and family details private.
- Do not imply that six projects are six operating businesses.
- Present AI as leverage and a working method, not a substitute for marketing expertise.

## Acceptance criteria

- A first-time visitor quickly understands Steven's marketing specialty and technical differentiator.
- The homepage is scannable in roughly 60–90 seconds.
- Experience, projects, LinkedIn, GitHub, and email are easy to reach.
- Exactly six approved projects appear in the specified order with correct links and badges.
- Smart Marketing Digital remains secondary and the ADHD/community project is absent.
- Mobile navigation and all sections work comfortably.
- Metadata, structured data, sitemap, robots, and social previews use the canonical `www` origin.
- Lint, TypeScript, the production build, diff checks, and responsive browser review pass before release.

## Decision log

- Marketing remains the central identity; technology is the working method and differentiator.
- The homepage is an employer-facing professional portfolio, not a consulting sales page.
- The dark product-studio design remains approved.
- The six-project list replaces the former featured/supporting hierarchy.
- The ADHD/community-building homepage content and link were removed.
- Westchester replaces Rye Brook in general public-facing location labels outside job history.
- The canonical origin is `https://www.stevenmorano.com/`.
- Projects remain manually curated and text-first.
- The master resume remains private.
