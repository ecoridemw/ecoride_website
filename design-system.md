# Ecoride Website Design System

## Purpose

This document defines the visual, structural, interaction, accessibility, and implementation rules for the Ecoride public website.

It exists to do four things:

1. Preserve consistency across Home, Ride, Drive, Corporate, About, and future public routes.
2. Translate the original product prompts into stable design-system rules.
3. Align design decisions with the actual implementation in Next.js App Router, TypeScript, and Tailwind CSS.
4. Provide a technical governance layer so future contributors can extend the site without drifting from the established language.

This is the source-of-truth document for public-site consistency. If a future change conflicts with this document, the conflict must be resolved intentionally and the document must be updated in the same change.

---

## 1. Design System North Star

The Ecoride website is a:

- Local-first public marketing platform for Malawi.
- Server-first, SEO-sensitive, App Router-based website.
- High-clarity, low-noise interface.
- Rounded, elevated, color-led design system.
- High contrast on photographs, dark tour stages and light reading surfaces.
- Mobile-first system with desktop expansion.

The system is not meant to be generic SaaS UI. It should feel specific, grounded, bold, and operationally credible.

### Core Principles

#### 1.1 Local-first clarity

The interface should feel rooted in real transport use cases in Malawi. Copy, layout, and hierarchy must prioritize practical trust over abstract marketing language.

#### 1.2 Server-first delivery

The public site should default to React Server Components and semantic HTML. Client-side logic should be limited to genuine interactivity such as navigation menus or dropdowns.

#### 1.3 Audience color

Home changes color with the selected audience. Use the rider, driver or corporate treatment to connect a portrait to its action. Service and policy pages use lighter surfaces for sustained reading.

#### 1.4 Text contrast

Use white over darkened portraits and dark tour backgrounds. Use slate text on light pages and the sticky white header. Preserve visible keyboard focus on every surface.

#### 1.5 Rounded, elevated minimalism

The system favors rounded controls and cards with restrained depth. Elevation should support clarity, not decoration.

#### 1.6 Consistency over novelty

New components should be built from existing tokens and patterns before introducing new visual behaviors.

---

## 2. System Boundaries

This design system applies to:

- Public route shells.
- Shared layout and navigation.
- Shared typography rules.
- Shared buttons, cards, headings, and footer patterns.
- Route-specific page surfaces.
- Content structure and hierarchy expectations.
- Accessibility and SEO-sensitive markup.

This document does not define:

- Authenticated product UI.
- Dashboard UI.
- Internal admin tools.
- Native mobile app UI.

---

## 3. Source of Truth Hierarchy

The design system is implemented across these files and should remain aligned with them:

- `DESIGN_SYSTEM.md`: human-readable system definition.
- `src/styles/variables.css`: base design tokens.
- `src/styles/typography.css`: font and letter-spacing rules.
- `tailwind.config.ts`: Tailwind token exposure.
- `src/styles/main.css`: shared surface, motion, and gradient behaviors.
- `src/config/site-content.ts`: route themes, SEO copy, structured content arrays, and public navigation patterns.
- `src/config/app-settings.ts`: contact, download, and public business details.
- `src/layouts/public-layout.tsx`: page-surface application and global route shell.

If a token exists in both code and documentation, code is the executable source of truth and this document must describe that implementation accurately.

---

## 4. Design Tokens

### 4.1 Color Tokens

#### Core brand colors

Defined in `tailwind.config.ts`:

| Token | Value | Usage |
| --- | ---: | --- |
| `brand.red` | `#f0453d` | Campaign punctuation and driver accents |
| `brand.teal` | `#2c9c8e` | Ride route identity |
| `brand.blue` | `#2196F3` | Corporate route identity |

#### Text and surface tokens

Defined in `src/styles/variables.css`:

