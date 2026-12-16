@AGENTS.md

# Clarity Point website: guide for Claude

Marketing site for Clarity Point, a licensed document clearing company in Dubai. It was built from a handed-off design (`.dc.html` references: Home/HomeTablet/HomeMobile, `*M` = mobile versions, `Form*`, `Ask*`, `Wa*` = widget states). See README.md for setup, routes and launch items.

## Stack and commands

- Next.js 16.5 App Router (Turbopack), React 19, TypeScript strict, CSS Modules. No Tailwind or UI library. Alias `@/*` maps to `src/*`.
- `npm run dev`, `npm run lint`, `npx tsc --noEmit`, `npm run build`. Run all three checks after changes; the build must stay green, with every page static except `/api/ask`.
- The user usually has `next dev` running on port 3000. Use it; do not start a second server on another port or kill theirs.

## Next.js 16 rules that bite here

`next.config.ts` enables `cacheComponents` and `partialPrefetching`. Consequences:

- `dynamicParams` is not allowed, and awaiting `params` outside `<Suspense>` fails the build. That is why the four service pages are **static routes** (`app/services/<slug>/page.tsx`), each calling `getService(id)` and `serviceMetadata(service)`; there is no `[slug]` route.
- `useSearchParams` must sit inside `<Suspense>` (see `contact/EnquiryDesk/EnquiryPrefill.tsx`).
- No `new Date()` or other non-deterministic values in server components. Time-dependent UI (office open/closed) is computed on the client (`hooks/useOfficeStatus.ts`).
- Routes stay mounted as `<Activity>` after navigation: use `useId()` for ids, and do not assume a component is the only instance in the DOM (query visible elements, e.g. with `offsetParent`).
- `next/image` uses `preload`, not the deprecated `priority`. `PageProps`/`LayoutProps` are global types. Use `next/link` for internal links and export `metadata` from every page.

## Non-negotiable conventions

1. **No hardcoded colours.** Every colour, font, shadow, radius, spacing and motion value comes from `src/styles/tokens.css`. Translucent shades use `color-mix()` on a token. SVG ticks in CSS are masks over a token colour. Add a token rather than a literal.
   - **Colours have two layers.** `--palette-*` holds the raw brand colours and is used only inside `tokens.css`. Components use **semantic** tokens named for their role: `--color-text`, `--color-text-muted`, `--color-text-accent`, `--color-surface` (page), `--color-surface-raised` (cards and controls on tinted panels), `--color-surface-tint/soft`, `--color-accent` + `--color-on-accent` (blue fills and the text on them), `--color-fill-strong` + `--color-on-fill-strong` (selected chips, dark hovers), `--color-surface-inverse` + `--color-on-inverse` (navy bands, panel header), `--color-inverse-control` + `--color-on-inverse-control` (light pill on navy), `--color-focus`, `--color-shadow`. Never use a palette token in a component, and pick the token by role, not by how it looks in light mode.
   - **Themes: Light (default), Dark, System.** The visitor picks in the header (`layout/ThemeSwitcher`: icons in the desktop bar, labelled row in the mobile menu). The site is light by default **whatever the OS uses**; "System" follows the OS live. The preference is in `localStorage` (`lib/theme.ts` constants, `lib/theme-store.ts` runtime, `hooks/useThemePreference`). The resolved theme goes on `<html data-theme="light|dark">`, set before first paint by `themeInitScript` in the root layout `<head>` (`<html>` has `suppressHydrationWarning`). Keep `themeInitScript` and `applyTheme()` in step. `:root[data-theme="dark"]` at the end of `tokens.css` re-points only semantic tokens. New tokens need a dark value there too. Never key styles on `prefers-color-scheme`: use `:global(:root[data-theme="dark"])` in modules (see `ui/BrandLogo`, which swaps the header logo). `color-scheme: only light|only dark` stops Chrome and Samsung Internet from auto-darkening the site. The browser UI colour is in `styles/browser-theme.ts` (it must mirror `--color-surface`).
   - **Check both themes.** A fresh visit is always light. To screenshot dark, click `header input[value=dark]` (or set `localStorage["clarity-point-theme"]="dark"` and reload). Headless Chrome follows the OS scheme (this machine is dark), which only matters for "System"; force it with CDP `Emulation.setEmulatedMedia`.
2. **Lengths are rem; hairlines are px.** The whole UI scales from the root font size. On desktop (`min-width: 1024px`) the root is `--root-size-desktop`, which eases from 100% (viewports of 1440 x 900 and larger) down to 81.25% on short laptop screens. Write new sizes as `px / 16` rem (e.g. 18px = `1.125rem`). Keep 1-2px borders, rings and offsets in px. Keep `@media` conditions in px. `@container` conditions are in rem. JavaScript that uses design-pixel offsets must multiply them by the root scale (see `unit` in `lib/file-route/geometry.ts`).
3. **Breakpoints** (max-width): 1239px narrow desktop, 1023px tablet, 699px mobile, 359px small mobile. JS mirrors are in `lib/breakpoints.ts`. One responsive page per design page, never separate mobile components.
4. **Copy lives in `src/content/`.** Business details live in `src/config/site.ts`, routes and nav in `src/config/routes.ts`. Do not invent content: use the design's text. If something is missing, leave a `TODO(launch)` comment and tell the user.
5. **Server components by default.** Add `"use client"` only for interaction, and keep the client part as small as possible (e.g. `CtaButton`, `WhatsAppTrigger`).
6. **Small, reusable components.** Each lives in its own folder with `Component.tsx` and `Component.module.css`. Reuse `ui/`, `page/` and `sections/` before creating new ones. Use `cx()` from `lib/cx.ts` to join class names.
7. **Overriding a shared component from a parent** uses a parent-qualified selector (`.hero .photo`) or a doubled class (`.inner.inner`), so it wins regardless of CSS load order. Shared components accept `className`, not inline `style`.
8. **Never fake backends.** The form reports `failed` when `ENQUIRY_WEBHOOK_URL` is missing. The Ask assistant answers only from site content.
9. **Accessibility:** keep skip link, focus management, `aria-live` regions, `aria-invalid` and focus-to-first-error, reduced-motion handling and keyboard support working when you change things.

