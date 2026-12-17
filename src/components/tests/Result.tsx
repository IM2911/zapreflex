"use client";

import Link from "next/link";
import { useState } from "react";
import { getTest, TESTS, type TestId } from "@/content/tests";
import { shareScore } from "./share";

/** The panel shown after a run: the score, the personal best, an optional sourced reference and the actions. */
export function Result({
  id,
  value,
  display,
  detail,
  best,
  newBest,
  onAgain,
}: {
  id: TestId;
  value: number;
  display: string;
  detail?: string;
  best: number | null;
  newBest: boolean;
  onAgain: () => void;
}) {
  const t = getTest(id);
  const [shareState, setShareState] = useState<string>("");
  const next = TESTS[(TESTS.findIndex((x) => x.id === id) + 1) % TESTS.length];
  const line = `${display} ${t.unit} on the Zapreflex ${t.name.toLowerCase()}${newBest ? ", a new personal best" : ""}.`;

  return (
    <div className="result-pop flex flex-col items-center text-center" role="status" aria-live="polite">
      {newBest && <p className="rounded-full bg-crimson px-4 py-1.5 text-[13px] font-medium text-white">New personal best</p>}
      <p className="mt-4 font-display text-[88px] leading-none tracking-tight tabular sm:text-[120px]">
        {display}
        <span className="ml-2 font-mono text-[28px] text-crimson-bright sm:text-[36px]">{t.unit}</span>
      </p>
      {detail && <p className="mt-3 text-[15px] text-ink-muted">{detail}</p>}
      <p className="mt-2 text-[15px] text-ink-muted">
        Your best: {best === null ? "this one" : `${best} ${t.unit}`}
        {t.reference && Number.isFinite(value) && (
          <>
            {" · "}
            Reference: {t.reference.value} {t.unit},{" "}
            <a href={t.reference.source.url} target="_blank" rel="noopener" className="link">
              {t.reference.label}
            </a>
          </>
        )}
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <button type="button" className="btn btn-primary" onClick={onAgain} autoFocus>
          Try again
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={async () => {
            setShareState("Making your card…");
            const r = await shareScore({ test: t.name.replace(/ test$/i, ""), score: display, unit: t.unit, line });
            setShareState(r === "downloaded" ? "Card saved to your downloads." : r === "shared" ? "Shared." : "");
          }}
        >
          Share your score
        </button>
      </div>
      <p className="mt-3 min-h-5 text-[13px] text-ink-muted">{shareState}</p>
      <p className="mt-4 text-[15px]">
        <Link href="/profile" className="link">
          See your profile
        </Link>
        {" · "}
        <Link href={`/${next.slug}`} className="link">
          Next: {next.name}
        </Link>
      </p>
    </div>
  );
}
