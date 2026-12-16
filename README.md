# Gradmy

Gradmy is a responsive coming-soon landing page for an upcoming learning
platform. It is built with vanilla JavaScript, CSS, and Vite, with GSAP and
Lenis for motion and Three.js available for 3D scene components.

## Requirements

- Node.js 18 or newer
- npm

## Local development

```sh
npm ci
npm run dev
```

Vite prints the local development URL after the server starts.

## Build and preview

```sh
npm run build
npm run preview
```

The production site is generated in `dist/`. This output is build-generated
and is intentionally not committed.

## Project structure

```text
.
├── index.html
├── src/
│   ├── animations/     # GSAP hero animation timeline
│   ├── interactions/   # CTA interaction
│   ├── styles/         # Site styles
│   ├── three/          # Three.js scene, object, and texture helpers
│   ├── config.js       # CTA destination and notification configuration
│   └── main.js         # Application entry point
├── package.json
└── vercel.json
```

To connect the call to action to a waitlist, configure `ctaUrl` or
`onNotifyClick` in `src/config.js`.

## Deploy to Vercel

Import this repository into Vercel and use the repository root as the project
root. `vercel.json` configures `npm ci`, `npm run build`, and the `dist`
output directory.