| Token | Value | Usage |
| --- | ---: | --- |
| `--text-primary` | `rgba(255, 255, 255, 1)` | Primary text |
| `--text-secondary` | `rgba(255, 255, 255, 0.76)` | Secondary body copy |
| `--text-tertiary` | `rgba(255, 255, 255, 0.62)` | Lower-priority labels |
| `--surface-border` | `rgba(255, 255, 255, 0.18)` | Glass-card borders |
| `--surface-muted` | `rgba(255, 255, 255, 0.08)` | Low-emphasis overlays |
| `--surface-strong` | `rgba(255, 255, 255, 0.16)` | Stronger overlays |

### 4.2 Route surfaces

`PublicLayout` supplies `--page-color` and `--page-color-gradient` from `pageThemes`. Its light tone lets each section own its surface. Keep the default brand surface for views that opt into it. The campaign uses `--film` and `--shade` for contrast. The tour uses its own stage and signal colors.

| Audience | Stage | Signal |
| --- | --- | --- |
| Rider | `#082d2c` | `#80f4cd` |
| Driver | `#391318` | `#ff9387` |
| Corporate | `#0f214c` | `#a5d8ff` |

Keep the values in [main.css](src/styles/main.css). Use the signal for the heading, next action and selector strip. Check the contrast of the action text against the signal.

### 4.3 Radius Tokens

The CSS variables and Tailwind theme have distinct card values. Choose the utility used by the surrounding component.

| Token | Value | Usage |
| --- | ---: | --- |
| `--radius-pill` / `rounded-pill` | `20px` | Buttons, pills, dropdown items, small chips |
| `--radius-card` | `12px` | CSS variable in variables.css |
| `rounded-card` | `28px` | Tailwind card and media utility |
| `rounded-full` | Half the short dimension | Main actions and circular arrows |

### 4.4 Layout Tokens

| Token | Value | Usage |
| --- | ---: | --- |
| `--content-max-width` | `86rem` | Main route container width |
| `max-w-content-wide` | `86rem` | Shared content shell utility |

### 4.5 Shadow Tokens

Defined in `tailwind.config.ts`:

| Token | Value | Usage |
| --- | ---: | --- |
| `shadow-float` | `0 18px 40px rgba(15, 23, 42, 0.18)` | Elevated cards on hover |
| `shadow-glow` | `0 12px 30px rgba(255, 255, 255, 0.12)` | Reserved accent glow usage |

---

## 5. Typography System

### 5.1 Type Family

The site uses Plus Jakarta Sans via `next/font/google` and applies it through the `--font-pjs` CSS variable. Font changes preserve existing spacing, route surfaces, and responsive layout.

Implementation references:

- `src/app/layout.tsx`
- `src/styles/typography.css`
- `tailwind.config.ts`

### 5.2 Type Behavior

Defined in `src/styles/typography.css`:

- `html` and `body` use `var(--font-pjs)`.
- `body` uses `letter-spacing: -0.01em`.
- `h1`, `h2`, `h3`, and `h4` use `letter-spacing: -0.04em`.

### 5.3 Typography Rules

#### Headings

- Headings should feel compact and high-contrast.
- Heading line lengths should be controlled using `max-width` and `text-balance` where appropriate.
- Large hero headings should prioritize impact first, not density of information.

#### Body copy

- Body copy should stay concise and scannable.
- Use light copy on dark stages and slate copy on light backgrounds.
- Copy should be split into meaningful paragraphs rather than long blocks.

#### Labels and eyebrows

- Eyebrow text is uppercase, tightly tracked, and lower-opacity white.
- It functions as structure, not decoration.

### 5.4 Type Scale Expectations

The current implementation uses responsive Tailwind sizing rather than a centralized scale map. Contributors should follow these working rules:

- Hero H1: `text-5xl` to `text-7xl` or larger on large screens.
- Section H2: approximately `text-3xl` to `text-5xl` responsive.
- Card H3: approximately `text-xl` to `text-2xl` responsive.
- Body copy: `text-[15px]` to `text-lg` depending on hierarchy.

