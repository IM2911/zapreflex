"use client";

import { useCallback, useRef, useState } from "react";
import { aimAverage } from "@/lib/scoring";
import { useScores } from "@/lib/storage";
import { Result } from "./Result";

const TARGETS = 30;
const SIZE = 64;

/** Hit 30 targets; the score is the average time per target from the first hit. */
export function AimTrainer() {
  const { best, record } = useScores("aim");
  const area = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"idle" | "play" | "done">("idle");
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [score, setScore] = useState<number>(NaN);
  const [newBest, setNewBest] = useState(false);
  const start = useRef(0);

  const place = useCallback(() => {
    setPos({ x: 8 + Math.random() * 84, y: 10 + Math.random() * 80 });
  }, []);

  const hit = () => {
    if (phase === "idle") {
      setPhase("play");
      start.current = performance.now();
      setHits(0);
      setMisses(0);
      place();
      return;
    }
    const n = hits + 1;
    setHits(n);
    if (n >= TARGETS) {
      const avg = aimAverage(performance.now() - start.current, TARGETS);
      setScore(avg);
      setNewBest(record(avg));
      setPhase("done");
    } else place();
  };

  if (phase === "done") {
    return (
      <div className="test-stage grid place-items-center bg-surface px-6 py-12">
        <Result
          id="aim"
          value={score}
          display={String(score)}
          detail={`${TARGETS} targets, ${misses} ${misses === 1 ? "miss" : "misses"}`}
          best={best}
          newBest={newBest}
          onAgain={() => setPhase("idle")}
        />
      </div>
    );
  }

  return (
    <div
      ref={area}
      className="test-stage relative w-full overflow-hidden bg-surface select-none"
      onPointerDown={(e) => {
        if (phase === "play" && e.target === area.current) setMisses((m) => m + 1);
      }}
    >
      {phase === "idle" && (
        <p className="pointer-events-none absolute inset-x-0 top-10 text-center text-[17px] text-ink-muted">Hit {TARGETS} targets as fast as you can. Click the first one to start.</p>
      )}
      {phase === "play" && (
        <p className="pointer-events-none absolute left-5 top-4 font-mono text-[14px] text-ink-muted" aria-live="off">
          {TARGETS - hits} left
        </p>
      )}
      <button
        type="button"
        aria-label={phase === "idle" ? "Start: hit the first target" : `Target, ${TARGETS - hits} left`}
        onPointerDown={(e) => {
          e.stopPropagation();
          e.preventDefault();
          hit();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            hit();
          }
        }}
        className="aim-target absolute grid place-items-center rounded-full"
        style={{ left: `${pos.x}%`, top: `${pos.y}%`, width: SIZE, height: SIZE, marginLeft: -SIZE / 2, marginTop: -SIZE / 2 }}
        key={`${pos.x}-${pos.y}`}
      >
        <span className="block size-full rounded-full border-[6px] border-crimson-bright bg-[radial-gradient(circle,#efefef_0_18%,transparent_19%_44%,#e0283f_45%_62%,transparent_63%)]" />
      </button>
    </div>
  );
}
