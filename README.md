# Fluxurious Tech — Website Redesign

A complete visual and frontend redesign of three core pages of **[fluxurioustech.com](https://www.fluxurioustech.com/)**, built as a Swiss-editorial digital product engineering experience using React, Vite, TypeScript, Tailwind CSS v4, Framer Motion, and Lucide React.

---

## Redesigned Pages

1. **Homepage (`/`) — Monumental Editorial Showcase**
   - Above-the-fold asymmetric hero with an interactive live product switcher showcasing authentic shipped builds (`NetWealth India`, `DreamStack`, `Bayside Sports`, `FitZone Gym`).
   - Clear footnote explaining the `*1-week MVP` sprint distinction alongside the 4-week full-stack roadmap.
   - Dark obsidian **Core Offerings** band (`Websites`, `Mobile Apps`, `Backend Systems`) with authentic product imagery.
   - Interactive split-pane **Featured Projects** selector with tags, accurate descriptions, and live demo links.
   - 6-discipline **What's Under the Hood** capability ledger.
   - Interactive **4-Week Sprint Roadmap** stepper (`Week 01`–`Week 04`).
   - **Why Choose Fluxurious Tech** studio standards and typographic **Client Testimonials** (without placeholder `placehold.co` avatars).

2. **Services (`/services`) — Interactive Engineering Specification Index**
   - Editorial masthead with four studio pillars (`Rapid Delivery`, `Clean Architecture`, `100% IP Ownership`, `Clear Communication`).
   - Sticky category filter bar (`All 8`, `Development 4`, `Design 1`, `Business 1`, `AI 1`, `Marketing 1`) with shared-element underline motion.
   - Expandable **specification accordion rows** replacing identical card grids — revealing business outcomes, core stacks, defined deliverables, 5-step sprint workflows, and authentic reference previews.
   - URL hash deep-linking from footer solution links (e.g. `/services#ui-ux-design`).
   - **Transparent Sprint Models** band reflecting published FAQ guidance (`Starter Sprint` from `$2,499`, `Pro Full-Stack` at `$4,999`, and `Combined Bundle` savings).
   - **5-Step Rapid Delivery Method** and filterable **FAQ ledger**.

3. **About Us (`/about`) — Studio Manifesto & Visual Craft Story**
   - Reimagines the sparsest page on the original site into a visual-editorial manifesto pairing authentic shipped work (`NetWealth India`, `DreamStack`, `Music App`) with verified company facts.
   - Dark obsidian proof band highlighting verified metrics (`150+` Projects Delivered, `50+` Happy Clients, `7 Days` Average Delivery, `24/7` Support Available).
   - Honest studio story anchored in **Thane, Mumbai Metro, India · IST (UTC+5:30)**, studio standards, working philosophy, discipline showcase, audience matrix, and direct contact sheet.

---

## Phase 1 — Live Website Audit Findings

| Area | Original Site Weakness | Redesign Solution |
| :--- | :--- | :--- |
| **Visual Language** | Heavy dark-purple neon glassmorphism, generic stock Storyset cartoons, glowing pills | Warm alabaster (`#F6F4EF`) & obsidian (`#111114`) Swiss-editorial canvas with calibrated studio iris (`#6418C3`) accent |
| **Typography** | Stretched `Syne` display clipping on `/pricing`; faint contrast subtitle on `/contact` | `Space Grotesk` + `Plus Jakarta Sans` + `JetBrains Mono` with fluid `clamp()` sizing and WCAG AA/AAA contrast |
| **Scroll Reveals** | Aggressive `opacity: 0` / unmounting on scroll (`once: false` behavior) hiding cards | Reliable `viewport={{ once: true, amount: 0.12 }}` reveals with `MotionConfig reducedMotion="user"` |
| **Credibility** | `placehold.co` initial avatars on testimonials; duplicate `Student Dashboard` description; unexplained `1 Week*` asterisk | Refined typographic quote layout; accurate project descriptions verified against live screenshots; clear `*` footnote |
| **Navigation & Mobile** | Floating `Ask FluxBot` overlapping mobile hero CTA; footer solution links all identical | Clean sticky header with responsive drawer, zero floating overlaps, deep-linked `/services#<id>` footer links |
| **Pricing Clarity** | Services FAQ quoted `$2,499` / `$4,999` while `/pricing` showed only `"Custom Scope"` | Unified sprint investment band on `/services` transparently citing published FAQ guidance |
| **Media Weight** | Unoptimized PNG screenshots up to `4.1 MB` (`work-gym.png`) and `1.6 MB` (`work-bayside.png`) | Authentic screenshots optimized to `1.79 MB` total across all 10 assets |

---

## Creative Direction & Design System

- **Color System**
  - Paper canvas: `#F6F4EF` · Elevated surface: `#FFFFFF` · Warm tint: `#ECE8DF`
  - Obsidian anchor bands & footer: `#111114` · Soft obsidian: `#1B1B20`
  - Studio Iris accent (on light, >7:1 contrast): `#6418C3` · Bright Iris (on dark, >8:1 contrast): `#C892FF`
  - Hairline rules: `#D4D0C7` (light) / `#2C2C34` (dark)
- **Typography**: `Space Grotesk` (headings), `Plus Jakarta Sans` (body), `JetBrains Mono` (indices, metadata, stacks)
- **Motion**: Restrained architectural easing `[0.22, 1, 0.36, 1]`, compositor-only properties (`transform`, `opacity`), full `prefers-reduced-motion` compliance
- **Accessibility**: Semantic landmarks, skip link, single `<h1>` per page, keyboard-accessible tabs/accordions/dialog, visible `:focus-visible` outlines, forced-colors support, unique route `<title>` updates

---

## Tech Stack

- **Framework**: React 19 + TypeScript 5.7
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing**: React Router v7
- **Animation**: Framer Motion 12
- **Icons**: Lucide React

---

## Project Structure

```text
fluxurious-redesign/
├── public/
│   ├── assets/              # Optimized authentic Fluxurious Tech product screenshots & logo
│   └── favicon.svg          # Geometric diamond-O SVG favicon
├── src/
│   ├── components/
│   │   ├── BrandMark.tsx    # Vector wordmark (light & dark tones)
│   │   ├── CtaBand.tsx      # Shared obsidian conversion section
│   │   ├── Footer.tsx       # Studio footer with deep links & authentic contact details
│   │   ├── Header.tsx       # Sticky header + accessible mobile drawer
│   │   ├── ProjectBriefModal.tsx  # Validated inquiry dialog with email & WhatsApp handoff
│   │   └── Reveal.tsx       # Scroll reveal wrapper (once: true)
│   ├── data/
│   │   └── fluxurious.ts    # All verified company copy, projects, services, roadmap & FAQs
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── ServicesPage.tsx
│   │   └── AboutPage.tsx
│   ├── App.tsx              # Router, route titles, page transitions & modal state
│   ├── index.css            # Tailwind v4 design tokens, accessibility & grid utilities
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json              # SPA rewrite rule for client-side routing on Vercel
└── vite.config.ts
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build locally
npm run preview
```

---

## Deploying to Vercel

This repository includes `vercel.json` with SPA fallback rewrites so direct visits to `/services` and `/about` resolve cleanly.

1. Push the repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the detected defaults:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.

Alternatively, deploy directly with the Vercel CLI:

```bash
npx vercel --prod
```

---

## Factual Integrity

All company information, services, timelines, stats, testimonials, contact details (`fluxurioustech@gmail.com`, `+91 8591903004`, `Thane, Mumbai Metro, India`), and project screenshots are sourced directly from the live [fluxurioustech.com](https://www.fluxurioustech.com/) website. No team members, clients, metrics, or achievements were fabricated.
