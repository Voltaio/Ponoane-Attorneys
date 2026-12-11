import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { RouteBeam } from "@/components/motion/RouteBeam";
import { Curtain } from "@/components/motion/Curtain";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { site } from "@/content/site";
import { heroBootScript, revealBootScript } from "@/lib/hero-gates";
import { indexable, siteUrl } from "@/lib/seo";
import "./globals.css";
// The opening sequence's styles ride in the one site stylesheet, so the homepage makes a single CSS request
// and other pages never preload a stylesheet they do not use.
import "@/components/hero/hero.css";

// Two faces, both under the SIL Open Font Licence. They are downloaded at
// build time and served from this site, so no request goes to a font service
// when a visitor loads a page. They were chosen after setting the site's own
// headings, paragraphs and navigation in them.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name}, ${site.city}`, template: `%s, ${site.shortName}` },
  description: `${site.legalName}: attorneys, notaries and conveyancers in ${site.city}, ${site.province}, established in ${site.founded.year}. Constitutional law, litigation, labour law, commercial law, property and notarial work.`,
  applicationName: site.shortName,
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#172943",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={site.language}
      className={`${cormorant.variable} ${dmSans.variable}`}
      // Tells the router that the page scrolls smoothly, so it switches that off while it puts a new page in place.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: heroBootScript + revealBootScript }} />
      </head>
      <body>
        <a href="#content" className="skip-link label">
          Skip to content
        </a>
        <MotionProvider>
          <RouteBeam />
          <RevealObserver />
          <Curtain />
          <Header />
          <main id="content" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
