"use client";

import { useEffect, useRef, useState } from "react";
import { perSecond } from "@/lib/scoring";
import { useScores } from "@/lib/storage";
import { Result } from "./Result";

const DURATIONS = [1, 5, 10] as const;

/**
 * Shared by the CPS test (mouse or touch on the panel) and the spacebar test (the Space key).
 * The clock starts on the first press; the score is presses per second over the chosen duration.
 */
export function SpeedTest({ mode }: { mode: "cps" | "spacebar" }) {
  const id = mode;
  const { best, record } = useScores(id);
  const [secs, setSecs] = useState<(typeof DURATIONS)[number]>(5);
  const [phase, setPhase] = useState<"idle" | "run" | "done">("idle");
  const [count, setCount] = useState(0);
  const [left, setLeft] = useState(5);
  const [score, setScore] = useState(0);
  const [newBest, setNewBest] = useState(false);
  const [pulse, setPulse] = useState(0);
  const endAt = useRef(0);
  const presses = useRef(0);

  const press = () => {
    if (phase === "done") return;
    if (phase === "idle") {
      setPhase("run");
      endAt.current = performance.now() + secs * 1000;
      presses.current = 0;
    }
    presses.current += 1;
    setCount(presses.current);
    setPulse((p) => p + 1);
  };

  useEffect(() => {
    if (phase !== "run") return;
    const t = window.setInterval(() => {
      const ms = endAt.current - performance.now();
      setLeft(Math.max(0, ms / 1000));
      if (ms <= 0) {
        window.clearInterval(t);
        const v = perSecond(presses.current, secs);
        setScore(v);
        setNewBest(record(v));
        setPhase("done");
      }
    }, 50);
    return () => window.clearInterval(t);
  }, [phase, secs, record]);

  useEffect(() => {
    if (mode !== "spacebar") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Space" || e.repeat) return;
      // Space counts everywhere on the page except in text fields and links; on a button it would also
      // press that button (a duration or "Try again"), so the default action is stopped.
      const el = e.target instanceof Element ? e.target : null;
      if (el?.closest("a,input,textarea,select") || phase === "done") return;
      e.preventDefault();
      press();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const reset = () => {
    setPhase("idle");
    setCount(0);
    setLeft(secs);
    presses.current = 0;
  };

  if (phase === "done") {
    return (
      <div className="test-stage grid place-items-center bg-surface px-6 py-12">
        <Result id={id} value={score} display={score.toFixed(1)} detail={`${count} ${mode === "cps" ? "clicks" : "presses"} in ${secs} ${secs === 1 ? "second" : "seconds"}`} best={best} newBest={newBest} onAgain={reset} />
      </div>
    );
  }

  const verb = mode === "cps" ? "Click" : "Press Space";
  return (
    <div className="test-stage relative flex flex-col overflow-hidden bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3">
        <div className="flex gap-1" role="group" aria-label="Duration">
          {DURATIONS.map((d) => (
            <button
              key={d}
              type="button"
              disabled={phase === "run"}
              onClick={() => {
                setSecs(d);
                setLeft(d);
              }}
              className={`h-11 rounded-full px-4 text-[14px] font-medium ${secs === d ? "bg-crimson text-white" : "bg-[#1f1f1f] text-ink"}`}
              aria-pressed={secs === d}
            >
              {d}s
            </button>
          ))}
        </div>
        <span className="font-mono text-[15px] text-ink-muted" aria-live="off">
          {phase === "run" ? `${left.toFixed(1)}s` : `${secs}s`} · {count}
        </span>
      </div>
      <button
        type="button"
        onPointerDown={(e) => {
          if (mode !== "cps") return;
          e.preventDefault();
          press();
        }}
        onClick={(e) => {
          if (mode === "spacebar") (e.currentTarget as HTMLButtonElement).blur();
        }}
        className="relative grid flex-1 place-items-center px-6 text-center select-none"
        style={{ touchAction: "manipulation" }}
        aria-label={mode === "cps" ? "Click here as fast as you can" : "Press the spacebar as fast as you can"}
      >
        <span key={pulse} className={phase === "run" ? "tap-ring" : ""} aria-hidden />
        <span>
          <span className="block font-display text-[64px] leading-none tracking-tight tabular sm:text-[96px]">{phase === "run" ? count : verb}</span>
          <span className="mt-4 block text-[17px] text-ink-muted">
            {phase === "run" ? "Keep going!" : mode === "cps" ? `Click this panel as fast as you can. The ${secs}-second clock starts on your first click.` : `Hit the spacebar as fast as you can. The ${secs}-second clock starts on your first press.`}
          </span>
        </span>
      </button>
    </div>
  );
}