### 5.5 Mobile type reduction rule

Below `768px`, the public website should intentionally step typography down by one level from the desktop reading scale.

Rules:

- Hero headlines should reduce from the desktop-first `text-5xl` pattern to a mobile-first `text-4xl` baseline unless a tighter headline requires an even smaller starting size.
- Section headings should start at `text-2xl` on mobile before expanding upward at `sm` and `lg` breakpoints.
- Shared body copy in marketing sections should default to `text-sm` or `text-base` on mobile rather than `text-lg`.
- Shared support copy, card bullets, and footer/meta text should default to `text-xs` or `text-sm` on mobile before scaling up.
- Button text should also reduce by one step on mobile so CTA groups do not force premature wrapping or horizontal crowding.

---

## 6. Spatial System

### 6.1 Spacing philosophy

Spacing should communicate hierarchy before decoration does. The site should feel open and deliberate, especially on public marketing pages.

### 6.2 Container rhythm

Align the wordmark, main content, action controls and footer with `.story-width`. Its centered width is capped at 86rem and subtracts two `--story-gutter` values. The gutter scales with `clamp(1rem, 4.7vw, 4.5rem)`. Put edge-to-edge backgrounds outside this wrapper. Test both the resting header and the open menu after scrolling.

### 6.3 Section rhythm

Typical vertical rhythm:

- Hero sections: `pt-20` to `pt-24`, with route-aware responsive adjustment
- Mid-page sections: `pb-12` to `pb-14`
- Final sections before footer: `pb-24`

### 6.4 Scroll anchoring

Anchored sections should use the `section-anchor` class so in-page navigation lands below the sticky header.

### 6.5 Split scrolling for legal pages

Legal document layouts may use split scrolling on desktop when the section index is long enough to exceed the viewport height.

Rules:

- The legal sidebar should remain sticky below the header.
- The legal sidebar should be independently scrollable within the viewport so users can browse the local section index without losing their article position.
- The main legal article should continue to scroll as part of the page itself rather than becoming a second nested article scroller.
- This split-scroll behavior is scoped to long-form legal/navigation layouts and should not be treated as a default pattern for marketing pages.

---

## 7. Layout System

### 7.1 Page shell

Every public route should render inside `PublicLayout`, which is responsible for:

- Applying the route-specific `--page-color`
- Rendering the shared `IndexHeader`
- Rendering the shared `SiteFooter`
- Preserving the `page-surface` background system

### 7.2 Header

The four campaign pages open with a white wordmark over photography. After 24px of scroll the sticky header becomes light with dark text. The other public pages start light. Use a fully rounded **Get the app** disclosure and an unobtrusive login link. At widths below `lg`, group navigation and downloads under the menu button. Keep the panel scrollable on short screens. Escape closes the panel and returns focus. Outside pointer or focus movement dismisses it.

| Route | Header and footer app groups |
| --- | --- |
| /ride | Rider |
| /drive | Driver |
| Other public layouts, including /drive/payments | Rider and Driver |

Place the two black store actions side by side under each app name with Apple and Play marks and single-line store labels. Reserve large graphical badges for the campaign and app setup areas. Use the configured team contact action for Corporate.

### 7.3 Footer

Keep the wordmark, Malawi attribution, social links, exploration links, app groups and contact details on a dark surface. Facebook, Instagram and X each have a decorative icon beside a readable name. Separate the legal navigation from these groups with a single rule. Let links wrap without horizontal scrolling.

### 7.4 Route treatments

