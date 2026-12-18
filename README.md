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

Copy [`.env.example`](.env.example) to `.env.local` (never commit it) and fill in:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public origin, used for canonical URLs and Open Graph images |
| `RESEND_API_KEY` | Resend key for contact form email (required for the form to send) |
| `RESEND_API_KEY_2`, `RESEND_API_KEY_3` ... | Optional fallback keys, tried in order when a key cannot send |
| `ENQUIRY_TO_EMAIL` | Inbox(es) that receive enquiries, comma-separated. Default: the testing inbox in `src/lib/enquiry/config.ts` |
| `ENQUIRY_FROM_EMAIL` | Sender. Default: Resend's test sender `onboarding@resend.dev` |

Without any Resend key the form reports "not sent" on purpose, so no enquiry is lost silently.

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
  lib/            Logic without UI: enquiry validation and email, Resend client, Ask knowledge base...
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

- **Contact form**: the form posts JSON to `POST /api/contact` (`src/app/api/contact/route.ts`). The route accepts same-origin requests only, limits body size and requests per visitor (5 per 10 minutes, in memory), drops submissions that fill the hidden honeypot field, sanitises and validates again (`src/lib/enquiry/`), then emails the team through the Resend REST API (`src/lib/email/resend.ts`). Keys are tried in order: a key that hits a rate limit or quota (429), is invalid or restricted (401/403), or meets a Resend error (5xx, timeout after 10 s) hands over to the next; a malformed message (400/422) is not retried. The visitor's email is the reply-to address. Answers: `200 {status:"sent"}`, `422 {status:"invalid", errors}`, otherwise `{status:"failed"}` with 400/403/413/415/429/502/503. Enquiry contents are never logged.
- **Ask assistant**: `/api/ask` answers with a Groq model (`GROQ_API_KEY`, `_2` ... `_10`; default model `openai/gpt-oss-120b`, fallback `openai/gpt-oss-20b`). Its knowledge is built from the same content files the pages render (`src/lib/assistant/site-knowledge.ts`), so editing the site's content updates the assistant too. Its rules are in `src/lib/assistant/prompt.ts`: answer only from that knowledge, never quote prices or promise approvals, decline unrelated questions politely, and hand over to WhatsApp when it has no answer. Each key is tried with each model; if none works (or no key is set) it falls back to matching the site's FAQs (`src/lib/assistant/knowledge.ts`). It sends the last few turns for follow-up questions, limits each visitor to 20 questions per 10 minutes, and refuses messages that look like passport or ID numbers. Questions are not logged.
- **WhatsApp**: builds a pre-filled message and opens a `wa.me` link; no backend.

## Before launch

Search the code for `TODO(launch)`. Outstanding items:

1. Set `RESEND_API_KEY` (plus fallbacks) and `NEXT_PUBLIC_SITE_URL` (production domain). Verify claritypoint.ae in Resend, then set `ENQUIRY_FROM_EMAIL` to an address on it and `ENQUIRY_TO_EMAIL` to contact@claritypoint.ae (enquiries currently go to a testing inbox).
2. Add the social profile URLs.

Phone/WhatsApp (+971 55 786 4289), email (contact@claritypoint.ae) and the office area (Dubai Investment Park 1) were confirmed by the client in December 2026 and replace the company profile's. At the client's request the site shows the area only (no street address, map or directions), and the trade licence appears only in the footer, with no verification link.

## Deployment

Any Node.js host that supports Next.js 16 works (for example Vercel). Set the environment variables above in the host's settings, then run `npm run build` and `npm start`.
