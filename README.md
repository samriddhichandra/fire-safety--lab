# Fire Safety Lab

An interactive fire extinguisher learning experience built with React, Vite, and React Three Fiber. Explore a procedural warehouse training scene, practice extinguisher techniques, and work through six guided modules.

> This educational simulator is not a substitute for professional fire safety training or emergency services. If a fire is spreading, smoke is building, or you feel unsafe, evacuate and contact local emergency services.

## Features

- Interactive 3D warehouse scene with orbit and zoom controls
- Guided modules covering fire identification, extinguisher components, pressure, PASS technique, and response scenarios
- Progress, XP, and badge tracking persisted in the browser with `localStorage`
- URL hash navigation for linking directly to a module
- Responsive layout and reduced-motion support
- Procedurally generated 3D environment; no external model assets required

## Requirements

- Node.js 20 or later (Node.js 18.18+ should also work with the current toolchain)
- npm
- A modern browser with WebGL enabled for the 3D scene

## Local development

```bash
npm ci
npm run dev
```

Vite prints the local development URL in the terminal. To expose the dev server on your local network, run `npm run dev -- --host 0.0.0.0`.

## Build and preview

```bash
npm run build
npm run preview
```

The optimized static site is written to `dist/`. The preview command serves that production build locally; it is not intended to be the production hosting server.

## Deploy to Vercel

This is a static Vite application. No Vercel SDK, server runtime, or deployment dependency is required. Import the repository into Vercel or connect it with the Vercel CLI. The included `vercel.json` configures the build and output directory and rewrites app routes to `index.html`, so URLs using module hash navigation continue to load correctly.

Expected Vercel settings:

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variables | None required |

For a CLI deployment, install/use the Vercel CLI outside this project or use `npx vercel` when needed. It is intentionally not a runtime dependency of the app.

## Environment variables

The application currently requires no secrets or environment variables. Do not put private credentials in `VITE_*` variables; Vite embeds those values into the client bundle.

## Project layout

```text
src/
  chapters/             Guided lesson modules
  components/canvas/    Shared React Three Fiber scenes and 3D objects
  components/loaders/   Lazy-loading fallbacks
  components/ui/        HUD, panels, progress and badges
  data/content.js       Lesson, scenario, fire-class and badge content
  hooks/                Browser-persisted lesson progress
  pages/                Main landing and lesson experience
  styles.css            Tailwind layers and custom scene styling
```

## Browser support and performance

The scene relies on WebGL. On devices without WebGL, the rest of the page remains usable, but the interactive 3D canvas may not render. The training scene and lesson chapters are lazy-loaded to reduce the initial JavaScript payload. Progress is stored per browser and device; it is not synchronized between devices.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## License

No license is currently specified. Add a `LICENSE` file before granting reuse or distribution rights.
