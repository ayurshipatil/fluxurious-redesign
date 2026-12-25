# Fluxurious Tech — Spatial Redesign (React Three Fiber)

A complete redesign of three core pages of **[fluxurioustech.com](https://www.fluxurioustech.com/)**, built under the **Obsidian Optics** creative direction and powered by **React Three Fiber v9**, **Drei v10**, **Three.js**, **Framer Motion**, **TypeScript**, and **Tailwind CSS v4**.

---

## Creative Direction: Obsidian Optics

Inspired by [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber), [Drei](https://github.com/pmndrs/drei), and the [PMNDRS examples gallery](https://pmndrs.github.io/examples/), every 3D scene serves the brand identity and engineering disciplines of Fluxurious Tech:

- **Palette**: Deep obsidian void (`#06060A`), stage (`#0B0B12`), elevated panel (`#12121B`), warm alabaster ink (`#F5F3EE`), electric iris (`#B87CFF`), and mint (`#4FF0B7`).
- **Lighting**: Zero external HDR fetches — every scene uses baked procedural `<Environment resolution={256} frames={1}>` with `<Lightformer>` studio softboxes.
- **Typography**: `Space Grotesk` (display headings), `Plus Jakarta Sans` (body prose), and `JetBrains Mono` (telemetry, indices, tech stacks).

---

## Three Redesigned Pages & 3D Experiences

1. **Homepage (`/`)**
   - **`FluxPrismScene`**: Full-bleed optical refractive glass diamond centerpiece (`MeshTransmissionMaterial` + brushed obsidian core + counter-rotating gyroscope rings + instanced coordinate constellation) with mouse parallax, scroll choreography, and live **Iris / Mint / Chrome** finish controls.
   - **`StudioCubeScene`**: Upgraded interactive R3F cube inside **Core Offerings** with drag-to-rotate `PresentationControls`, `ContactShadows`, and live **Mint (`#4FF0B7`) / Iris (`#B87CFF`)** finishes.
   - Authentic shipped **Featured Projects** switcher, 6-capability **Under the Hood** ledger, interactive **4-Week Sprint Roadmap**, studio standards, and typographic testimonials.

2. **Services (`/services`)**
   - **`ServiceArtifactScene`**: Sticky spatial split-screen stage featuring **8 unique drag-to-inspect procedural 3D sculptures**, one for each real service (`UI/UX Design`, `Frontend Development`, `Backend & Database Systems`, `Mobile App Development`, `Full Stack & Cloud Deployment`, `E-Commerce & Payment Engines`, `AI Agents & Smart Chatbots`, `SEO & Organic Growth`).
   - Category filter bar, URL hash deep-linking (`/services#ui-ux-design`), authentic uncropped reference previews, transparent FAQ-backed sprint tiers (`$2,499` Starter / `$4,999` Pro Full-Stack / Custom Bundles), 5-step delivery method, and filterable FAQ ledger.

3. **About Us (`/about`)**
   - **`StudioOrbitScene`**: Central obsidian diamond monolith encircled by **5 tilted precision orbital rings** interactively linked to Fluxurious Tech's 5-step sprint rhythm (`01 Discovery & Scope` → `05 Launch & Handover`).
   - Verified studio metrics (`150+` Projects Delivered, `50+` Happy Clients, `7 Days` Average Delivery, `24/7` Support Available), Thane/Mumbai studio background, working philosophy, uncropped craft gallery, partner matrix, and direct contact sheet.

---

## Performance & Resilience

- **Lazy-Loaded 3D Chunks**: All four R3F scenes load asynchronously via `React.lazy` + `Suspense`; `three`, `@react-three/fiber`/`drei`, and `framer-motion`/`motion` are split into cached vendor chunks via `vite.config.ts`.
- **Offscreen GPU Pause**: `IntersectionObserver` switches `<Canvas frameloop>` to `"never"` when scrolled offscreen.
- **Fault Tolerance**: `WebGLErrorBoundary` + `webglcontextlost` recovery + WebGL capability detection gracefully degrade to crisp geometric SVG fallbacks.
- **Accessibility**: `prefers-reduced-motion` support across CSS, Framer Motion, and R3F scenes, semantic landmarks, skip link, keyboard navigation, and WCAG AA/AAA contrast.

---

## Tech Stack

- **React 19** + **TypeScript 5.7** + **Vite 6**
- **Three.js 0.188** + **@react-three/fiber 9** + **@react-three/drei 10**
- **Framer Motion 12** + **Motion 15** + **Lucide React**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router v7**

---

## Local Development

```bash
npm install
npm run dev
npm run build
npm run preview
```

---

## Vercel Deployment

`vercel.json` is preconfigured with SPA fallback rewrites so direct visits to `/services` and `/about` work cleanly. Import the repository at [vercel.com/new](https://vercel.com/new) with defaults (`npm run build` / `dist`), or run `npx vercel --prod`.

---

## Factual Integrity

All company information, services, timelines, stats, testimonials, contact details (`fluxurioustech@gmail.com`, `+91 8591903004`, `Thane, Mumbai Metro, India`), and product screenshots are sourced directly from [fluxurioustech.com](https://www.fluxurioustech.com/).