## Key systems

- **Layout** (`app/layout.tsx`): fonts through `next/font` (Figtree for body, Plus Jakarta Sans 600 for headings, IBM Plex Sans Arabic), `HelpProvider` wrapping SkipLink, SiteHeader, `main#main`, SiteFooter and the help widgets.
- **File line** (`components/file-route/`): `FileRoute` wraps a page and draws an SVG line that progresses with scroll. It is positioned by marker data attributes from `lib/file-route/markers.ts` (`routeMarker.*`, `Station`, `StepNode`). Path maths is in `lib/file-route/geometry.ts`. Pages without markers (Contact) do not use it. Change markers carefully: the route is measured from them.
- **Example file card** (`components/home/ExampleFile/`): used in the Home hero (`variant="floating"`) and on How It Works (`variant="flat"`). It loops Open → Checked → Updated → Completed, `STAGE_DURATION_MS` (5s) per step, with a head dot like the file line. The CSS `segment-grow` animation is the timer: its `animationend` advances the stage (`useStagePlayback.ts`). The loop pauses when the card is off screen or the tab is hidden, and does not autoplay with reduced motion. Clicking a stage jumps to it. There is intentionally **no pause button** (the user's decision).
- **Help widgets** (`components/help/`): `HelpProvider` context with `ask` and `whatsapp` tabs; HelpDock (desktop), MobileBar (below 1024px), HelpPanel (dialog with focus trap on narrow screens, via `usePanelFocus`). Ask uses `useAssistantChat` and `lib/assistant/client.ts` → `app/api/ask/route.ts` → `lib/assistant/knowledge.ts` (`server-only`). WhatsApp builds a `wa.me` link in `lib/whatsapp.ts`.
- **Enquiry form** (`components/contact/EnquiryDesk/`): `useEnquiryForm` holds the state. Shared validation is in `lib/enquiry/schema.ts`. The `submitEnquiry` server action (`lib/enquiry/submit-enquiry.ts`) sanitises, validates again, and POSTs JSON to `ENQUIRY_WEBHOOK_URL`. `contactHref(mode, service)` in `config/routes.ts` builds prefilled links (`/contact?mode=quote&service=property#enquiry`).
- **Service pages**: content is in `content/services.ts`, rendered by `components/services/ServicePage`. Each also shows its profile category (`CategoryServices`).
- **Company profile = source of truth.** `ClarityPoint Company Profile.pdf` (project root) defines services, overview, mission, "Why choose us", founder (Hamza Akram, Director and Owner) and partnerships; its text is used word for word. The full service list is `content/catalogue.ts` (8 categories; `page` links a category to a detailed service page, the rest get a quote link via `categoryEnquiryHref`). Each category has an `image`. It drives `services/ServiceCatalogue`, the only list on the Services page ("Choose the support you need", `/services#all-services`, photo cards with anchors `#<category id>`), the Home "More services" link (to `/services`), enquiry options (`AdditionalServiceId` in `config/routes.ts`, `SERVICES` in `lib/enquiry/schema.ts`), `whatsappServiceOptions`, the footer and Ask entries. Partnerships: `content/partners.ts` + `sections/PartnersList` (Home and About): a tinted panel with a `ui/Marquee` strip (CSS only; loops left to right, pauses on hover/focus, becomes a static wrapped list with reduced motion; no pause button, by the user's decision). `sections/PartnerTile` draws each official logo (`assets/images/partners`, sources in `SOURCES.md`) as a CSS mask over `--color-text-muted`, so mixed colour/white originals match both themes; logos are sized to equal area. Partners without an official logo file (Fujairah Free Zone, AMER) are text wordmarks: never draw a logo for them. New stock photos must be free-licence (e.g. Unsplash License, not Unsplash+), without visible brand logos, cropped to 1280 x 853, and recorded in `assets/images/photos/CREDITS.md`. Keep the "not a law firm / no legal, tax or investment advice" exclusions (the user's decision).
- **Legal pages**: `content/legal.ts` plus `components/legal/LegalLayout`. `{privacyEmail}` in the text is a token replaced at render.

## Verifying UI changes

Check every visual change at three widths: 390 (mobile), 834 (tablet) and 1440 (desktop). Also check a short laptop viewport (e.g. 1366 x 657 or 1536 x 730) for anything above the fold. Headless Chrome is at `C:/Program Files/Google/Chrome/Application/chrome.exe`; plain `--window-size` cannot go below about 500px wide, so use device-metrics emulation over CDP for 390px.

## Open launch items

Search for `TODO(launch)`: production `NEXT_PUBLIC_SITE_URL`, `ENQUIRY_WEBHOOK_URL`, licence verification URL, and social URLs (`src/config/site.ts`). The founder card shows `assets/images/team/founder.jpg` (Hamza Akram); `FounderCard` falls back to the "HA" monogram if `photo` is unset. Phone/WhatsApp, email and address are real (from the profile). The user may later want a real AI backend for Ask; plug it in behind `/api/ask` with the same `AssistantReply` shape.

## Git

Work happens on `dev`; `main` is the default branch. Commit only when the user asks.
