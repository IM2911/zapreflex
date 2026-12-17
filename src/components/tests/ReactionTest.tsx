"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { reactionAverage } from "@/lib/scoring";
import { useScores } from "@/lib/storage";
import { Result } from "./Result";

const TRIES = 5;
type Phase = "idle" | "wait" | "go" | "early" | "shown" | "done";

/** Click (or press Space) when the panel turns green. Five tries; the score is the average. */
export function ReactionTest() {
  const { best, record } = useScores("reaction");
  const [phase, setPhase] = useState<Phase>("idle");
  const [times, setTimes] = useState<number[]>([]);
  const [last, setLast] = useState<number | null>(null);
  const [newBest, setNewBest] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const goAt = useRef(0);

  const arm = useCallback(() => {
    setPhase("wait");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      goAt.current = performance.now();
      setPhase("go");
    }, 1500 + Math.random() * 3000);
  }, []);

  const press = useCallback(() => {
    if (phase === "idle" || phase === "shown" || phase === "early") return arm();
    if (phase === "wait") {
      window.clearTimeout(timer.current);
      return setPhase("early");
    }
    if (phase === "go") {
      const ms = Math.round(performance.now() - goAt.current);
      const next = [...times, ms];
      setLast(ms);
      setTimes(next);
      if (next.length >= TRIES) {
        const avg = reactionAverage(next);
        setNewBest(record(avg));
        setPhase("done");
      } else setPhase("shown");
    }
  }, [phase, times, arm, record]);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Space" || phase === "done") return;
      if ((e.target as HTMLElement)?.closest("button,a,input,textarea")) return;
      e.preventDefault();
      press();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [press, phase]);

  const reset = () => {
    setTimes([]);
    setLast(null);
    setPhase("idle");
  };

  if (phase === "done") {
    const avg = reactionAverage(times);
    return (
      <div className="test-stage grid place-items-center bg-surface px-6 py-12">
        <Result id="reaction" value={avg} display={String(avg)} detail={`Your five tries: ${times.join(", ")} ms`} best={best} newBest={newBest} onAgain={reset} />
      </div>
    );
  }

  const look: Record<Exclude<Phase, "done">, { bg: string; title: string; line: string }> = {
    idle: { bg: "bg-surface", title: "Click to start", line: `When the red panel turns green, click as fast as you can. ${TRIES} tries. Space works too.` },
    wait: { bg: "bg-crimson", title: "Wait for green…", line: "Don't click yet." },
    go: { bg: "bg-go", title: "Click!", line: "" },
    early: { bg: "bg-surface", title: "Too soon", line: "You clicked before green. Click to try that one again." },
    shown: { bg: "bg-surface", title: `${last} ms`, line: `Try ${times.length} of ${TRIES}. Click to keep going.` },
  };
  const v = look[phase];

  return (
    <button
      type="button"
      onPointerDown={(e) => {
        e.preventDefault();
        press();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter") press();
      }}
      className={`test-stage grid w-full place-items-center px-6 text-center transition-colors duration-75 select-none ${v.bg} ${phase === "go" ? "text-black" : "text-ink"}`}
      aria-label={`${v.title}. ${v.line}`}
    >
      <span>
        <span className="block font-display text-[48px] leading-none tracking-tight sm:text-[72px]">{v.title}</span>
        {v.line && <span className="mt-4 block text-[17px] opacity-80">{v.line}</span>}
        {times.length > 0 && phase !== "go" && (
          <span className="mt-6 flex justify-center gap-2" aria-hidden>
            {Array.from({ length: TRIES }, (_, i) => (
              <span key={i} className={`size-2.5 rounded-full ${i < times.length ? "bg-crimson-bright" : "bg-line-strong"}`} />
            ))}
          </span>
        )}
      </span>
    </button>
  );
}
