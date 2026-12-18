/**
 * Site-wide configuration. Values that differ per deployment come from NEXT_PUBLIC_* variables
 * (see .env.example). Nothing secret belongs here: every NEXT_PUBLIC_ value ends up in the browser.
 */

function cleanUrl(url: string): string {
  return url.replace(/\/+$/, "");
}

export const SITE = {
  name: "Zapreflex",
  tagline: "Free reflex and brain tests",
  description:
    "Eight free browser tests for your reflexes and memory: reaction time, aim, typing speed, CPS, spacebar, number memory, sequence memory and colour vision. Beat your best, see your profile, share your score. No sign-up.",
  url: cleanUrl(process.env.NEXT_PUBLIC_SITE_URL || "https://zapreflex.pages.dev"),
  operator: {
    name: "Izam Montilla Gómez",
    location: "Barcelona, Spain",
  },
  contactFormEndpoint: process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT || "https://formspree.io/f/xnpdnwjl",
  contactRetention: "one month",
  lastReviewed: "2026-12-17",
  locale: "en",
  storagePrefix: "zapreflex:",
} as const;

export function absoluteUrl(path = "/"): string {
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}
