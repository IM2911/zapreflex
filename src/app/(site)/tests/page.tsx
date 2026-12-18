import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon, PageHead } from "@/components/ui";
import { TESTS } from "@/content/tests";

export const metadata: Metadata = {
  title: "All Tests: Reaction, Aim, Typing, CPS, Memory and More",
  description: "Eight free browser tests: reaction time, aim trainer, typing speed, CPS, spacebar, number memory, sequence memory and colour vision. Each takes under two minutes and saves your best.",
  alternates: { canonical: "/tests" },
};

export default function TestsPage() {
  return (
    <>
      <PageHead crumbs={[{ name: "Tests", href: "/tests" }]} title="Eight tests, two minutes each" lead="Play them in any order. Your best scores stay in this browser and add up to your profile." />
      <ul className="wrap-page mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {TESTS.map((t, i) => (
          <li key={t.id}>
            <Link href={`/${t.slug}`} className="card group flex h-full flex-col p-7">
              <span className="font-mono text-[13px] text-crimson-bright">{String(i + 1).padStart(2, "0")}</span>
              <span className="mt-3 text-2xl font-medium tracking-tight">{t.name}</span>
              <span className="mt-2 text-base leading-relaxed text-ink-muted">{t.line}</span>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[15px] font-medium">
                Play <ArrowIcon className="size-3 transition-transform group-hover:translate-x-[3px]" />
              </span>
            </Link>
          </li>
        ))}
        <li>
          <Link href="/profile" className="card glow group flex h-full flex-col p-7">
            <span className="font-mono text-[13px] text-crimson-bright">You</span>
            <span className="mt-3 text-2xl font-medium tracking-tight">Your profile</span>
            <span className="mt-2 text-base leading-relaxed text-ink-muted">All your bests on one chart, and a card to share.</span>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[15px] font-medium">
              See it <ArrowIcon className="size-3 transition-transform group-hover:translate-x-[3px]" />
            </span>
          </Link>
        </li>
      </ul>
    </>
  );
}