| Journey | Visual hierarchy and behavior |
| --- | --- |
| Home | “A ride simplified” with the Ride passenger photo. Progress bars track the slide. The caption follows Ride, Drive and Corporate. |
| Ride | Keep “Ride” on every slide. Give each selector its story title as an accessible name. Follow with booking, location and scheduling help. |
| Drive | A single portrait leads to the Driver tour, registration and payout guidance. Identify sample earnings as fictional. |
| Corporate | A single portrait leads to team contact. In “Corporate - in Ecoride Rider”, link only the app name to /ride. Keep the link together on narrow screens. |
| About | Put the Blantyre office and contact options first. Preserve all six fragment targets. |
| Driver payments | Display the 1–3 minute processing time prominently. Connect ride completion, dispatch and provider arrival in a vertical list below 48rem and a horizontal row from 48rem. Show cash separately and pair video with written setup. |
| Account deletion | Use calm amber highlights, separate app instructions and clear warnings. Distinguish recoverable choices from immediate Driver deletion. Keep retention details and support reachable. |

### 7.5 Legal reading layout

Use blue for Terms and teal for Privacy. Place the document switcher, title and dates above the outline. The active link exposes `aria-current="page"`. Below `lg`, use a native Contents disclosure. On larger screens keep the outline sticky and independently scrollable. Preserve article text, semantic lists, section IDs, links back to `#document` and account help. The article scrolls with the page.

---

## 8. Component System

### 8.1 Shared component philosophy

Reusable components should absorb repeated behaviors so new pages do not re-implement layout, interaction, or typography rules ad hoc.

Public pages should not wrap whole sections or major layout blocks in extra containers by default.
Cards and elevated containers are reserved for iterated items, grid or column layouts, and isolated callouts that need clear separation from surrounding content.
If a section is a single narrative block, keep the structure direct and semantic and let spacing, typography, and the route surface do the work first.

### 8.2 Core shared components

#### `BaseButton`

Responsibilities:

- Shared CTA shape
- Shared weight and spacing
- Internal vs external link resolution
- Hover lift behavior
- Accessible focus handling

Rules:

- Buttons are bold.
- Buttons use `rounded-pill`.
- Primary button variants must remain visually readable on saturated route backgrounds.

#### `MarketingCard`

Responsibilities:

- Shared elevated card language
- Optional bullet lists
- Optional internal or external CTA links

Rules:

- Card content must remain concise.
- Cards may contain CTA links, but should not become mini-pages.
- Cards must preserve the glass/elevated surface language.

#### `SectionHeading`

Responsibilities:

- Shared eyebrow, heading, and supporting copy pattern
- Optional centered alignment

Rules:

- This should be the default entry point for any new major page section.
- Avoid creating page-specific heading structures unless there is a clear compositional reason.

#### `IndexHeader`

Responsibilities:

- Route-aware navigation
- Desktop dropdown behavior
- Mobile menu behavior
- Primary CTA access

#### `SiteFooter`

Responsibilities:

- Public route continuity
- Brand and contact persistence
- Cross-route discoverability

---

## 9. Surface and Motion System

### 9.1 Surface language

Use open layouts on reading pages. Reserve translucent surfaces for components on saturated backgrounds.

`surface-card` currently provides:

- Border using `--surface-border`
- Vertical translucent gradient fill
- Backdrop blur
- Elevated shadow
- Hover shadow enhancement

### 9.2 Motion language

Motion should be restrained and meaningful.

Current shared interaction rules:

- Buttons: `180ms` transitions, slight lift on hover
- Cards: restrained hover lift and shadow shift
- Dropdown icons: rotation transitions

### 9.3 Motion constraints

Do not introduce:

- Long easing curves for basic interactions
- Large spatial movement
- Decorative looping motion for marketing surfaces
- Motion that obscures reading or scanning

---

## 10. Imagery and Illustration System

### 10.1 Imagery philosophy

Imagery should support clarity, route identity, and credibility. It must not overpower copy or degrade performance.

### 10.2 Asset rules

