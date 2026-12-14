# Ecoride Website

[![Version](https://img.shields.io/badge/version-1.04.099-blue)](.commits/1.04.099.md)

Ecoride’s public website for Malawi helps visitors choose an app, see how trips work and find payment, account and policy guidance. The website uses Next.js 16 App Router, React 19, strict TypeScript, Tailwind CSS 4 and Plus Jakarta Sans.

## Run locally

Use npm with the checked-in lockfile. Check the Node requirement in the locked Next.js package. The development server and production server below use different ports.

```sh
npm ci
npm run dev -- --port 3003
```

Open [the local homepage](http://localhost:3003). To inspect a production build, run these commands from the project root.

```sh
npm run build
npm run start -- --port 3011
```

The host must support Next.js route handlers. The payout guide uses the existing recording unless the optional public variable `NEXT_PUBLIC_DRIVER_PAYOUT_METHODS_VIDEO_URL` overrides it. The written instructions work independently of video playback. No backend credentials are required for the public walkthroughs.

## Find a journey

| Route | What to check |
| --- | --- |
| [Home](src/page-views/home-page.tsx) · `/` | Switch between Ride, Drive and Corporate. Each story has its own action. |
| [Ride](src/page-views/ride-page.tsx) · `/ride` | Book now or later, check the pickup pin and share the journey. |
| [Drive](src/page-views/drive-page.tsx) · `/drive` | Explore shifts, registration, trips and earnings. |
| [Corporate](src/page-views/corporate-page.tsx) · `/corporate` | Find a company in Ecoride Rider, check travel policy and contact the team. |
| [About](src/page-views/about-page.tsx) · `/about` | Find the Blantyre office and six anchored sections. |
| [Payments](src/page-views/payments-info-page.tsx) · `/drive/payments` | Compare cash and digital fares. Processing starts after each ride and usually takes 1–3 minutes. Arrival depends on the provider. |
| [Deletion](src/page-views/delete-me-page.tsx) · `/ecoride-user/delete-me` | Compare recovery and permanent deletion options before taking action in the app. |
| [Terms](docs/legal/terms.md) · `/about/terms` and [Privacy](docs/legal/privacy-policy.md) · `/about/privacy-policy` | Switch documents or jump to a section using Contents. |

The Ride header and footer offer Rider downloads. Drive offers Driver downloads. Other pages offer both apps. The [store settings](src/config/app-settings.ts) must match the HTTP 302 handlers for [Rider](src/app/download/route.ts) and [Driver](src/app/driver-download/route.ts). Login opens the configured external site.

## Change the site

Route entry points and metadata live in [src/app](src/app). Compose public views in [src/page-views](src/page-views) with [PublicLayout](src/layouts/public-layout.tsx). The root layout supplies organization and website JSON-LD. Keep [sitemap entries](src/app/sitemap.ts) and [robots rules](src/app/robots.ts) aligned with public routes.

- Read the [React guide](REACT_DEV_GUIDE.md) for component boundaries and [API guide](API_INTEGRATION_GUIDE.md) for service integration.
- Check the [design system](design-system.md) and [eight visual references](design-changes.md) before changing layout or motion.
- Use the [browser guide](docs/testing/website-layout.md) to configure Puppeteer for `npm run qa:visual`. The suite covers 22 combinations of route and viewport.

```sh
npm run lint
npm run typecheck -- --incremental false
npx tsc --noEmit --incremental false
```

## Releases

The private website package uses a padded major, minor and build. Keep the package version, both lockfile roots, the badge and its note link together. Each merged PR, including a documentation change, advances one build. A batch stamp that only records earlier builds consumes no extra number. See the [numbering policy](AGENTS.md#website-release-numbering), [changelog](CHANGELOG.md) and [redesign inventory](.commits/1.04.089.md).
