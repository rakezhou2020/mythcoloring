import type { Metadata } from "next";
import Script from "next/script";
import { JsonLd } from "../components/json-ld";
import { siteName, siteUrl } from "../lib/seo";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://mythcoloring.com"),
  other: { Trafficstars: "95881" },
  title: { default: "Myth Coloring", template: "%s | Myth Coloring" },
  description:
    "Free mythical creature coloring pages and the stories behind them.",
  icons: {
    icon: [{ url: "/brand-mark.png", type: "image/png" }],
    apple: [{ url: "/brand-mark.png", type: "image/png" }],
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-SXX19XB9FJ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-SXX19XB9FJ');`}
        </Script>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                name: siteName,
                url: siteUrl,
              },
              {
                "@type": "Organization",
                name: siteName,
                url: siteUrl,
                logo: siteUrl + "/brand-mark.png",
              },
            ],
          }}
        />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <header className="site-header wrap">
          <a className="brand" href="/" aria-label="Myth Coloring home">
            <img className="brand-mark" src="/brand-mark.png" alt="" />
            Myth Coloring
          </a>
          <nav aria-label="Primary navigation">
            <a href="/coloring-pages/">Coloring Pages</a>
            <a href="/themes/">Themes</a>
            <a href="/creatures/">Creatures</a>
            <a href="/videos/">Videos</a>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="footer wrap">
          <a className="brand" href="/">
            Myth Coloring
          </a>
          <p>Myths to discover. Creatures to color.</p>
          <nav className="footer-links" aria-label="Footer navigation">
            <div>
              <span>About</span>
              <a href="/about/">About MythColoring</a>
              <a href="/contact/">Contact</a>
              <a href="/licensing/">Licensing</a>
            </div>
            <div>
              <span>Legal</span>
              <a href="/privacy-policy/">Privacy Policy</a>
              <a href="/terms/">Terms of Use</a>
            </div>
          </nav>
          <span>© 2026 Myth Coloring</span>
        </footer>
      </body>
    </html>
  );
}
