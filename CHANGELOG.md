<!-- markdownlint-disable MD024 MD060 MD022 MD032 -->
# Changelog

Each merged change has a [build note](.commits/). Website releases follow the [padded numbering rules](AGENTS.md#website-release-numbering). The legacy entries below keep their original version labels.

## Website redesign · 2026-12-13

The last four-part version was [1.0.4.6](.commits/1.0.4.6.txt). The dependency repair and 19 redesign PRs brought the website to [1.04.089](.commits/1.04.089.md). That note lists the PRs, source heads and validation evidence in order.

| Builds | Changes |
| --- | --- |
| [070](.commits/1.04.070.md) | Updated Next.js, restored flat ESLint checks and shared device detection between download hooks. |
| [071](.commits/1.04.071.md)–[076](.commits/1.04.076.md) | Added public navigation, photographic stories, app walkthroughs, app-specific guides, local contact and 404 recovery. Added browser coverage and four screenshots. |
| [077](.commits/1.04.077.md)–[080](.commits/1.04.080.md) | Reworked payment help, deletion instructions and both policy readers. Retained the legal sources and recorded four service page previews. |
| [081](.commits/1.04.081.md)–[085](.commits/1.04.085.md) | Aligned gutters, clarified immediate payout processing and provider arrival, revised Home copy and captions, and limited zoom to the hovered phone. |
| [086](.commits/1.04.086.md)–[089](.commits/1.04.089.md) | Added social icons, compact app-specific downloads, a fixed Ride caption and a Corporate walkthrough link to Ride. |

### Contributor documentation

| Build | Guide |
| --- | --- |
| [1.04.090](.commits/1.04.090.md) | [Release policy and checks](AGENTS.md) |
| [1.04.091](.commits/1.04.091.md) | [Design system](design-system.md) |
| [1.04.092](.commits/1.04.092.md) | [Journey decisions](design-changes.md) |
| [1.04.093](.commits/1.04.093.md) | [React implementation](REACT_DEV_GUIDE.md) |
| [1.04.094](.commits/1.04.094.md) | [Browser regression guide](docs/testing/website-layout.md) |
| [1.04.095](.commits/1.04.095.md) | This release index |

The [README](README.md) follows this index in build 1.04.096. Its version badge points to the current release note.

## Historical entries

## [1.0.1] - 2026-06-07

### Added

- Better padding and scaling for mobile devices on every page.

### Validated

- `npx tsc --noEmit -p tsconfig.json` passes.
- `npm run build` passes without errors.
- `git diff --stat` confirms scope across home page view, marketing card widget, shared CSS variables/main styles, and new screenshot asset directories.
- Home page now references and renders the newly added framed and processed screenshot asset paths.

### Documentation

- Added this `1.0.1.0.txt` release-note file in `.commits/` following the established 1.0.0.9 structure and detail level.

### Pending

- Login and ride sharing hooks natively in the app are still pending and will be scoped in a future release, but the home page now includes the new marketing assets that will support those features once live.  

---

## [1.0.0] - 2026-04-19

### Added

- Rebuilt the public website foundation around Next.js App Router, TypeScript, Tailwind CSS, and a typed src architecture.
- Added core public marketing routes for Home, Ride, Drive, Corporate, About, and a branded not-found page.
- Added shared public layout, reusable header/footer/widgets, route-level page views, and config-driven content/theme structure.
- Added route-specific color surfaces with the requested soft diagonal intensity treatment and rounded marketing UI system.
- Added typed SEO helpers, route metadata, JSON-LD structured data support, robots generation, and sitemap generation.
- Added future-facing app settings, feature flags, icons, utility helpers, service scaffolding, and state placeholders for later phases.
- Added public branding assets and static host config files under public.

### Resolved

- Removed the old single-page entry approach and completed the migration to a server-first Next.js setup for SEO.
- Fixed the App Router build conflict caused by placing route view files under src/pages by moving them to src/page-views.
- Updated lint configuration to ignore archived legacy files and Next-generated artifacts.

### Validated

- Lint passes for the new website codebase.
- Production build passes successfully.
- Local development preview was verified in the browser after startup on port 3003.

### Documentation

- Rewrote README.md to describe the Next.js App Router project structure and run/build workflow.
- Updated API_INTEGRATION_GUIDE.md to replace old Vite assumptions with NEXT_PUBLIC environment usage and Next.js patterns.

### Pending

- Expand route content depth, imagery, and interaction polish for the main marketing pages.
- Implement deeper corporate/about storytelling sections and stronger mobile refinement.
- Connect real backend integrations and auth flows in later phases when public-site scope is extended.

---
