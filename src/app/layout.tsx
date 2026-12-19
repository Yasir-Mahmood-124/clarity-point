import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Inter, Jost, Reem_Kufi } from "next/font/google";

import { HelpDock } from "@/components/help/HelpDock/HelpDock";
import { HelpPanel } from "@/components/help/HelpPanel/HelpPanel";
import { HelpProvider } from "@/components/help/HelpProvider";
import { MobileBar } from "@/components/help/MobileBar/MobileBar";
import { DisclaimerNotice } from "@/components/layout/DisclaimerNotice/DisclaimerNotice";
import { SiteFooter } from "@/components/layout/SiteFooter/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader/SiteHeader";
import { MAIN_CONTENT_ID, SkipLink } from "@/components/layout/SkipLink/SkipLink";
import { siteConfig } from "@/config/site";
import { cx } from "@/lib/cx";
import { SERVER_THEME, THEME_ATTRIBUTE, themeInitScript } from "@/lib/theme";
import { browserThemeColor } from "@/styles/browser-theme";

import "@/styles/tokens.css";
import "@/styles/base.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/* Headings and the logo's English lettering */
const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  // Variable font: every weight is real, none is synthesised
  display: "swap",
});

/* The kufic Arabic name in the logo */
const reemKufi = Reem_Kufi({
  variable: "--font-reem-kufi",
  subsets: ["arabic"],
  weight: "500",
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    siteName: siteConfig.name,
    type: "website",
    locale: "en_AE",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Light by default whatever the device uses; the visitor can switch in the
  // header. "only" also stops browsers from auto-darkening the page.
  colorScheme: "only light",
  // Updated by the theme script when another theme is applied
  themeColor: browserThemeColor[SERVER_THEME],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cx(inter.variable, jost.variable, reemKufi.variable, plexArabic.variable)}
      {...{ [THEME_ATTRIBUTE]: SERVER_THEME }}
      // The head script sets the saved theme before React hydrates
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <HelpProvider>
          <SkipLink />
          {/* Early in the tab order, so keyboard users meet it first */}
          <DisclaimerNotice />
          <SiteHeader />
          {/* tabIndex lets the skip link and the notice move focus here */}
          <main id={MAIN_CONTENT_ID} tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
          <HelpDock />
          <MobileBar />
          <HelpPanel />
        </HelpProvider>
        {/* Cookie-free page view counts; only reports when deployed on Vercel */}
        <Analytics />
      </body>
    </html>
  );
}