- Raster images must use `next/image`.
- SVGs may be used as static public assets where appropriate.
- Decorative imagery should reinforce the route narrative.
- Media should always preserve layout stability.
- Load the header logo and first campaign photo eagerly. Give the first photo high fetch priority and lazy-load later photos and product screens.
- Keep the first heading and action available at first paint. Use Plus Jakarta Sans 800, a coral full stop and a contrast overlay. On mobile, position the subject above the copy.
- On Home and Ride, support horizontal swipes and mouse drags. Keep the labelled progress bars keyboard accessible and leave vertical scrolling and pinch zoom available.

### 10.3 Product walkthroughs

Use privacy-checked WebP captures with descriptive alt text. The current phone leads and the next phone sits behind it. On hover-capable fine pointers only, bring the hovered phone forward at 1.1×. Keep the other frame at its original scale. Avoid clipping at either end and preserve touch scrolling.

Keep the tour title and arrow controls together. Omit the rule below the title and the fractional counter above the step. Keep the numbered selector strip, Next step and Start again. When a quarter of the phone stage enters view, advance the text, phones and selector together every three seconds for two minutes. Stop on manual navigation and offer Stop and Play controls. Use polite announcements only for manual changes. Default to manual progression for reduced motion and keep all instructions readable without scripts.

See the [journey examples](design-changes.md) and [capture checks](docs/testing/website-layout.md).

---

## 11. Content System

### 11.1 Content architecture

The site is intentionally config-driven.

Content should be centralized in:

- `src/config/site-content.ts`
- `src/config/app-settings.ts`
- `src/config/app-tours.ts` and `src/config/stories.ts`

This enables:

- Reuse across multiple page sections
- Safer SEO updates
- Better consistency of tone and route messaging
- Easier future governance

### 11.2 Content rules

- Do not scatter major marketing copy across many components if it can live in config.
- Prefer arrays of structured content objects for repeated card sections.
- Keep copy lean, specific, and operationally believable.
- Prefer clear claims over vague brand language.

### 11.3 Tone

The site voice should be:

- Confident
- Local
- Practical
- Trust-building
- Conversion-aware without sounding inflated

Avoid:

- Generic startup phrases
- Excessive hype language
- Long abstract paragraphs
- Feature dumping without narrative framing

---

## 12. Responsive Design Rules

### 12.1 Mobile-first implementation

All layouts should be designed mobile-first and progressively enhanced upward.

### 12.2 Responsive priorities

When adapting a section for smaller screens, prioritize in this order:

1. Readability
2. CTA clarity
3. Section rhythm
4. Image preservation
5. Decorative enhancement

### 12.3 Responsive heuristics

- Hide non-essential illustration if it compromises hierarchy on mobile.
- Keep the campaign headline left aligned and give the portrait room above it.
- Collapse multi-column card grids cleanly before content becomes cramped.
- Maintain touch-friendly hit areas for buttons and nav items.

### 12.4 Horizontal overflow prevention

The public website should treat horizontal scrolling on mobile as a defect unless a component is explicitly designed as a horizontal scroller.

Rules:

- `html` and `body` should prevent accidental horizontal overflow at the global level.
- Route surfaces should clip incidental horizontal overflow caused by shadows, translated elements, or long strings.
- Long contact strings such as email addresses must wrap or break cleanly on small screens.
- Shared components should avoid fixed-width mobile assumptions when the same intent can be achieved with responsive widths or wrapping behavior.

---

## 13. Accessibility Rules

### 13.1 Baseline requirements

Every public component must support:

- Keyboard-accessible interactions
- Clear focus states
- Semantic HTML
- Text readability against saturated backgrounds
- Meaningful link and button labeling

### 13.2 Interaction rules

- Buttons must use native button or anchor semantics.
- Menus and dropdowns must remain keyboard reachable.
- Decorative text must never replace meaningful structure.

### 13.3 Content rules

- Headings must remain hierarchical.
- Links must communicate destination or purpose.
- Supporting text opacity must remain readable against route surfaces.

---

## 14. SEO and Semantic System Rules

The design system is inseparable from the website’s SEO architecture.

