"use client";

import { useEffect, useRef, useState } from "react";
import { randomSequence } from "@/lib/scoring";
import { useScores } from "@/lib/storage";
import { Result } from "./Result";

const CELLS = 9;

/** Tiles light up in order; repeat the order. Each level adds one step. Score: the last level completed. */
export function SequenceMemory() {
  const { best, record } = useScores("sequence");
  const [phase, setPhase] = useState<"idle" | "show" | "input" | "done">("idle");
  const [seq, setSeq] = useState<number[]>([]);
  const [lit, setLit] = useState<number | null>(null);
  const [pos, setPos] = useState(0);
  const [flash, setFlash] = useState<{ i: number; ok: boolean } | null>(null);
  const [newBest, setNewBest] = useState(false);
  const [score, setScore] = useState(0);
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clear, []);

  const play = (s: number[]) => {
    clear();
    setSeq(s);
    setPos(0);
    setPhase("show");
    const step = Math.max(380, 650 - s.length * 15);
    s.forEach((cell, k) => {
      timers.current.push(window.setTimeout(() => setLit(cell), 500 + k * step));
      timers.current.push(window.setTimeout(() => setLit(null), 500 + k * step + step * 0.7));
    });
    timers.current.push(window.setTimeout(() => setPhase("input"), 500 + s.length * step));
  };

  const start = () => play(randomSequence(1, CELLS));

  const pick = (i: number) => {
    if (phase !== "input") return;
    const ok = seq[pos] === i;
    setFlash({ i, ok });
    timers.current.push(window.setTimeout(() => setFlash(null), 180));
    if (!ok) {
      const s = seq.length - 1;
      setScore(s);
      setNewBest(record(s));
      timers.current.push(window.setTimeout(() => setPhase("done"), 400));
      return;
    }
    if (pos + 1 === seq.length) {
      const next = [...seq, randomSequence(1, CELLS).map((v) => (v === seq[seq.length - 1] ? (v + 1) % CELLS : v))[0]];
      timers.current.push(window.setTimeout(() => play(next), 600));
    } else setPos(pos + 1);
  };

  if (phase === "done") {
    return (
      <div className="test-stage grid place-items-center bg-surface px-6 py-12">
        <Result id="sequence" value={score} display={String(score)} detail={`You repeated a ${score}-step sequence.`} best={best} newBest={newBest} onAgain={() => setPhase("idle")} />
      </div>
    );
  }

  return (
    <div className="test-stage flex flex-col items-center justify-center gap-6 bg-surface px-4 py-8 text-center">
      {phase === "idle" ? (
        <div>
          <p className="font-display text-[44px] leading-tight tracking-tight sm:text-[64px]">Remember the pattern</p>
          <p className="mt-4 text-[17px] text-ink-muted">Tiles light up one after another. Click them in the same order. Every level adds a step.</p>
          <button type="button" className="btn btn-primary mt-8" onClick={start}>
            Start the sequence test
          </button>
        </div>
      ) : (
        <>
          <p className="font-mono text-[15px] text-ink-muted" aria-live="polite">
            Level {seq.length} · {phase === "show" ? "Watch…" : `Your turn: ${pos} of ${seq.length}`}
          </p>
          <div className="grid aspect-square w-full max-w-[400px] grid-cols-3 gap-3">
            {Array.from({ length: CELLS }, (_, i) => {
              const on = lit === i || (flash && flash.i === i);
              const bad = flash && flash.i === i && !flash.ok;
              return (
                <button
                  key={i}
                  type="button"
                  aria-label={`Tile ${i + 1}`}
                  disabled={phase !== "input"}
                  onClick={() => pick(i)}
                  className={`rounded-2xl transition-colors duration-100 ${bad ? "bg-danger" : on ? "bg-ink" : "bg-[#1f1f1f] hover:bg-[#2a2a2a]"}`}
                />
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
