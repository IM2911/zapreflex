import Link from "next/link";
import { PrivacySettingsLink } from "@/components/PrivacySettingsLink";
import { GUIDES } from "@/content/guides";
import { TESTS } from "@/content/tests";
import { SITE } from "@/lib/site";
import { Logo } from "./Logo";

const COLUMNS = [
  { title: "Tests", links: TESTS.map((t) => ({ href: `/${t.slug}`, label: t.short })) },
  { title: "You", links: [{ href: "/profile", label: "Your profile" }, { href: "/tests", label: "All tests" }] },
  { title: "Guides", links: [...GUIDES.slice(0, 3).map((g) => ({ href: `/guides/${g.slug}`, label: g.navLabel })), { href: "/guides", label: "All guides" }] },
  {
    title: "Zapreflex",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy-policy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
      { href: "/cookie-policy", label: "Cookies" },
    ],
  },
];

/** The home page's footer (footer-columns), rebuilt for the inner pages. */
export function Footer() {
  return (
    <footer className="no-print mt-28 border-t border-line">
      <div className="wrap-page grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <a href="/" className="inline-block">
            <Logo />
          </a>
          <p className="mt-5 max-w-xs font-display text-[28px] leading-tight tracking-tight">Eight tests. One profile. Beat yesterday.</p>
        </div>
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title} className="lg:col-span-2">
            <h2 className="text-[13px] font-medium text-ink-muted">{col.title}</h2>
            <ul className="mt-3 space-y-2">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="draw text-[15px]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="wrap-page flex flex-col gap-2 py-6 text-[13px] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {SITE.name} ·{" "}
            <Link href="/privacy-policy" className="draw">
              Privacy
            </Link>{" "}
            ·{" "}
            <Link href="/terms" className="draw">
              Terms
            </Link>{" "}
            · <PrivacySettingsLink />
          </p>
          <p>For fun and practice. Not a medical or eye test.</p>
        </div>
      </div>
    </footer>
  );
}