### 14.1 Rendering rules

- Default to server-rendered route content.
- Use client components only when interaction is required.

### 14.2 Semantic structure rules

- Prefer `header`, `main`, `section`, `article`, `nav`, and `footer` over generic wrappers where meaningful.
- Avoid unstructured `div` hierarchies for major content regions.

### 14.3 Metadata rules

- Route metadata should remain aligned with `pageSeo` in `src/config/site-content.ts`.
- Internal linking should support crawlable navigation paths.
- Public content must remain indexable unless explicitly blocked.

### 14.4 Performance rules

- Preserve layout stability for images and illustrations.
- Avoid unnecessary client JavaScript in marketing routes.
- Keep interaction components light and localized.

---

## 15. Implementation Rules for Contributors

### 15.1 When adding a new public section

Default sequence:

1. Add or extend structured content in `src/config/site-content.ts`.
2. Reuse `SectionHeading`.
3. Reuse `MarketingCard` if content is card-like.
4. Reuse `BaseButton` for CTAs.
5. Preserve current route surface identity.

### 15.2 When adding a new public route

You must update:

1. `pageThemes`
2. `pageSeo`
3. `headerNavigation` if route discoverability changes
4. `sitemap.ts` if needed
5. This document if the design system gains a new route-level identity

### 15.3 When changing a shared token

You must verify:

1. Home, Ride, Drive, Corporate, and About still feel visually related.
2. Text contrast remains acceptable.
3. Hover and focus behaviors remain consistent.
4. Responsive layouts still hold.
5. The change does not contradict this document.

---

## 16. Explicit Do / Do Not Rules

### Do

- Use route color identities intentionally.
- Choose text color for the local surface.
- Keep buttons rounded and bold.
- Keep cards elevated and restrained.
- Keep copy short, specific, and useful.
- Reuse config-driven content structures.
- Preserve semantic markup and server-first rendering.

### Do not

- Place low-contrast body text on photographs.
- Add one-off component styles when a shared token already exists.
- Flatten the system into colorless SaaS patterns.
- Overload pages with dense text blocks.
- Add noisy animation.
- Introduce visual styles that break route identity.
- Move public route-level composition back into a Pages Router pattern.

---

## 17. Governance and Change Management

### 17.1 Change categories

Changes should be treated as one of the following:

- Token change
- Component-system change
- Route-identity change
- Content-structure change
- Accessibility or semantic correction
- Performance or SEO correction

### 17.2 Required process for design-system changes

If a change affects shared visual language, contributors should:

1. Update the implementation.
2. Validate lint and build.
3. Check core public routes.
4. Update this document if a rule or token changed.

### 17.3 Regression rule

Do not make broad shared changes without considering route-level regressions. Shared components and shared content structures have systemic impact and must be treated carefully.

---

## 18. Validation Checklist

Before shipping public-site changes, verify:

- Buttons still match the shared CTA system.
- Header and footer remain route-consistent.
- Route colors still map correctly.
- Heading and body contrast hold on both light and dark surfaces.
- Card elevation still feels restrained.
- Mobile spacing and hierarchy remain readable.
- Internal links still support meaningful user and crawler pathways.
- Public pages still build successfully.
- The design system document still matches the implementation.

---

## 19. Current Resolved System Decisions

These decisions are considered active and settled unless intentionally changed:

- Next.js App Router is the rendering foundation.
- The site is server-first and SEO-sensitive.
- Rounded UI is the chosen direction.
- Campaign actions and disclosure triggers are fully rounded. Compact store buttons retain their rounded rectangular shape.
- Use audience color on photographic campaigns and product tours. Guide and document pages prioritize reading contrast.
- Use shared sources for repeated app links and steps. Keep page-specific copy with its route view.

---

## 20. Final Rule

If a future change improves one page but weakens the system, the change is incomplete.

The Ecoride design system should optimize for route-specific strength and system-wide consistency at the same time.
