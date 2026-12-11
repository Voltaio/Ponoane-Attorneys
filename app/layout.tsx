import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { RouteBeam } from "@/components/motion/RouteBeam";
import { Curtain } from "@/components/motion/Curtain";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { site } from "@/content/site";
import { heroBootScript } from "@/lib/hero-gates";
import { indexable, siteUrl } from "@/lib/seo";
import "./globals.css";
// The opening sequence's styles ride in the one site stylesheet, so the homepage makes a single CSS request
// and other pages never preload a stylesheet they do not use.
import "@/components/hero/hero.css";

// All three faces are under the SIL Open Font Licence and are downloaded at
// build time and served from this site. No request goes to a font service
// when a visitor loads a page.
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
  variable: "--font-fraunces",
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name}, ${site.city}`, template: `%s, ${site.shortName}` },
  description: `${site.name}. A law firm in ${site.city}, ${site.province}, established in ${site.founded.year}: constitutional law, litigation, labour law, commercial law, property and notarial work.`,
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
      className={`${fraunces.variable} ${inter.variable} ${plexMono.variable}`}
      // Tells the router that the page scrolls smoothly, so it switches that off while it puts a new page in place.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: heroBootScript }} />
      </head>
      <body>
        <a href="#content" className="skip-link label">
          Skip to content
        </a>
        <MotionProvider>
          <RouteBeam />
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
