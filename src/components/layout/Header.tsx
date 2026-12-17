import Link from "next/link";
import { Menu } from "lucide-react";
import { NAV, PRIMARY } from "@/lib/nav";
import { Logo } from "./Logo";

/**
 * The home page's kit nav rebuilt for the inner pages: fixed height, opaque sand, one hairline, the
 * words after the logo and the main action as the one button. The logo is a plain <a>: "/" is the
 * static public/index.html, not a Next.js route, so it must load as a full page.
 */
export function Header() {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-3 focus:py-2 focus:text-canvas"
      >
        Skip to content
      </a>
      <div className="wrap-page flex h-[72px] items-center justify-between gap-6">
        <div className="flex items-center gap-10">
          <a href="/" aria-label="Zapreflex home" className="shrink-0">
            <Logo />
          </a>
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="draw px-3 py-2 text-[15px] font-medium text-ink">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <Link href={PRIMARY.href} className="btn btn-primary hidden sm:inline-flex">
            {PRIMARY.label}
          </Link>
          <details className="relative lg:hidden">
            <summary className="flex size-12 cursor-pointer list-none items-center justify-center rounded-full border border-line-strong text-ink [&::-webkit-details-marker]:hidden">
              <Menu aria-hidden className="size-5" />
              <span className="sr-only">Open menu</span>
            </summary>
            <nav aria-label="Mobile" className="absolute right-0 top-14 w-64 rounded-2xl border border-line bg-surface p-2">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className="flex min-h-11 items-center rounded-xl px-3 text-base hover:bg-surface">
                  {n.label}
                </Link>
              ))}
              <Link href={PRIMARY.href} className="flex min-h-11 items-center rounded-xl px-3 text-base font-medium hover:bg-surface sm:hidden">
                {PRIMARY.label}
              </Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
