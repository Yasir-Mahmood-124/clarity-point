# Clarity Point website

Marketing website for **Clarity Point Documents Clearing Services L.L.C.**, a licensed document clearing company in Dubai that follows up on UAE paperwork for owners abroad.

Built with Next.js 16 (App Router), React 19 and TypeScript, with CSS Modules and a central design-token theme. No UI framework or CSS library.

## Getting started

Requirements: Node.js 20 or later.

```bash
npm install
npm run dev      # http://localhost:3000
```

| Command         | What it does                         |
| --------------- | ------------------------------------ |
| `npm run dev`   | Development server (Turbopack)       |
| `npm run build` | Production build                     |
| `npm start`     | Serve the production build           |
| `npm run lint`  | ESLint (`eslint-config-next`)        |
| `npx tsc --noEmit` | Type-check                        |

## Environment variables

Create `.env.local` (never commit it):

```bash
# Public origin of the site, used for canonical URLs and Open Graph images
NEXT_PUBLIC_SITE_URL=https://www.example.com

# Server-only. Endpoint that receives contact form enquiries as JSON (POST).
# Without it the form reports "not sent" on purpose, so no enquiry is lost silently.
ENQUIRY_WEBHOOK_URL=https://hooks.example.com/enquiry
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Us |
| `/services` | Services overview |
| `/services/company-files-renewals` | Company Files & Renewals |
| `/services/property-paperwork` | Property Paperwork |
| `/services/residency-documents` | Residency Documents |
| `/services/individual-documents` | Individual Documents |
| `/how-it-works` | How It Works |
| `/contact` | Contact and enquiry form (accepts `?mode=consult\|quote&service=company\|property\|residency\|individual\|health\|banking\|automobile\|trademark\|unsure`) |
| `/privacy`, `/terms`, `/disclaimer` | Legal pages |
| `/api/ask` | API used by the "Ask" assistant widget |

Every page is statically prerendered except `/api/ask`.

## Project structure

```
src/
  app/            Routes (App Router). Pages are thin: they compose components and set metadata.
  components/
    ui/           Small building blocks: Button, Container, Photo, Station, icons...
    layout/       SiteHeader, SiteFooter, SkipLink
    page/         Shared inner-page sections: PageHero, PageSection, Panel, InverseBand...
    sections/     Sections used on several pages: FaqSection, ClosingSection
    file-route/   The animated "file line" drawn down each page on scroll
    help/         Ask assistant and WhatsApp widgets (dock, panel, mobile bar)
    home/ about/ services/ how/ contact/ legal/   Page-specific components
  content/        All site copy, one file per page or topic
  config/         Business details (site.ts) and routes/navigation (routes.ts)
  lib/            Logic without UI: enquiry validation and server action, Ask knowledge base, geometry...
  hooks/          Client hooks (media queries, office hours, page visibility...)
  styles/         tokens.css (the theme) and base.css (global element styles)
  assets/images/  Photos, team portraits and brand marks (imported through next/image)
```

## Theming and sizing

- **All colours, fonts, spacing, radii, shadows and motion live in [`src/styles/tokens.css`](src/styles/tokens.css).** Components only reference the CSS custom properties, so a theme change happens in that one file. No component contains a raw colour value.
- **Light and dark themes.** Colours have two layers: a palette of raw brand colours (`--palette-*`, used only in `tokens.css`) and semantic tokens named for their role (`--color-text`, `--color-surface`, `--color-accent`...), which components use. Visitors choose **Light**, **Dark** or **System** in the header; the site is light by default whatever their device uses, and the choice is remembered in the browser. The dark theme at the end of `tokens.css` re-points the semantic tokens when `<html data-theme="dark">`, which a small script in the page head sets before the first paint, so there is no flash. The site also opts out of browsers' automatic darkening (Chrome, Samsung Internet), so they never invert it.
- **All lengths are in `rem`.** On phones and tablets the root size is the browser default (the design at 1:1). On desktop the root follows the viewport (`--root-size-desktop`), so laptops with short screens get a denser layout and the first screen stays in view. 1440 x 900 and larger renders exactly as designed. Hairlines (1-2px borders and rings) stay in `px`.
- Breakpoints: `1239px` (narrow desktop), `1023px` (tablet), `699px` (mobile), `359px` (small mobile). They are documented at the top of `tokens.css` and mirrored for JavaScript in `src/lib/breakpoints.ts`.

## Editing content

- Text is in `src/content/*.ts`. Change copy there, not in components.
- **The client's company profile (`ClarityPoint Company Profile.pdf`) is the source of truth** for services, the company overview, mission, reasons to choose us, the founder and partnerships. Its text is used word for word.
- The full service list is [`src/content/catalogue.ts`](src/content/catalogue.ts): 8 categories with the profile's items. Four map to detailed service pages; the other four (health & employment, banking, automobile, trademarks & IP) link to a prefilled quote request. Each category has its own photo. The catalogue feeds the Services page ("Choose the support you need", `/services#all-services`: one photo card per category, each an anchor such as `/services#banking`), the services page (Home links to it with a "More services" button), the category section on each service page, the enquiry form options, the WhatsApp service list, the footer and the Ask assistant.
- About page profile copy is in `src/content/about.ts`; partnerships in `src/content/partners.ts` (shown on Home and About as a moving logo strip). Partner logos are the official files from each partner's website (`src/assets/images/partners/SOURCES.md`); Fujairah Free Zone and AMER show as text until official logo files are supplied.
- Phone numbers, email, address, licence numbers and social links are in [`src/config/site.ts`](src/config/site.ts).
- Images are declared in [`src/content/images.ts`](src/content/images.ts) and stored in `src/assets/images/`. Stock photos added later are listed with their source and licence in `src/assets/images/photos/CREDITS.md`.

## Backends

- **Contact form**: validated in the browser and again on the server (`src/lib/enquiry/`). The server action posts the enquiry as JSON to `ENQUIRY_WEBHOOK_URL` with a 10 second timeout.
- **Ask assistant**: `/api/ask` answers from the site's own FAQs and service pages (`src/lib/assistant/knowledge.ts`). It refuses messages that look like passport or ID numbers and hands off to the team when it has no answer. It can be replaced by an AI backend behind the same API without changing the widget.
- **WhatsApp**: builds a pre-filled message and opens a `wa.me` link; no backend.

## Before launch

Search the code for `TODO(launch)`. Outstanding items:

1. Set `ENQUIRY_WEBHOOK_URL` (form delivery) and `NEXT_PUBLIC_SITE_URL` (production domain).
2. Add the official licence verification URL and the social profile URLs.

Phone/WhatsApp (+971 50 786 4289), email and the office address (Office 1, Sheikh Rashid Building, Sheikh Zayed Road) come from the company profile.

## Deployment

Any Node.js host that supports Next.js 16 works (for example Vercel). Set the environment variables above in the host's settings, then run `npm run build` and `npm start`.
