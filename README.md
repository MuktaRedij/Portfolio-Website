# Mukta Redij — Portfolio

A responsive personal portfolio presenting Mukta Redij's work and experience across AI, full-stack development, education, projects, certifications, and achievements.

## Technology stack

- React 19 and TypeScript
- TanStack Start and TanStack Router
- Vite
- Tailwind CSS 4
- Radix UI and Lucide icons
- Cloudflare Workers tooling through Wrangler

## Project structure

```text
src/
├── assets/                 # Local images and media
├── components/
│   ├── common/             # Shared presentation components
│   ├── layout/             # Site navigation, footer, and background effects
│   ├── sections/           # Portfolio page sections
│   └── ui/                 # Reusable UI primitives
├── hooks/                  # Shared React hooks
├── lib/                    # Runtime helpers and error handling
├── routes/                 # TanStack file-based routes
├── routeTree.gen.ts        # Generated TanStack route tree
├── router.tsx              # Router construction
├── server.ts               # Cloudflare SSR entry
├── start.ts                # TanStack Start configuration
└── styles.css              # Global design tokens and styles
```

## Requirements

- Node.js 20 or newer
- npm

## Install

```sh
npm ci
```

## Development

```sh
npm run dev
```

The local Vite server listens on port `8080`.

## Quality checks and production build

```sh
npm run lint
npm run typecheck
npm run build
```

To serve the production client bundle locally:

```sh
npm run preview
```

The Cloudflare build emits client assets to `dist/client` and the Worker bundle to `dist/server`.

## Deployment

- **Cloudflare Workers:** Build with `npm run build`, then deploy the generated Worker configuration:

  ```sh
  npx wrangler deploy --config dist/server/wrangler.json
  ```

- **Vercel:** Connect the repository and retain the existing `vercel.json` rewrite. Configure a TanStack Start-compatible runtime adapter; the current Vite build is configured for Cloudflare Workers.
- **Netlify:** The existing `netlify.toml` runs `npm run build` and publishes `dist/client`. This build does not generate `dist/client/index.html`, although the current redirect targets it, so configure a compatible TanStack Start adapter or prerendered output before deploying as a static site.

Keep the platform-specific configuration aligned with each provider's build and output settings when changing deployment targets.
