# Zimnovate

**African-First Digital Agency Website**

Built with Astro · Tailwind CSS · TypeScript

[![Astro](https://img.shields.io/badge/Astro-4.x-FF5D01?logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)](https://typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

[Live Site](https://zimnovate.com) · [Report a Bug](https://github.com/zimnovate/website/issues) · [Request a Feature](https://github.com/zimnovate/website/issues)

</div>

---

## Table of Contents

- [About the Project](#about-the-project)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Running Locally](#running-locally)
- [Project Structure](#project-structure)
- [Pages & Routing](#pages--routing)
- [Content Collections](#content-collections)
  - [Blog Posts](#blog-posts)
  - [Case Studies](#case-studies)
  - [Services](#services)
- [Component Guide](#component-guide)
  - [Layout Components](#layout-components)
  - [Section Components](#section-components)
  - [UI Components](#ui-components)
  - [Islands (Interactive)](#islands-interactive)
- [Styling Guide](#styling-guide)
- [SEO System](#seo-system)
- [Performance Guide](#performance-guide)
- [Forms & Lead Capture](#forms--lead-capture)
- [Analytics](#analytics)
- [Linting & Code Quality](#linting--code-quality)
- [Building & Deployment](#building--deployment)
- [Contributing & Workflow](#contributing--workflow)
- [Troubleshooting](#troubleshooting)

---

## About the Project

Zimnovate is the marketing and lead-generation website for an African digital agency specialising in branding, UI/UX design, web development, and digital marketing. Every architectural and design decision is guided by three constraints unique to the African market:

- **Slow networks.** Many visitors are on 3G or variable mobile data. The site must load meaningfully in under 3 seconds on a mid-range Android device.
- **Mobile-first audience.** The majority of traffic arrives on phones, not desktops. Every layout is designed at 375 px before it is designed at 1440 px.
- **High conversion pressure.** The website is the primary sales channel. Every page has a clear primary CTA. No section exists without a conversion or SEO purpose.

The site is built as a **static-first Astro application** using the islands architecture — nearly all pages ship zero JavaScript, with interactive behaviour isolated to small, lazily loaded components.

---

## Tech Stack

| Layer | Technology | Why |
|---|---|---|
| Framework | [Astro 4](https://astro.build) | Static HTML by default, islands for interactivity, content collections, file-based routing |
| Styling | [Tailwind CSS 3](https://tailwindcss.com) | Utility-first, zero runtime, tree-shaken in production |
| Language | [TypeScript](https://typescriptlang.org) (`strictest`) | Type-safe content schemas, safer component props |
| Content | Astro Content Collections | Typed schemas for blog, case studies, services |
| Islands | React 18 | Only for interactive components (menu, form, filter) |
| Images | Astro `<Image />` + `<Picture />` | Automatic WebP/AVIF conversion, responsive srcset |
| Icons | [Astro Icon](https://github.com/natemoo-re/astro-icon) + Iconify | SVG-only, zero runtime |
| Fonts | [Fontsource](https://fontsource.org) | Self-hosted woff2, no Google Fonts DNS lookup |
| Forms | [Netlify Forms](https://docs.netlify.com/forms/setup/) | No backend required, spam filtering included |
| Analytics | [Plausible](https://plausible.io) | Lightweight (< 1 KB), privacy-first, no cookies |
| Sitemap | `@astrojs/sitemap` | Auto-generated from `site` config |
| Deployment | [Netlify](https://netlify.com) | CDN edge, atomic deploys, free tier |

---

## Getting Started

### Prerequisites

Ensure you have the following installed before continuing:

| Tool | Version | Install |
|---|---|---|
| Node.js | 18.14.1 or later | [nodejs.org](https://nodejs.org) |
| npm | 9 or later | Included with Node |
| Git | Any recent version | [git-scm.com](https://git-scm.com) |

Check your versions:

```bash
node -v   # should print v18.x.x or higher
npm -v    # should print 9.x.x or higher
```

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/zimnovate/website.git
cd website

# 2. Install dependencies
npm install

# 3. Copy environment variables
cp .env.example .env
```

### Environment Variables

Create a `.env` file at the project root. **Never commit this file.**

```env
# Site URL — must match astro.config.mjs site value
PUBLIC_SITE_URL=https://zimnovate.com

# WhatsApp — phone number in international format, no + or spaces
PUBLIC_WHATSAPP_NUMBER=27XXXXXXXXX
PUBLIC_WHATSAPP_MESSAGE=Hi Zimnovate, I'd like to discuss a project.

# Booking link (Calendly or equivalent)
PUBLIC_BOOKING_URL=https://calendly.com/zimnovate/discovery

# Plausible Analytics — your domain as registered in Plausible
PUBLIC_PLAUSIBLE_DOMAIN=zimnovate.com

# Formspree (if using Formspree instead of Netlify Forms)
# PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID
```

All variables prefixed `PUBLIC_` are safe to expose to the browser. Never put secrets in `PUBLIC_` variables.

### Running Locally

```bash
# Start development server (hot reload)
npm run dev

# Open http://localhost:4321
```

---

## Project Structure

```
zimnovate/
├── public/                        # Static assets served at root
│   ├── fonts/                     # Self-hosted .woff2 font files
│   ├── images/                    # Static images not processed by Astro
│   ├── favicon.ico
│   ├── favicon.svg
│   ├── robots.txt
│   └── og-default.jpg             # Default Open Graph image
│
├── src/
│   ├── content/                   # Content Collections
│   │   ├── config.ts              # Collection schemas (TypeScript)
│   │   ├── blog/                  # Blog posts as .md or .mdx
│   │   ├── case-studies/          # Case study entries as .md or .mdx
│   │   └── services/              # Service definitions as .md
│   │
│   ├── layouts/
│   │   ├── BaseLayout.astro       # Root layout — head, meta, fonts, body
│   │   └── BlogLayout.astro       # Blog post layout with sidebar/TOC
│   │
│   ├── pages/                     # File-based routing
│   │   ├── index.astro            # /  — Homepage
│   │   ├── services/
│   │   │   ├── index.astro        # /services/
│   │   │   ├── branding.astro     # /services/branding/
│   │   │   ├── ui-ux.astro        # /services/ui-ux/
│   │   │   ├── web-development.astro
│   │   │   └── digital-marketing.astro
│   │   ├── work/
│   │   │   ├── index.astro        # /work/
│   │   │   └── [slug].astro       # /work/[slug]/ — dynamic
│   │   ├── insights/
│   │   │   ├── index.astro        # /insights/
│   │   │   └── [slug].astro       # /insights/[slug]/ — dynamic
│   │   ├── pricing.astro          # /pricing/
│   │   ├── about.astro            # /about/
│   │   ├── contact.astro          # /contact/
│   │   ├── free-audit.astro       # /free-audit/
│   │   └── 404.astro              # Custom 404 page
│   │
│   ├── components/
│   │   ├── layout/                # Site-wide structural components
│   │   │   ├── Header.astro
│   │   │   ├── Footer.astro
│   │   │   └── Navigation.astro
│   │   ├── sections/              # Homepage and page section components
│   │   │   ├── Hero.astro
│   │   │   ├── Problem.astro
│   │   │   ├── ServicesGrid.astro
│   │   │   ├── WhyUs.astro
│   │   │   ├── CaseStudyPreviews.astro
│   │   │   ├── Process.astro
│   │   │   ├── Testimonials.astro
│   │   │   └── FinalCTA.astro
│   │   ├── ui/                    # Reusable UI primitives
│   │   │   ├── Button.astro
│   │   │   ├── Card.astro
│   │   │   ├── Badge.astro
│   │   │   ├── SectionHeading.astro
│   │   │   └── WhatsAppButton.astro
│   │   └── islands/               # React components — JS ships to browser ONLY from here
│   │       ├── MobileMenu.tsx
│   │       ├── ContactForm.tsx
│   │       └── PortfolioFilter.tsx
│   │
│   ├── styles/
│   │   └── global.css             # @tailwind directives, CSS custom properties, font-face
│   │
│   └── utils/
│       ├── seo.ts                 # Helpers for building page meta objects
│       └── date.ts                # Date formatting helpers for blog/case studies
│
├── astro.config.mjs               # Astro configuration
├── tailwind.config.mjs            # Tailwind configuration
├── tsconfig.json                  # TypeScript configuration (extends astro/tsconfigs/strictest)
├── .eslintrc.cjs                  # ESLint rules
├── .prettierrc                    # Prettier formatting rules
├── .env.example                   # Environment variable template
├── .gitignore
└── package.json
```

> **Rule:** JavaScript-bearing components belong exclusively in `src/components/islands/`. All `.astro` components in the other directories must ship zero JS to the browser.

---

## Pages & Routing

Astro uses file-based routing. Every file in `src/pages/` becomes a URL.

| File | URL | Purpose |
|---|---|---|
| `index.astro` | `/` | Homepage — primary conversion page |
| `services/index.astro` | `/services/` | Services hub — overview of all offerings |
| `services/branding.astro` | `/services/branding/` | Branding service deep-dive |
| `services/ui-ux.astro` | `/services/ui-ux/` | UI/UX service deep-dive |
| `services/web-development.astro` | `/services/web-development/` | Web dev service deep-dive |
| `services/digital-marketing.astro` | `/services/digital-marketing/` | Marketing service deep-dive |
| `work/index.astro` | `/work/` | Case studies hub |
| `work/[slug].astro` | `/work/[slug]/` | Individual case study (dynamic) |
| `insights/index.astro` | `/insights/` | Blog hub |
| `insights/[slug].astro` | `/insights/[slug]/` | Individual blog post (dynamic) |
| `pricing.astro` | `/pricing/` | Pricing / packages |
| `about.astro` | `/about/` | About page — team + story |
| `contact.astro` | `/contact/` | Contact + quote request |
| `free-audit.astro` | `/free-audit/` | Free audit lead magnet |
| `404.astro` | `404` | Custom error page |

### Dynamic Page Pattern

Dynamic pages use `getStaticPaths()` to pre-generate all routes at build time:

```astro
---
// src/pages/insights/[slug].astro
import { getCollection } from 'astro:content';
import BlogLayout from '@layouts/BlogLayout.astro';

export async function getStaticPaths() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.map((post) => ({
    params: { slug: post.slug },
    props: { post },
  }));
}

const { post } = Astro.props;
const { Content } = await post.render();
---
<BlogLayout
  title={post.data.title}
  description={post.data.description}
  pubDate={post.data.pubDate}
>
  <Content />
</BlogLayout>
```

---

## Content Collections

All blog posts, case studies, and service definitions are managed as **Astro Content Collections** — Markdown or MDX files with typed frontmatter enforced by Zod schemas in `src/content/config.ts`.

### Blog Posts

**Location:** `src/content/blog/`
**URL pattern:** `/insights/[slug]/`

**Frontmatter schema:**

```yaml
---
title: "How to Get a Fast Website on a Slow Network"
description: "Practical steps African businesses can take to improve website performance for users on 3G and limited data plans."
pubDate: 2024-03-15
author: "Zimnovate Team"
tags: ["performance", "web development", "Africa"]
image: "/images/blog/fast-website-cover.jpg"
draft: false
---
```

| Field | Type | Required | Notes |
|---|---|---|---|
| `title` | string | ✅ | Used in `<title>` and page heading |
| `description` | string | ✅ | Max 160 chars. Used in meta description |
| `pubDate` | date | ✅ | ISO 8601 — `YYYY-MM-DD` |
| `author` | string | ✅ | Author name or team name |
| `tags` | string[] | ✅ | Used for related posts and filtering |
| `image` | string | ✗ | Path from `public/` — used for OG image |
| `draft` | boolean | ✗ | `true` = excluded from build output |

### Case Studies

**Location:** `src/content/case-studies/`
**URL pattern:** `/work/[slug]/`

**Frontmatter schema:**

```yaml
---
title: "3× Organic Traffic in 4 Months for a Nairobi Fintech"
client: "Pesa Smart"
industry: "Fintech"
services: ["Web Development", "SEO", "Digital Marketing"]
result: "3× organic traffic growth in 4 months"
thumbnail: "/images/work/pesa-smart-thumb.jpg"
featured: true
pubDate: 2024-02-01
---
```

| Field | Type | Required | Notes |
|---|---|---|---|
| `title` | string | ✅ | Result-focused headline |
| `client` | string | ✅ | Client company name |
| `industry` | string | ✅ | Used for filtering |
| `services` | string[] | ✅ | Must match service page names |
| `result` | string | ✅ | One-line outcome with numbers |
| `thumbnail` | string | ✅ | Card image path from `public/` |
| `featured` | boolean | ✗ | `true` = shown on homepage preview |
| `pubDate` | date | ✅ | Controls sort order |

### Services

**Location:** `src/content/services/`
**Purpose:** Powers the services grid on the homepage and the services hub page.

```yaml
---
title: "Web Development"
tagline: "Sites that load in under 2 seconds, everywhere in Africa."
icon: "mdi:code-braces"
order: 3
---
```

---

## Component Guide

### Layout Components

**`BaseLayout.astro`** — the root HTML shell used by every page. Accepts all SEO props and handles `<head>` construction.

```astro
---
interface Props {
  title: string;           // Required — unique per page
  description: string;     // Required — 140–160 chars
  image?: string;          // OG image URL — defaults to /og-default.jpg
  canonical?: string;      // Override if needed — defaults to current URL
  noindex?: boolean;       // Set true on /free-audit/ thank-you pages etc.
}
---
```

Usage:
```astro
<BaseLayout
  title="Branding for African Businesses | Zimnovate"
  description="Zimnovate creates brand identities built for African markets — bold, culturally resonant, and built to last."
>
  <!-- page content -->
</BaseLayout>
```

**`Header.astro`** — site-wide navigation bar. Includes the logo, nav links, CTA button, and the `MobileMenu` island.

**`Footer.astro`** — four-column footer with links, social icons, and the legal line. Fully static.

### Section Components

Each homepage section is its own `.astro` component in `src/components/sections/`. This keeps `index.astro` readable and allows sections to be reused on landing pages.

| Component | Props | Purpose |
|---|---|---|
| `Hero.astro` | `headline`, `subheadline`, `ctaLabel`, `ctaHref` | Above-the-fold conversion section |
| `Problem.astro` | `stats[]` | Articulates the African web constraint |
| `ServicesGrid.astro` | Auto (from collection) | 4-card services overview |
| `WhyUs.astro` | `points[]` | 3–4 differentiators |
| `CaseStudyPreviews.astro` | Auto (featured from collection) | 2–3 featured project cards |
| `Process.astro` | `steps[]` | Numbered process steps |
| `Testimonials.astro` | `testimonials[]` | Client quotes with attribution |
| `FinalCTA.astro` | `headline`, `ctaLabel`, `ctaHref` | Bottom-of-page CTA banner |

### UI Components

**`Button.astro`**

```astro
---
interface Props {
  href?: string;           // renders <a> if provided, <button> if not
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  type?: 'button' | 'submit';
  class?: string;
}
---
```

**`SectionHeading.astro`**

```astro
---
interface Props {
  label?: string;          // Small uppercase label above heading (e.g. "Our Work")
  heading: string;         // The h2
  body?: string;           // Optional sub-paragraph
  align?: 'left' | 'center';
}
---
```

**`Card.astro`**

```astro
---
interface Props {
  title: string;
  body: string;
  href?: string;
  image?: string;
  badge?: string;
}
---
```

**`WhatsAppButton.astro`** — fixed floating button. Reads `PUBLIC_WHATSAPP_NUMBER` and `PUBLIC_WHATSAPP_MESSAGE` from `import.meta.env`.

### Islands (Interactive)

Islands live exclusively in `src/components/islands/` and are the **only place JavaScript is shipped to the browser**. Every island must use the correct `client:*` directive.

| Island | Directive | Reason |
|---|---|---|
| `MobileMenu.tsx` | `client:load` | Needed immediately on mobile — controls nav |
| `ContactForm.tsx` | `client:idle` | Not needed until user is ready to act |
| `PortfolioFilter.tsx` | `client:visible` | Only when user scrolls to the work section |

```astro
<!-- In Header.astro -->
<MobileMenu client:load />

<!-- In contact.astro -->
<ContactForm client:idle />

<!-- In work/index.astro -->
<PortfolioFilter client:visible />
```

> **Rule:** Never add `client:load` to an island that is not visible on initial page load. Use `client:idle` or `client:visible` to defer hydration and protect performance scores.

---

## Styling Guide

### Tailwind Configuration

The Tailwind config in `tailwind.config.mjs` extends the default theme with the Zimnovate brand tokens:

```javascript
// tailwind.config.mjs
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#fff8f0',
          100: '#ffe8cc',
          500: '#e85d04',   // Primary accent
          600: '#c94b00',
          900: '#1a0a00',
        },
        neutral: {
          50:  '#f9f9f9',
          900: '#111111',
        },
      },
      fontFamily: {
        display: ['YourDisplayFont', 'serif'],
        body:    ['YourBodyFont', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.5rem, 6vw, 5rem)', { lineHeight: '1.05' }],
        'display-lg': ['clamp(2rem, 4vw, 3.5rem)',  { lineHeight: '1.1'  }],
      },
    },
  },
  plugins: [],
};
```

### Global CSS (`src/styles/global.css`)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Font face declarations */
@font-face {
  font-family: 'YourDisplayFont';
  src: url('/fonts/YourDisplayFont.woff2') format('woff2');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'YourBodyFont';
  src: url('/fonts/YourBodyFont.woff2') format('woff2');
  font-weight: 400 600;
  font-style: normal;
  font-display: swap;
}

/* CSS Custom Properties */
:root {
  --color-brand:      #e85d04;
  --color-brand-dark: #c94b00;
  --color-text:       #111111;
  --color-bg:         #ffffff;
  --spacing-section:  clamp(4rem, 8vw, 8rem);
}

/* Consistent section vertical rhythm */
.section-padding {
  padding-top: var(--spacing-section);
  padding-bottom: var(--spacing-section);
}
```

### Spacing & Layout Conventions

| Purpose | Tailwind Class | Notes |
|---|---|---|
| Section vertical padding | `py-20 md:py-32` | Consistent rhythm between sections |
| Section max width | `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` | Standard container |
| Grid — 2 col | `grid grid-cols-1 md:grid-cols-2 gap-8` | |
| Grid — 3 col | `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8` | |
| Grid — 4 col | `grid grid-cols-2 lg:grid-cols-4 gap-6` | |

### What Not to Do

```astro
<!-- ❌ Never use inline styles -->
<div style="padding: 20px; color: red;">

<!-- ❌ Never use arbitrary values unless truly necessary -->
<div class="mt-[73px]">

<!-- ✅ Use design tokens and Tailwind utilities -->
<div class="mt-16 text-brand-500">
```

---

## SEO System

### How It Works

`BaseLayout.astro` accepts SEO props and renders all `<head>` tags. Every page passes its own `title` and `description`. The `@astrojs/sitemap` integration auto-generates `/sitemap-index.xml` using the `site` value in `astro.config.mjs`.

### Title Formula

```
Primary Keyword | Zimnovate — African Digital Agency
```

Examples:
- `Branding for African Businesses | Zimnovate`
- `Affordable Web Design for Startups | Zimnovate`
- `How to Improve Website Speed on Slow Internet | Zimnovate Insights`

**Rules:**
- 50–60 characters maximum
- Primary keyword as close to the front as possible
- Unique on every single page — no duplicates

### Meta Description Rules

- 140–160 characters
- Include the primary keyword naturally
- End with a soft CTA ("Learn how…", "See our work…", "Get a free audit.")
- Unique on every page — no duplicates

### Schema Markup

`BaseLayout.astro` injects an `Organization` schema on every page. Individual page types add their own:

| Page type | Schema type |
|---|---|
| Home | `ProfessionalService` |
| Blog post | `Article` |
| Case study | `WebPage` with `about` |
| Contact | `LocalBusiness` |

### Canonical URLs

Canonical URLs are built automatically from `Astro.site` + `Astro.url.pathname`. Override via the `canonical` prop on `BaseLayout` only when the same content is accessible at multiple URLs.

### Internal Linking Map

```
Home ──────────────────► Services hub ──► Individual service pages
                                │
                                └────────► Relevant case studies ──► Contact
Insights (blog) ──────────────────────────► Related service pages
Services ──────────────────────────────────► Pricing ──────────────► Contact / Free Audit
```

Every page must be reachable via at least one internal link. Anchor text must be descriptive — never "click here" or "read more".

---

## Performance Guide

### Targets

| Metric | Target | Measured on |
|---|---|---|
| Lighthouse Performance | ≥ 90 | Mobile, 4G |
| Largest Contentful Paint (LCP) | < 2.5 s | |
| Cumulative Layout Shift (CLS) | < 0.1 | |
| Interaction to Next Paint (INP) | < 200 ms | |
| Total JavaScript (gzip) | < 50 KB | Homepage |
| Page weight (all assets) | < 500 KB | Homepage |

### Image Rules

Always use Astro's built-in image components. Never use plain `<img>` tags for content images.

```astro
---
import { Image, Picture } from 'astro:assets';
import heroImage from '@assets/hero.jpg';
---

<!-- Single image — generates WebP -->
<Image
  src={heroImage}
  width={1400}
  height={800}
  alt="A founder reviewing their new Zimnovate-built website"
  loading="eager"     <!-- eager for LCP image, lazy for everything else -->
  fetchpriority="high"
/>

<!-- Art-directed image — generates AVIF + WebP -->
<Picture
  src={heroImage}
  widths={[400, 800, 1400]}
  formats={['avif', 'webp']}
  alt="..."
/>
```

**Image rules checklist:**
- `width` and `height` always set — prevents CLS
- `alt` always set — meaningful text on content images, `alt=""` on decorative
- `loading="eager"` only on the LCP image (hero) — `lazy` everywhere else
- Source images compressed to < 500 KB before import
- Hero image: max 1400 px wide

### JavaScript Island Rules

| Situation | Directive |
|---|---|
| Component is visible on initial load | `client:load` |
| Component is non-critical but enhances UX | `client:idle` |
| Component is below the fold | `client:visible` |
| Component only needed on desktop | `client:media="(min-width: 1024px)"` |

Justify every `client:load` with a comment. Every unnecessary `client:load` is a performance regression.

### Font Loading

```html
<!-- In BaseLayout.astro <head> — preload the primary font only -->
<link
  rel="preload"
  href="/fonts/YourDisplayFont-Bold.woff2"
  as="font"
  type="font/woff2"
  crossorigin
/>
```

**Font rules:**
- Maximum one font family with two weights (regular + bold, or regular + semibold)
- All fonts self-hosted from `public/fonts/` — no Google Fonts
- `font-display: swap` on all `@font-face` declarations
- Subset fonts to Latin + extended Latin (covers all African languages written in Latin script)

### Third-Party Script Policy

| Script | Decision |
|---|---|
| Google Analytics | Use Plausible instead |
| Calendly embed | Link out — do not embed |
| Live chat widgets | Use WhatsApp button instead |
| Google Maps embed | Link out — do not embed |
| YouTube embed | Use `lite-youtube-embed` or link out |
| reCAPTCHA | Use honeypot field on forms instead |

---

## Forms & Lead Capture

### Setup with Netlify Forms

Forms use Netlify's built-in form handling — no server required, spam filtering included.

```astro
<!-- The ContactForm island (ContactForm.tsx) submits to this hidden HTML form -->
<!-- Include this in contact.astro for Netlify to detect the form at build time -->
<form name="contact" netlify netlify-honeypot="bot-field" hidden>
  <input type="text" name="name" />
  <input type="email" name="email" />
  <input type="text" name="company" />
  <textarea name="message"></textarea>
  <!-- Honeypot — bots fill this, humans don't see it -->
  <input type="text" name="bot-field" />
</form>
```

The `ContactForm.tsx` island submits via `fetch()` to `/?form=contact` with `application/x-www-form-urlencoded` encoding. Netlify intercepts this at the edge.

### WhatsApp Floating Button

The `WhatsAppButton.astro` component reads env vars and renders a fixed floating button:

```astro
---
const phone   = import.meta.env.PUBLIC_WHATSAPP_NUMBER;
const message = encodeURIComponent(import.meta.env.PUBLIC_WHATSAPP_MESSAGE);
const href    = `https://wa.me/${phone}?text=${message}`;
---
<a
  href={href}
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Chat on WhatsApp"
  class="fixed bottom-6 right-6 z-50 ..."
>
  <!-- WhatsApp SVG icon -->
</a>
```

Include `<WhatsAppButton />` once in `BaseLayout.astro` so it appears on every page.

---

## Analytics

The project uses [Plausible Analytics](https://plausible.io) — a lightweight (< 1 KB), privacy-first, GDPR-compliant alternative to Google Analytics.

### Setup

1. Create a site in your Plausible dashboard matching `PUBLIC_PLAUSIBLE_DOMAIN`.
2. Add the script to `BaseLayout.astro`:

```astro
<script
  defer
  data-domain={import.meta.env.PUBLIC_PLAUSIBLE_DOMAIN}
  src="https://plausible.io/js/script.js"
></script>
```

### Tracking Custom Events

```typescript
// Track a form submission from ContactForm.tsx
window.plausible?.('Form Submission', { props: { form: 'Contact' } });

// Track a WhatsApp tap
window.plausible?.('WhatsApp Click', { props: { page: window.location.pathname } });
```

Declare the type globally to avoid TypeScript errors:

```typescript
// src/env.d.ts
declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string> }) => void;
  }
}
```

---

## Linting & Code Quality

### Available Scripts

```bash
npm run dev           # Start dev server
npm run build         # Production build
npm run preview       # Preview production build locally
npm run check         # Astro type-checking for .astro files
npm run typecheck     # TypeScript type-checking (tsc --noEmit)
npm run lint          # ESLint on all .astro, .ts, .tsx files
npm run lint:fix      # ESLint with auto-fix
npm run format        # Prettier — format all files in src/
npm run format:check  # Prettier — check without writing
npm run validate      # Runs all of the above in sequence ← run this before every commit
```

### Pre-commit Quality Gate

Before every commit, run:

```bash
npm run validate
```

This runs `typecheck → lint → format:check → build` in sequence. All four must pass. A failed build, a TypeScript error, a lint violation, or an unformatted file blocks the commit.

### ESLint Rules (Key Rules Explained)

| Rule | Level | Why |
|---|---|---|
| `@typescript-eslint/no-unused-vars` | error | Dead code hides bugs |
| `@typescript-eslint/no-explicit-any` | error | `any` defeats TypeScript's purpose |
| `@typescript-eslint/consistent-type-imports` | error | Cleaner imports, better tree-shaking |
| `jsx-a11y/alt-text` | error | All images must have alt |
| `jsx-a11y/anchor-is-valid` | error | Links must have valid href |
| `no-console` | warn | Remove debug logs before merging |

### Prettier Rules

Prettier is the single source of truth for formatting. Configuration lives in `.prettierrc`. It runs automatically on `.astro`, `.ts`, and `.tsx` files and also sorts Tailwind class strings via `prettier-plugin-tailwindcss`.

Never configure formatting preferences in ESLint — let Prettier own formatting entirely.

---

## Building & Deployment

### Build

```bash
npm run build
```

Outputs a fully static site to `./dist/`. The build also generates:
- `/sitemap-index.xml` and `/sitemap-0.xml` via `@astrojs/sitemap`
- Optimized image assets in `/_astro/`

### Local Preview

```bash
npm run preview
# Opens http://localhost:4321 serving the dist/ directory
```

Always run `npm run preview` and test on a mobile viewport before deploying.

### Deploying to Netlify

**Automatic (recommended):**

1. Push the repository to GitHub.
2. Connect the repo in the Netlify dashboard.
3. Set build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Add environment variables from `.env.example` in Netlify → Site settings → Environment variables.
5. Every push to `main` triggers a production deploy.

**Manual (one-off):**

```bash
npm install -g netlify-cli
netlify build
netlify deploy --prod --dir=dist
```

### Post-Deploy Checklist

- [ ] Open the live URL and verify the homepage loads correctly
- [ ] Test on a real mobile device (not just browser DevTools)
- [ ] Run Lighthouse on the homepage (mobile, 4G throttling)
- [ ] Confirm `/sitemap-index.xml` is accessible
- [ ] Confirm `/robots.txt` is accessible and correct
- [ ] Submit the sitemap in Google Search Console
- [ ] Check that forms work end-to-end (fill and submit, verify Netlify receives it)
- [ ] Verify the WhatsApp button opens the correct number and pre-filled message
- [ ] Verify Plausible is recording pageviews in the dashboard
- [ ] Run a broken link check (Screaming Frog or Ahrefs Site Audit)
- [ ] Confirm all pages have unique titles and descriptions (Screaming Frog)

---

## Contributing & Workflow

### Branch Strategy

```
main          ← production — deploys automatically on push
staging       ← pre-production review
feature/*     ← individual feature or page branches
fix/*         ← bug fixes
content/*     ← blog posts and case study additions only
```

### Commit Message Format

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat(blog): add first three insight posts
fix(hero): correct CLS on mobile by setting image dimensions
perf(images): convert hero to AVIF format
seo(services): add JSON-LD schema to branding page
content(case-studies): add Pesa Smart case study
chore(deps): upgrade Astro to 4.x
```

### Pull Request Rules

- Every PR must include a short description of what changed and why
- `npm run validate` must pass before requesting review
- Screenshots required for any visual change
- Mobile viewport screenshot required for layout changes
- No PR merges its own author's code without a second review (when working in a team)

### Adding a Blog Post

1. Create a new file in `src/content/blog/` named `your-post-slug.md`
2. Fill in all required frontmatter fields (see [Blog Posts](#blog-posts))
3. Write the post body in Markdown below the frontmatter
4. Run `npm run build` locally to confirm no schema errors
5. Push to a `content/your-post-slug` branch and open a PR

### Adding a Case Study

1. Create a new file in `src/content/case-studies/` named `client-slug.md`
2. Fill in all required frontmatter fields (see [Case Studies](#case-studies))
3. Add the thumbnail image to `public/images/work/`
4. Set `featured: true` only if this should appear on the homepage preview section
5. Run `npm run build` locally and verify the case study page renders at `/work/client-slug/`

---

## Troubleshooting

### `npm run build` fails with a content collection schema error

The Markdown frontmatter in one of your content files does not match the Zod schema defined in `src/content/config.ts`. The error message will name the file and the field that failed. Fix the frontmatter value to match the expected type.

### Images are not optimising or generating WebP

Ensure you are using `<Image />` or `<Picture />` from `astro:assets`, not plain HTML `<img>` tags. Plain `<img>` tags are passed through without processing.

### TypeScript errors in `.astro` files

Run `npm run check` (Astro's own type-checker for `.astro` files) in addition to `npm run typecheck`. Astro and `tsc` check different things.

### Netlify Forms not receiving submissions

Confirm that the hidden HTML `<form netlify>` element is present in the static HTML output (view source on the deployed page). Netlify scans the HTML at deploy time to register forms. If the form is rendered only client-side by the React island, Netlify will not detect it.

### Sitemap is missing pages

Confirm `site` is set in `astro.config.mjs`. Without a `site` value, `@astrojs/sitemap` will not generate a sitemap. Also confirm the pages are not excluded by a `noindex` meta tag or a `robots.txt` `Disallow` rule.

### Plausible not recording events

Check your browser's ad blocker — many block Plausible. Verify the script is loading in DevTools → Network, filtering for `plausible`. In development, Plausible intentionally does not record `localhost` traffic unless you use a custom domain.

### Mobile layout broken at 375 px

Open DevTools, set device to iPhone SE (375 px), and inspect the component. Common causes: a fixed-width element, an image without `max-w-full`, or a Tailwind class missing its `sm:` prefix. Always design mobile styles first (no prefix) and layer desktop styles (`md:`, `lg:`) on top.

---

<div align="center">

Built with care for African businesses by the Zimnovate team.

[zimnovate.com](https://zimnovate.com) · [hello@zimnovate.com](mailto:hello@zimnovate.com)

</div>
