# Fluxurious Tech — Spatial × Liquid Redesign

A complete visual and engineering redesign of three core pages of **[fluxurioustech.com](https://www.fluxurioustech.com/)**, combining real-time 3D rendering, shader atmosphere, selective liquid-glass UI optics, and one signature liquid-chrome brand interaction.

## 🚀 Live Demo

Try the live redesign here: [Fluxurious Tech Redesign](https://fluxurious-redesign-lemon.vercel.app)

---

## Creative Architecture & Reference Hierarchy

1. **Primary Foundation — React Three Fiber v9 + Drei v10 (`pmndrs/react-three-fiber`)**
   - **`FluxPrismScene`** (`/`): Full-bleed refractive diamond sculpture (`MeshTransmissionMaterial` + brushed obsidian core + dual gyroscope rings + instanced coordinate constellation) with mouse parallax, scroll choreography, and live **Iris / Mint / Chrome** controls.
   - **`ServiceArtifactScene`** (`/services`): Sticky spatial split-screen stage featuring **8 unique procedural 3D sculptures**, one for each real Fluxurious Tech service.
   - **`StudioOrbitScene`** (`/about`): Central obsidian diamond monolith surrounded by **5 orbital rings** linked interactively to the 5-step sprint rhythm.
   - All R3F scenes use baked procedural `<Environment resolution={256} frames={1}>` + `<Lightformer>` studio softboxes (zero external HDR downloads).

2. **Visual Atmosphere — ShaderGradient (`ruucm/shadergradient`, MIT)**
   - **`AtmosphereShader`** (`@shadergradient/react@2.4.25`): One restrained, organic fluid `waterPlane` vertex-displacement shader behind the Homepage Hero prism using `lightType="3d"`, capped `pixelDensity={1}`, offscreen viewport pausing, and reduced-motion support.

3. **Selective Interface Treatment — Liquid Glass (inspired by `dashersw/liquid-glass-js`, MIT)**
   - Pure CSS + lightweight SVG `<feDisplacementMap>` filter (`LiquidGlassDefs.tsx`) avoiding heavy `html2canvas` DOM capture overhead.
   - Applied **selectively** to the floating capsule navigation bar, primary CTA buttons, and the **Prism Optics** control pill.

4. **One Signature Brand Interaction — Liquid Logo (`paper-design/liquid-logo`, Apache 2.0)**
   - **`LiquidBrandMark`** (`@paper-design/shaders-react@0.0.84` `LiquidMetal`): Masks Fluxurious Tech's authentic `/assets/logo.png` wordmark through an interactive liquid metallic chrome fragment shader on the **About Us** page.

---

## Tech Stack

- **React 19** + **TypeScript 5.7** + **Vite 6**
- **Three.js 0.188** + **@react-three/fiber 9** + **@react-three/drei 10**
- **@shadergradient/react 2.4** + **@paper-design/shaders-react 0.0.84**
- **Framer Motion 12** + **Motion 15** + **Lucide React**
- **Tailwind CSS v4** (`@tailwindcss/vite`) + **React Router v7**

---

## Performance & Resilience

- Async lazy loading (`React.lazy` + `Suspense`) for every 3D scene, shader backdrop, and liquid logo component.
- Separate vendor chunks (`vendor-three`, `vendor-r3f`, `vendor-shaders`, `vendor-motion`) configured in `vite.config.ts`.
- `WebGLErrorBoundary` + `webglcontextlost` recovery + WebGL capability detection with clean SVG/CSS fallbacks.
- `IntersectionObserver` offscreen GPU pause + full `prefers-reduced-motion` compliance.

---

## Local Development & Deployment

**Live Vercel Deployment:** [https://fluxurious-redesign-lemon.vercel.app](https://fluxurious-redesign-lemon.vercel.app)

```bash
npm install
npm run dev
npm run build
npm run preview
```

`vercel.json` is preconfigured with SPA fallback rewrites so direct visits to `/services` and `/about` work cleanly on Vercel (`npm run build` / `dist`).
