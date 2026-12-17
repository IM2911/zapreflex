"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { TESTS, type TestId } from "@/content/tests";
import { profileScore } from "@/lib/scoring";
import { readStore, type TestStore } from "@/lib/storage";

type All = Record<TestId, TestStore>;

/** Radar chart of the five bests on Zapreflex's own 0–100 scale, plus a table of bests and last runs. */
export function Profile() {
  const [all, setAll] = useState<All | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read browser storage once after mount
    setAll(Object.fromEntries(TESTS.map((t) => [t.id, readStore(t.id)])) as All);
  }, []);

  const n = TESTS.length;
  const R = 150;
  const pt = (i: number, r: number) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return [200 + Math.cos(a) * r, 200 + Math.sin(a) * r] as const;
  };
  const scores = TESTS.map((t) => (all?.[t.id]?.best != null ? profileScore(t.id, all[t.id].best as number) : 0));
  const played = TESTS.filter((t) => all?.[t.id]?.best != null).length;
  const poly = scores.map((s, i) => pt(i, (R * Math.max(s, 3)) / 100).join(",")).join(" ");

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="card glow grid place-items-center p-6 lg:col-span-6">
        <svg viewBox="0 0 400 400" className="w-full max-w-[460px]" role="img" aria-label={`Profile chart: ${TESTS.map((t, i) => `${t.short} ${scores[i]}`).join(", ")}`}>
          {[0.25, 0.5, 0.75, 1].map((k) => (
            <polygon key={k} points={TESTS.map((_, i) => pt(i, R * k).join(",")).join(" ")} fill="none" stroke="#2c2c2c" strokeWidth="1" />
          ))}
          {TESTS.map((_, i) => {
            const [x, y] = pt(i, R);
            return <line key={i} x1="200" y1="200" x2={x} y2={y} stroke="#2c2c2c" />;
          })}
          <polygon points={poly} fill="rgb(177 18 38 / 0.35)" stroke="#e0283f" strokeWidth="2.5" className="radar-shape" />
          {TESTS.map((t, i) => {
            const [x, y] = pt(i, R + 30);
            return (
              <text key={t.id} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fill="#efefef" fontSize="15" fontFamily="Epilogue, sans-serif">
                {t.short}
              </text>
            );
          })}
        </svg>
        <p className="mt-2 text-center text-[13px] text-ink-muted">Zapreflex&apos;s own 0–100 scale per test, so five units fit one chart. It is not a ranking against other people.</p>
      </div>
      <div className="lg:col-span-6">
        <p className="text-[15px] text-ink-muted">{all === null ? "Reading your scores…" : `${played} of ${n} tests played`}</p>
        <ul className="mt-4 border-b border-line">
          {TESTS.map((t, i) => {
            const s = all?.[t.id];
            const lastRuns = s?.history.slice(-5).map((r) => r.value) ?? [];
            return (
              <li key={t.id} className="grid grid-cols-[1fr_auto] items-center gap-4 border-t border-line py-5">
                <div>
                  <Link href={`/${t.slug}`} className="text-[18px] font-medium tracking-tight hover:underline">
                    {t.name}
                  </Link>
                  <p className="mt-1 font-mono text-[13px] text-ink-muted">{lastRuns.length ? `Last runs: ${lastRuns.join(" · ")}` : "Not played yet"}</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-[32px] leading-none tracking-tight tabular">
                    {s?.best != null ? s.best : "–"}
                    <span className="ml-1 font-mono text-[14px] text-crimson-bright">{t.unit}</span>
                  </p>
                  <p className="mt-1 text-[12px] text-ink-muted">{scores[i]} / 100</p>
                </div>
              </li>
            );
          })}
        </ul>
        {all !== null && played < n && (
          <Link href={`/${TESTS.find((t) => all[t.id].best == null)?.slug}`} className="btn btn-primary mt-8">
            Play your next test
          </Link>
        )}
      </div>
    </div>
  );
}
