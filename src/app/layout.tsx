import type { Metadata, Viewport } from "next";
import { ADSENSE_CLIENT, ADSENSE_SCRIPT_SRC } from "@/lib/adsense";
import { SITE } from "@/lib/site";
import "./globals.css";

// The pairing dealt by taste-skill (start.mjs, software): Epilogue and JetBrains Mono, self-hosted from
// public/assets/fonts (globals.css @font-face), the same files the static home page loads.

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}: ${SITE.tagline}`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  icons: { icon: "/favicon.svg" },
  openGraph: { type: "website", siteName: SITE.name, locale: "en", url: "/", images: ["/share.jpg"] },
  twitter: { card: "summary_large_image", images: ["/share.jpg"] },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
  // AdSense site verification. The static home page carries the same tag (scripts/sync-adsense.mjs).
  ...(ADSENSE_CLIENT && { other: { "google-adsense-account": ADSENSE_CLIENT } }),
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/assets/fonts/epilogue-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        {/* The AdSense tag (which also loads Google's consent message for EEA, UK and Swiss visitors), injected after load. */}
        {ADSENSE_SCRIPT_SRC && (
          <script
            // The AdSense tag, added once the page has loaded so the tests and the first paint never wait for it.
            dangerouslySetInnerHTML={{
              __html: `addEventListener("load",function(){setTimeout(function(){var s=document.createElement("script");s.async=true;s.crossOrigin="anonymous";s.src=${JSON.stringify(ADSENSE_SCRIPT_SRC)};document.head.appendChild(s)},800)})`,
            }}
          />
        )}
      </head>
      <body className="flex min-h-screen flex-col antialiased">{children}</body>
    </html>
  );
}
