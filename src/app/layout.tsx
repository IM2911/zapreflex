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
        {/* A plain async tag, as AdSense asks. It also loads Google's consent message for EEA, UK and Swiss visitors. */}
        {ADSENSE_SCRIPT_SRC && <script async src={ADSENSE_SCRIPT_SRC} crossOrigin="anonymous" />}
      </head>
      <body className="flex min-h-screen flex-col antialiased">{children}</body>
    </html>
  );
}
