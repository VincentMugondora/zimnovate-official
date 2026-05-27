# Zimnovate — Complete Project Brief
> African-First Digital Agency Website · Astro + Tailwind + TypeScript
> Version 1.0 — Use this document as your single source of truth and paste the Claude Prompt section directly into every new chat session.

---

## Table of Contents
1. [Product Requirements Document (PRD)](#1-product-requirements-document)
2. [Information Architecture](#2-information-architecture)
3. [Technical Architecture](#3-technical-architecture)
4. [Project File Structure](#4-project-file-structure)
5. [Performance Guide](#5-performance-guide)
6. [SEO Guide](#6-seo-guide)
7. [Linting & Code Quality](#7-linting--code-quality)
8. [Best-Practice Rules](#8-best-practice-rules)
9. [Claude Prompt (copy-paste ready)](#9-claude-prompt)

---

## 1. Product Requirements Document

### 1.1 One-Line Summary
Zimnovate is the marketing and lead-generation website for an African digital agency that sells branding, UI/UX, web development, and digital marketing — built to be fast on slow networks, rank high in search, and convert visitors into paying clients.

### 1.2 Business Goals
| Priority | Goal | Metric |
|---|---|---|
| 1 | Convert visitors to inquiries | Form submissions + WhatsApp taps |
| 2 | Rank for service + educational keywords | Organic search impressions |
| 3 | Demonstrate capability | Portfolio / case study views |
| 4 | Build trust | Time on page, return visits |
| 5 | Prove performance | Core Web Vitals scores |

### 1.3 Target Users
**Primary** — African SMEs, startups, founders, and NGOs that need branding, websites, or digital growth systems. They are often on mobile, sometimes on 3G, and price-sensitive but quality-aware.

**Secondary** — Partners, referrers, and international prospects comparing agencies.

### 1.4 Scope — V1 Pages
| Page | Purpose |
|---|---|
| Home | Convert — hero, problem, services, proof, CTA |
| Services (parent) | Explain the full service suite |
| Branding | Deep-dive service page |
| UI/UX Design | Deep-dive service page |
| Web Development | Deep-dive service page |
| Digital Marketing | Deep-dive service page |
| Work / Case Studies | Prove with real results |
| Pricing | Filter — qualify leads before they call |
| Insights / Blog | Rank for educational keywords |
| About | Build trust |
| Contact | Close |
| Free Audit (lead magnet) | Capture top-of-funnel leads |

**Out of scope for V1:** User accounts, client dashboards, e-commerce, custom CMS backend.

### 1.5 Functional Requirements
- Contact and quote request forms (Netlify Forms or Formspree — no custom server)
- WhatsApp floating button with pre-filled message
- Booking link (Calendly embed or direct link)
- Portfolio / case study browsing with optional category filter
- Blog publishing via Astro content collections
- Per-page SEO metadata (title, description, OG, canonical)
- Mobile-first responsive layouts at 375 px, 768 px, 1280 px, 1440 px
- Reusable section components across pages
- Responsive, optimized images (WebP, AVIF)
- Analytics (Google Analytics 4 or Plausible — lightweight)

### 1.6 Non-Functional Requirements
- Lighthouse Performance ≥ 90 on mobile
- Largest Contentful Paint < 2.5 s on 4G
- Cumulative Layout Shift < 0.1
- Interaction to Next Paint < 200 ms
- Total JavaScript shipped to browser < 50 KB (gzip)
- WCAG 2.1 AA accessibility
- Works without JavaScript for all content pages
- Build must complete in < 60 s
- Zero broken links at deploy

---

## 2. Information Architecture

### 2.1 Navigation (desktop top bar)
```
Logo | Services ▾ | Work | Pricing | Insights | About | Contact [CTA button]
```

### 2.2 Services Mega-Drop or Sub-nav
```
Branding · UI/UX Design · Web Development · Digital Marketing
```

### 2.3 Footer Columns
```
Zimnovate  |  Services       |  Company    |  Connect
Tagline    |  Branding       |  About      |  WhatsApp
           |  UI/UX          |  Work       |  Email
           |  Web Dev        |  Pricing    |  LinkedIn
           |  Marketing      |  Insights   |  Instagram
           |  Free Audit     |  Contact    |
```

### 2.4 Homepage Section Order
1. **Hero** — headline, sub-headline, primary CTA (Get a Free Audit), secondary CTA (View Work)
2. **Problem** — the African web constraint reality (slow networks, expensive data, poor mobile UX)
3. **Services Overview** — 4 cards, each linking to the service page
4. **Why Zimnovate** — 3–4 differentiators with icons
5. **Case Study Previews** — 2–3 featured projects
6. **Our Process** — numbered steps
7. **Testimonials** — 3 client quotes
8. **Final CTA** — "Ready to grow?" banner with form or button

---

## 3. Technical Architecture

### 3.1 Stack
| Layer | Choice | Reason |
|---|---|---|
| Framework | Astro 4 | Islands architecture, zero-JS-by-default, content collections, file routing |
| Styling | Tailwind CSS 3 | Utility-first, tree-shaken, no runtime CSS |
| Language | TypeScript (strict) | Type-safe content schemas, safer component props |
| Content | Astro Content Collections | Blog, case studies, services — typed schema per collection |
| Forms | Netlify Forms or Formspree | No backend required |
| Analytics | Plausible (preferred) or GA4 | Lightweight, privacy-first option |
| Deployment | Netlify or Vercel (static output) | CDN edge, atomic deploys, free tier |
| Images | Astro `<Image />` + `<Picture />` | Automatic WebP/AVIF, responsive srcset |
| Icons | Astro Icon + Iconify | SVG, zero-runtime |
| Fonts | Self-hosted via Fontsource | No Google Fonts DNS lookup |

### 3.2 Rendering Strategy
```
Static (SSG) by default — all content pages
Islands        — only for: quote calculator, filterable portfolio, accordion FAQ, mobile menu
No SSR         — avoid unless a page truly requires server data
```

### 3.3 Component Strategy
```
src/
  components/
    layout/       → Header.astro, Footer.astro, BaseLayout.astro
    sections/     → Hero.astro, Services.astro, CaseStudies.astro, Testimonials.astro …
    ui/           → Button.astro, Card.astro, Badge.astro, SectionHeading.astro
    islands/      → MobileMenu.tsx, ContactForm.tsx, PortfolioFilter.tsx  ← JS lives here ONLY
```

### 3.4 Content Collections Schema
```typescript
// src/content/config.ts

import { z, defineCollection } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().max(160),
    pubDate: z.date(),
    author: z.string(),
    tags: z.array(z.string()),
    image: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const caseStudies = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    client: z.string(),
    industry: z.string(),
    services: z.array(z.string()),
    result: z.string(),       // "3× organic traffic in 4 months"
    thumbnail: z.string(),
    featured: z.boolean().default(false),
    pubDate: z.date(),
  }),
});

const services = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    icon: z.string(),
    order: z.number(),
  }),
});

export const collections = { blog, caseStudies, services };
```

### 3.5 Astro Config
```javascript
// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react'; // only for islands

export default defineConfig({
  site: 'https://zimnovate.com', // REQUIRED for canonical + sitemap
  output: 'static',
  integrations: [
    tailwind({ applyBaseStyles: false }),
    sitemap(),
    react(),
  ],
  image: {
    domains: [],       // restrict remote image domains
    remotePatterns: [],
  },
});
```

### 3.6 BaseLayout Pattern
```astro
---
// src/layouts/BaseLayout.astro
interface Props {
  title: string;
  description: string;
  image?: string;
  canonical?: string;
  noindex?: boolean;
}
const { title, description, image, canonical, noindex } = Astro.props;
const canonicalURL = canonical ?? new URL(Astro.url.pathname, Astro.site);
---
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonicalURL} />
    {noindex && <meta name="robots" content="noindex, nofollow" />}
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    {image && <meta property="og:image" content={image} />}
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <!-- Preload critical font -->
    <link rel="preload" href="/fonts/YourFont.woff2" as="font" type="font/woff2" crossorigin />
    <slot name="head" />
  </head>
  <body>
    <slot />
  </body>
</html>
```

---

## 4. Project File Structure

```
zimnovate/
├── public/
│   ├── fonts/                  ← self-hosted woff2 files
│   ├── images/                 ← static assets not processed by Astro
│   ├── favicon.ico
│   └── robots.txt
├── src/
│   ├── content/
│   │   ├── config.ts           ← collection schemas
│   │   ├── blog/               ← .md / .mdx files
│   │   ├── case-studies/
│   │   └── services/
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   └── BlogLayout.astro
│   ├── pages/
│   │   ├── index.astro         ← Home
│   │   ├── services/
│   │   │   ├── index.astro
│   │   │   ├── branding.astro
│   │   │   ├── ui-ux.astro
│   │   │   ├── web-development.astro
│   │   │   └── digital-marketing.astro
│   │   ├── work/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro    ← dynamic case study pages
│   │   ├── insights/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   ├── pricing.astro
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   ├── free-audit.astro
│   │   └── 404.astro
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.astro
│   │   │   ├── Footer.astro
│   │   │   └── Navigation.astro
│   │   ├── sections/
│   │   │   ├── Hero.astro
│   │   │   ├── Problem.astro
│   │   │   ├── ServicesGrid.astro
│   │   │   ├── WhyUs.astro
│   │   │   ├── CaseStudyPreviews.astro
│   │   │   ├── Process.astro
│   │   │   ├── Testimonials.astro
│   │   │   └── FinalCTA.astro
│   │   ├── ui/
│   │   │   ├── Button.astro
│   │   │   ├── Card.astro
│   │   │   ├── SectionHeading.astro
│   │   │   ├── Badge.astro
│   │   │   └── WhatsAppButton.astro
│   │   └── islands/            ← React/Preact, client:* directive ONLY here
│   │       ├── MobileMenu.tsx
│   │       ├── ContactForm.tsx
│   │       └── PortfolioFilter.tsx
│   ├── styles/
│   │   └── global.css          ← @tailwind directives + CSS custom properties
│   └── utils/
│       ├── seo.ts              ← helper to build page meta
│       └── date.ts
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
├── .eslintrc.cjs
├── .prettierrc
└── package.json
```

---

## 5. Performance Guide

### 5.1 Golden Rules
1. **Default to zero JavaScript.** Every island you add is a deliberate, justified decision.
2. **Measure first, optimize after.** Run Lighthouse on mobile before assuming a problem.
3. **The biggest gains are structural** — static output, no unused JS, correct image formats.

### 5.2 JavaScript Budget
| Concern | Target |
|---|---|
| Total JS (gzip) | < 50 KB |
| Per-island JS (gzip) | < 15 KB |
| Third-party scripts | 0 unless business-critical |
| Analytics script | < 5 KB (use Plausible) |

### 5.3 Image Rules
- Use `<Image />` for single images (generates WebP + correct dimensions)
- Use `<Picture />` for art-directed or hero images (generates AVIF + WebP fallback)
- Always provide `width` and `height` to prevent layout shift
- Always provide meaningful `alt` text
- Compress source images to < 500 KB before importing
- Hero image: max 1400 px wide, < 150 KB after optimization
- Lazy-load everything below the fold (`loading="lazy"`)
- Never autoplay video as a background — use a poster image instead

### 5.4 Font Rules
- Self-host all fonts (no Google Fonts DNS lookup)
- One font family maximum (2 weights: regular + bold, or regular + semibold)
- Preload the primary woff2 in `<head>`
- Use `font-display: swap`
- Subset fonts to Latin + common African characters only

### 5.5 CSS Rules
- No CSS-in-JS
- No animation libraries (Framer Motion, GSAP) unless a specific interactive island requires it
- CSS animations only via Tailwind utilities + `@keyframes` in global.css
- Prefer `transform` and `opacity` for animations (GPU-composited, no layout shift)

### 5.6 Third-Party Script Policy
| Script | Verdict |
|---|---|
| Google Analytics 4 | Use Plausible instead; if GA4 required, load after user interaction |
| Calendly embed | Link out, do not embed (saves 100 KB+) |
| Intercom / Crisp chat | Avoid; use WhatsApp button instead |
| YouTube embed | Use `lite-youtube-embed` component or link out |
| Google Maps | Link out; do not embed |
| reCAPTCHA | Use honeypot instead for forms |

### 5.7 Core Web Vitals Checklist
- [ ] LCP element identified (usually hero image or headline) — preload it
- [ ] CLS = 0 on hero section (reserve image dimensions, no late-loading fonts without `font-display`)
- [ ] INP < 200 ms — no long tasks on main thread
- [ ] No render-blocking resources in `<head>` except the preloaded font
- [ ] No `client:load` on islands that could use `client:idle` or `client:visible`

### 5.8 Island Directives Reference
```astro
<!-- Load immediately (critical interactive UI) -->
<MobileMenu client:load />

<!-- Load when browser is idle (non-critical) -->
<ContactForm client:idle />

<!-- Load only when element enters viewport (below the fold) -->
<PortfolioFilter client:visible />

<!-- Never ship JS to mobile (media query guard) -->
<DesktopWidget client:media="(min-width: 1024px)" />
```

---

## 6. SEO Guide

### 6.1 Per-Page Requirements
Every page must have:
- `<title>` — unique, 50–60 chars, keyword near the front
- `<meta name="description">` — unique, 140–160 chars, includes primary keyword + CTA
- `<link rel="canonical">` — absolute URL
- `<meta property="og:title">`, `og:description`, `og:image`
- One `<h1>` per page
- Logical heading hierarchy (h1 → h2 → h3, no skipping)
- `alt` on all meaningful images, empty `alt=""` on decorative images

### 6.2 Title Formula
```
Service/Topic Keyword | Zimnovate — African Digital Agency
```
Examples:
- `Branding for African Businesses | Zimnovate`
- `Web Design & Development in South Africa | Zimnovate`
- `How to Get a Fast Website on a Slow Network | Zimnovate Insights`

### 6.3 URL Structure
```
/                          → Home
/services/                 → Services hub
/services/branding/        → Service page
/work/                     → Case studies hub
/work/client-slug/         → Individual case study
/insights/                 → Blog hub
/insights/post-slug/       → Blog post
/pricing/                  → Pricing
/about/                    → About
/contact/                  → Contact
/free-audit/               → Lead magnet
```
Rules: lowercase, hyphens only, no trailing slashes inconsistency (pick one and enforce it), short and descriptive.

### 6.4 Schema Markup (JSON-LD)
Include on every page via a `<SEO />` component or in `BaseLayout.astro`:
```json
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Zimnovate",
  "url": "https://zimnovate.com",
  "description": "African digital agency specialising in branding, UI/UX, web development, and digital marketing.",
  "areaServed": "Africa",
  "serviceType": ["Branding", "UI/UX Design", "Web Development", "Digital Marketing"]
}
```
On blog posts add `Article` schema. On case studies add `WebPage` with `about`. On the contact page add `LocalBusiness` with contact info.

### 6.5 Content SEO — Service Page Template
Each service page must answer these questions in order:
1. What is this service? (clear definition, h1)
2. Who is it for? (target audience callout)
3. What problem does it solve for African businesses specifically?
4. How does Zimnovate deliver it? (process, differentiators)
5. What results have you achieved? (link to case studies)
6. What is the next step? (CTA — contact, pricing, free audit)

### 6.6 Blog Keyword Targets (Starter List)
| Keyword | Intent | Target Page |
|---|---|---|
| fast website for small business Africa | Informational | Blog |
| branding agency South Africa | Commercial | Branding service page |
| affordable web design for African startups | Commercial | Pricing page |
| how to improve website speed on slow internet | Informational | Blog |
| SEO for local African businesses | Informational | Blog |
| mobile-first web design Africa | Informational | Blog |
| UI/UX design agency Nigeria / Kenya / SA | Commercial | UI/UX service page |

### 6.7 Internal Linking Map
```
Home → Services hub → Individual service pages → Relevant case studies
Blog posts → Relevant service pages
Case studies → Related blog posts + Contact CTA
Services → Pricing
Pricing → Contact + Free Audit
```

### 6.8 Post-Launch Checklist
- [ ] Google Search Console verified and sitemap submitted (`/sitemap-index.xml`)
- [ ] All pages inspected in GSC URL tool
- [ ] robots.txt confirms `Disallow:` only blocks non-public pages
- [ ] 404 page styled and linked back to home
- [ ] All images have alt text (run Lighthouse accessibility)
- [ ] No duplicate title or description tags (run Screaming Frog or Sitebulb)
- [ ] Internal links use descriptive anchor text (not "click here")

---

## 7. Linting & Code Quality

### 7.1 Required Tools
```bash
npm install -D \
  typescript \
  eslint \
  @typescript-eslint/parser \
  @typescript-eslint/eslint-plugin \
  eslint-plugin-astro \
  eslint-plugin-jsx-a11y \
  prettier \
  prettier-plugin-astro \
  prettier-plugin-tailwindcss
```

### 7.2 tsconfig.json
```json
{
  "extends": "astro/tsconfigs/strictest",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@components/*": ["src/components/*"],
      "@layouts/*": ["src/layouts/*"],
      "@utils/*": ["src/utils/*"]
    }
  }
}
```

### 7.3 .eslintrc.cjs
```javascript
module.exports = {
  env: { browser: true, es2022: true, node: true },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended-type-checked',
    'plugin:astro/recommended',
    'plugin:jsx-a11y/recommended',
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: './tsconfig.json',
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint', 'jsx-a11y'],
  overrides: [
    {
      files: ['*.astro'],
      parser: 'astro-eslint-parser',
      parserOptions: { parser: '@typescript-eslint/parser', extraFileExtensions: ['.astro'] },
    },
  ],
  rules: {
    '@typescript-eslint/no-unused-vars': 'error',
    '@typescript-eslint/consistent-type-imports': 'error',
    'no-console': 'warn',
    'jsx-a11y/alt-text': 'error',
    'jsx-a11y/anchor-is-valid': 'error',
  },
};
```

### 7.4 .prettierrc
```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100,
  "plugins": ["prettier-plugin-astro", "prettier-plugin-tailwindcss"],
  "overrides": [
    { "files": "*.astro", "options": { "parser": "astro" } }
  ]
}
```

### 7.5 package.json Scripts
```json
{
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "check": "astro check",
    "typecheck": "tsc --noEmit",
    "lint": "eslint src --ext .astro,.ts,.tsx",
    "lint:fix": "eslint src --ext .astro,.ts,.tsx --fix",
    "format": "prettier --write src",
    "format:check": "prettier --check src",
    "validate": "npm run typecheck && npm run lint && npm run format:check && npm run build"
  }
}
```

### 7.6 Quality Gate — Before Every Commit
```
npm run validate
```
This runs typecheck → lint → format check → build in sequence. All must pass before merging. No exceptions.

### 7.7 Lint Philosophy
- **Strict on:** unused variables, inconsistent imports, missing alt text, `any` types
- **Warn on:** console statements, overly complex components
- **Auto-fix:** formatting (Prettier), import ordering
- **Never argue about style** — Prettier decides, not people

---

## 8. Best-Practice Rules

These are standing decisions. Do not revisit them per-component. Apply them universally.

### Architecture
- Static-first by default. SSR only if a page has genuinely dynamic, per-request data.
- Islands only for real interactivity (menu open/close, form submission, filterable list).
- Never put business logic in `.astro` frontmatter that belongs in a `utils/` function.
- Every `client:*` directive must be justified in a comment above it.

### Design & UX
- Every page must have exactly one primary CTA (one focal point, not three buttons competing).
- Every section must earn its place — if it does not convert, rank, or build trust, cut it.
- Every page must work beautifully at 375 px width before designing for desktop.
- Never use dark patterns — no fake urgency, no manipulative countdown timers.

### Content
- Every service page must link to at least one case study or proof point.
- Every blog post must link to at least one relevant service page.
- Every image must have alt text (descriptive on meaningful images, `alt=""` on decorative).
- Every page must have a unique title and description — no duplicates.

### Code
- No inline styles. No `style=""` attributes. Use Tailwind classes or global CSS.
- No `!important` in CSS unless overriding a third-party component.
- No `any` in TypeScript. Use `unknown` if the type is truly unknown, then narrow.
- No hardcoded strings that should be constants — keep copy in content collections or a `content.ts` file.
- Components must accept props; do not reach up into parent state from a child.

### Performance
- No images without `width` and `height` attributes.
- No fonts loaded from Google Fonts — self-host only.
- No heavy libraries (`lodash`, `moment.js`, `axios`) — use native browser APIs.
- No `client:load` on islands that are not visible on page load — use `client:visible`.

### SEO
- No page without a canonical URL.
- No `<h1>` used more than once per page.
- No generic anchor text like "click here" or "read more" — be descriptive.
- No orphaned pages — every page must be reachable from at least one internal link.

---

## 9. Claude Prompt

> Copy and paste the block below at the start of every Claude session for this project. Replace `[PASTE IMAGE DESCRIPTIONS OR UPLOAD IMAGES]` with your actual reference images or their descriptions.

---

```
You are a senior Astro engineer and product designer building the Zimnovate website.

CONTEXT
Zimnovate is an African digital agency that delivers branding, UI/UX design, web development, and digital marketing for African SMEs and startups. The website is the primary sales and lead-generation engine. It must feel premium, trustworthy, fast, and distinctly African-first — not a generic Western agency template.

DESIGN DIRECTION
[PASTE IMAGE DESCRIPTIONS OR UPLOAD IMAGES]

Study the uploaded reference images for:
- Layout composition and grid structure
- Typography hierarchy and scale
- Colour mood and palette range
- Component style (card shapes, button styles, section dividers)
- Spacing rhythm and whitespace usage
- Motion language (subtle or expressive?)

Do not copy these references literally. Extract the strongest patterns and reinterpret them into an original, high-end, Africa-first design. The site must feel designed for this audience, not adapted from a US or European template.

TECHNICAL REQUIREMENTS — FOLLOW EXACTLY
- Framework: Astro 4, static output
- Styling: Tailwind CSS 3, no CSS-in-JS
- Language: TypeScript with "strictest" tsconfig
- Content: Astro Content Collections for blog, case studies, services
- Images: Astro <Image /> and <Picture /> components only — no plain <img> tags
- JavaScript: ZERO unless a component requires genuine interactivity. Every island must use the correct client:* directive (client:visible for below-fold, client:idle for non-critical, client:load only for header nav)
- Fonts: Self-hosted woff2 via Fontsource, preloaded in <head>
- SEO: Every page must have a unique title, meta description, canonical URL, og tags, and correct h1. BaseLayout.astro must accept and render all these as props.
- Config: astro.config.mjs must include site: 'https://zimnovate.com', @astrojs/sitemap, @astrojs/tailwind, and @astrojs/react (for islands only)

FILE STRUCTURE — FOLLOW EXACTLY
src/
  components/layout/    → Header.astro, Footer.astro
  components/sections/  → one .astro file per homepage section
  components/ui/        → Button.astro, Card.astro, SectionHeading.astro, Badge.astro
  components/islands/   → React/TSX components ONLY, client:* directives live here
  layouts/              → BaseLayout.astro, BlogLayout.astro
  pages/                → file-based routing
  content/              → config.ts + collection folders
  utils/                → seo.ts, date.ts

PERFORMANCE RULES
- Total JS shipped to browser: under 50 KB gzip
- All images: width + height set, loading="lazy" below the fold, alt text on every meaningful image
- No third-party scripts except a lightweight analytics snippet
- No autoplay video backgrounds
- No animation libraries — CSS transitions and @keyframes only
- Reserve image dimensions to prevent CLS

SEO RULES
- Unique title (50–60 chars), description (140–160 chars) on every page
- One <h1> per page, logical heading hierarchy
- Canonical URL on every page via BaseLayout props
- JSON-LD schema: ProfessionalService on home, Article on blog posts
- Internal links between services → case studies → blog posts
- sitemap generated by @astrojs/sitemap using the site config
- robots.txt in public/ with Sitemap: https://zimnovate.com/sitemap-index.xml

DESIGN REQUIREMENTS
- Visual language: premium but not flashy, modern but not sterile, minimal but not cold
- Colour palette: derive from reference images — aim for a warm, high-contrast palette with one strong accent
- Typography: one display typeface + one body typeface, self-hosted, expressive headlines, highly legible body
- Spacing: generous whitespace between sections (py-20 to py-32 on desktop)
- Mobile: every layout must be designed mobile-first. Test at 375px.
- Buttons: high-contrast, clear, one dominant CTA per section
- No stock-photo dependency — use abstract graphic shapes, illustrated elements, or bold typography as hero art if no real photography is available yet

PAGES TO BUILD IN ORDER
1. BaseLayout.astro (SEO props, font preload, head meta)
2. Header.astro + Footer.astro
3. Home (all sections as separate .astro components)
4. src/content/config.ts (collection schemas)
5. Services hub page + one deep-dive service page as template
6. Work/Case Studies hub + [slug].astro dynamic page
7. Insights/Blog hub + [slug].astro dynamic page
8. About, Contact, Pricing, Free Audit pages
9. 404.astro

OUTPUT REQUIREMENTS
- Production-ready Astro code with correct TypeScript types
- No placeholder lorem ipsum — write real, compelling copy for an African business audience
- Every component must be reusable and accept typed props
- Every file must follow the structure above exactly
- If a decision is ambiguous, make a strong, justified design choice and state it briefly — do not ask multiple clarifying questions. Make one assumption, state it, and proceed.

TONE & COPY DIRECTION
Headlines should be bold and direct. Body copy should be confident, clear, and jargon-free. The brand voice is: expert but human, African-rooted but globally credible, ambitious but honest. Avoid startup clichés ("we leverage synergies"). Write for founders and business owners who are making real decisions.

QUALITY GATE BEFORE DELIVERING CODE
Before sharing any component, verify:
- TypeScript types are explicit (no implicit any)
- All images use <Image /> with width, height, alt
- No inline styles
- No client:load on below-fold islands
- Mobile layout works at 375px (comment where breakpoints matter)
- SEO props are passed to BaseLayout
- Every section has a clear CTA or purpose
```

---

*End of Zimnovate Project Brief — keep this document updated as decisions evolve.*
