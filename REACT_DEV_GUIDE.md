# React development guide

The public website uses Next.js 16 App Router, React 19, strict TypeScript and Tailwind CSS 4. See the [setup guide](README.md) and [visual rules](design-system.md).

## Follow a route

Start with [Ride](src/app/ride/page.tsx). The route owns metadata. Its [page view](src/page-views/ride-page.tsx) composes the layout, story data, walkthrough and guides. Keep route views in src/page-views. Reserve src/app for routing concerns.

| Responsibility | Implementation |
| --- | --- |
| Navigation, themes and metadata | [site-content.ts](src/config/site-content.ts) |
| Stores, contact details and payout video | [app-settings.ts](src/config/app-settings.ts) |
| Shared Driver and Corporate stories | [stories.ts](src/config/stories.ts) |
| Step order, descriptive text, screens and tap positions | [app-tours.ts](src/config/app-tours.ts) |
| Shared app selection and header mode | [PublicLayout](src/layouts/public-layout.tsx) |
| Policy parsing and rendering | [legal-documents.ts](src/lib/legal-documents.ts) and [LegalDocumentView](src/components/legal/legal-document.tsx) |

## Keep state local

- [IndexHeader](src/components/widgets/index-header.tsx) owns the scroll state and a ref to the native menu. Only an overlaid header listens to scroll. Outside pointer and focus events dismiss the panel. Escape returns focus to its summary. Remove document and window listeners during cleanup.
- [RideStories](src/components/widgets/ride-stories.tsx) requires a nonempty story tuple. Derive the photo, title, audience and action from the selected index. With one story omit the carousel controls. With multiple stories give each selector a distinct name, using the story title when the audience is shared.
- [AppTour](src/components/widgets/app-tour.tsx) advances the active index with wraparound. The next frame previews the following step. Only the active screen is exposed to assistive technology. Use stable screen keys and keep the polite announcement separate from the arrows. The section takes its accessible name from the visible heading, which can contain a link.
- Use IntersectionObserver for the one-time reveal and disconnect on cleanup. Keep the first step server-rendered, retain the ordered fallback instructions and respect reduced motion. Avoid timers for story changes.

## Preserve app and support journeys

Pass the same app list to the header and footer. Keep the Rider and Driver destination pairs aligned with the two HTTP 302 handlers. The header and footer use explicit store links. The retained [client hook](src/hooks/use-download-url.ts) reads a stable device snapshot via useSyncExternalStore. Its server snapshot points to Android. The current views do not call these device helpers.

Use [AppGuides](src/components/widgets/app-guides.tsx) for paired screens with one onward action. Use [GuideSteps](src/components/widgets/guide-steps.tsx) for ordered instructions. Keep the cash explanation, written payout setup and app-specific deletion choices readable without video playback or account access. Leave account operations in the apps.

## Styling and verification

Import Tailwind and the TypeScript theme through [main.css](src/styles/main.css). Keep resets in the base layer. Reuse the story gutter, shared heading, section anchors and icon exports. Keep app imagery under public/journeys and verify that captures contain fictional data.

Run the checks appropriate to the change. Use the [browser guide](docs/testing/website-layout.md) for interactive journeys. Type checking can run without writing a cache.

```sh
npm run lint
npm run typecheck -- --incremental false
npx tsc --noEmit --incremental false
```
