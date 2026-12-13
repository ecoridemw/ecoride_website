# Website layout and font regression checks

The October 1, 2026 font change retains Plus Jakarta Sans (`--font-pjs`). The layout failure came from an incomplete Tailwind v4 migration, not the font loader:

- The installed v4 PostCSS plugin needs `@import "tailwindcss"` and an explicit `@config` for the existing TypeScript theme.
- Global reset and typography imports must live in the `base` cascade layer. Unlayered `* { margin: 0 }`, `a { color: inherit }`, image display, and form font rules otherwise override Tailwind utilities, removing centering, spacing, link colors, and inline logos.
- Arbitrary grid column separators use underscores in v4. Commas inside functions such as `minmax(0,280px)` remain commas. This repair restores the existing column ratios across route views, the footer, and legal documents.

The Home, Ride, Drive and Corporate campaigns render the first portrait eagerly at high priority. Use the original pre-encoded WebP at its native aspect ratio with a mobile crop. Subsequent portraits and tour screens use lazy loading. Static screen order and actions live in the route views and app-tours configuration.

## Capture handling

Use the 031226 rider Home, destination, payment and SafetyHub screens alongside confirmation and precise pickup. Driver Home comes before closed shifts, trip details, returning riders, account and payout setup. Corporate uses the hub, policy and ride picker. Keep the real UI. Use fictional addresses, wallet data and map locations before encoding rider screens and replace driver names, photos, identifiers, maps, trip times and amounts with fictional examples before export. Driver Home shows MWK 346,791 as an illustration. Review each flattened image before adding it to public/journeys. Never include private sources or capture account information in the repository.

The production previews are [Home](../ideas/home.jpg), [Ride](../ideas/ride.jpg), [Drive](../ideas/drive.jpg) and [Corporate](../ideas/corporate.jpg). Capture each at 1536 × 1024 in Chrome with a full-page screenshot after loading fonts and decoding all images. Inspect mobile crops separately.

## Service pages and policies

Use the same Chrome viewport for [Driver payments](../ideas/driver-payments.jpg) and [Account deletion](../ideas/account-deletion.jpg). Capture the opening viewport for [Terms](../ideas/terms.jpg) and [Privacy](../ideas/privacy-policy.jpg) so the document switcher, dates, contents and first section stay legible.

The browser suite follows fragment links by keyboard, checks the payout video markup, decodes its poster, verifies the written alternative, compares Driver badges with both redirects and inspects support links without contacting anyone. It checks both document outlines against every rendered heading and opens the mobile contents by keyboard. Verify the remote recording by loading video metadata separately when the media host is reachable. When changing reader presentation, compare article text, dates and section IDs against the previous build.

## Run browser checks

The existing `qa:visual` npm command now has a Puppeteer implementation. Supply an installed Puppeteer module using `PUPPETEER_MODULE`, or install it outside the project to avoid changing application dependencies:

```bash
npm install --prefix /tmp/ecoride-browser-qa puppeteer
npm run build
npm run start -- --port 3011
```

In another terminal:

```bash
PUPPETEER_MODULE=/tmp/ecoride-browser-qa/node_modules/puppeteer/lib/puppeteer/puppeteer.js \
ECORIDE_QA_URL=http://127.0.0.1:3011 \
npm run qa:visual
```

Use the actual module entry path for your installed Puppeteer version. `ECORIDE_QA_OUTPUT` optionally overrides the default `/tmp/ecoride-website-visual-qa` screenshot/report directory. These variables configure the QA runner only.

The runner checks nine routes at desktop/mobile widths and four extra Home widths (320, 768, 1024, 1920), including font loading, centered containers, desktop grid columns, store links against both redirect routes, badge sizes, campaign actions, mobile navigation and Escape, all six About anchors, 404 recovery, tour selection and rapid reversal, reduced motion, and the Home hero and tour copy without JavaScript. It rejects browser runtime errors and observed LCP-loading warnings. It makes only GET/HEAD requests and blocks embedded third-party frame navigation; it never submits forms. The runner writes diagnostic screenshots outside the repository. This is layout/loading regression coverage, not a Lighthouse or field Core Web Vitals score.

References: [Tailwind v4 migration](https://tailwindcss.com/docs/upgrade-guide), [Next.js image loading](https://nextjs.org/docs/app/api-reference/components/image).

## Verification on October 1, 2026

- Compared public Inter and local Plus Jakarta Sans builds with Puppeteer screenshots and computed styles. At 1440px, the repaired 1376px centered shell and Home column widths match the public build. The public build also reproduces the 768px hero overlap corrected by the new breakpoint.
- `npm run build`, `npm run typecheck -- --incremental false`, and `npx tsc --noEmit --incremental false` pass. Scoped Prettier checks and `git diff --check` pass.
- Production browser regression passes all 22 route/viewport checks, mobile menu interactions, and the JavaScript-disabled hero check. A separate dev-server check confirms both Home hero images load eagerly and no LCP-loading warning is emitted.
- `npm run lint` cannot initialize because the existing FlatCompat/Next ESLint configuration throws `TypeError: Converting circular structure to JSON`. No lint pass is claimed. The production build retains existing module-type and dynamic-filesystem tracing warnings.
- Browser evidence is in `/tmp/ecoride-website-layout-qa` on the validation workstation. Concurrent marketing-card presentation edits were preserved; the production screenshots/checks describe the repair build captured before those subsequent edits. No production deployment was performed.
