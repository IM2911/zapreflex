"use client";

import { useEffect, useRef, useState } from "react";
import { memoryShowTime, randomDigits } from "@/lib/scoring";
import { useScores } from "@/lib/storage";
import { Result } from "./Result";

/** Remember a number, type it back; one more digit each round. Score: the longest number typed back right. */
export function NumberMemory() {
  const { best, record } = useScores("memory");
  const [phase, setPhase] = useState<"idle" | "show" | "ask" | "right" | "done">("idle");
  const [digits, setDigits] = useState(3);
  const [num, setNum] = useState("");
  const [answer, setAnswer] = useState("");
  const [progress, setProgress] = useState(0);
  const [newBest, setNewBest] = useState(false);
  const [score, setScore] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  const round = (n: number) => {
    const v = randomDigits(n);
    setNum(v);
    setAnswer("");
    setDigits(n);
    setPhase("show");
  };

  useEffect(() => {
    if (phase !== "show") return;
    const total = memoryShowTime(digits);
    const t0 = performance.now();
    let raf = 0;
    const tick = () => {
      const p = (performance.now() - t0) / total;
      setProgress(Math.min(1, p));
      if (p >= 1) {
        setPhase("ask");
        setTimeout(() => input.current?.focus(), 0);
      } else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase, digits]);

  const submit = () => {
    if (answer === num) setPhase("right");
    else {
      const s = digits - 1;
      setScore(s);
      setNewBest(record(s));
      setPhase("done");
    }
  };

  if (phase === "done") {
    return (
      <div className="test-stage grid place-items-center bg-surface px-6 py-12">
        <Result
          id="memory"
          value={score}
          display={String(score)}
          detail={`The number was ${num}; you typed ${answer || "nothing"}.`}
          best={best}
          newBest={newBest}
          onAgain={() => {
            setPhase("idle");
            setDigits(3);
          }}
        />
      </div>
    );
  }

  return (
    <div className="test-stage grid place-items-center bg-surface px-6 text-center">
      {phase === "idle" && (
        <div>
          <p className="font-display text-[44px] leading-tight tracking-tight sm:text-[64px]">How many digits can you hold?</p>
          <p className="mt-4 text-[17px] text-ink-muted">A number appears, then disappears. Type it back. Each round adds a digit.</p>
          <button type="button" className="btn btn-primary mt-8" onClick={() => round(3)}>
            Start with 3 digits
          </button>
        </div>
      )}
      {phase === "show" && (
        <div className="w-full">
          <p className="font-mono text-[44px] tracking-[0.12em] break-all sm:text-[72px]" aria-live="polite">
            {num}
          </p>
          <div className="mx-auto mt-8 h-1.5 w-64 overflow-hidden rounded-full bg-line-strong" aria-hidden>
            <div className="h-full bg-crimson-bright" style={{ width: `${(1 - progress) * 100}%` }} />
          </div>
        </div>
      )}
      {phase === "ask" && (
        <form
          className="w-full max-w-md"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <label htmlFor="mem-input" className="block text-[17px] text-ink-muted">
            What was the number? ({digits} digits)
          </label>
          <input
            id="mem-input"
            ref={input}
            inputMode="numeric"
            pattern="[0-9]*"
            autoComplete="off"
            value={answer}
            onChange={(e) => setAnswer(e.target.value.replace(/\D/g, ""))}
            className="mt-4 h-16 w-full rounded-full border border-line-strong bg-canvas px-6 text-center font-mono text-[28px] tracking-[0.1em] outline-none focus:border-crimson-bright"
          />
          <button type="submit" className="btn btn-primary mt-5">
            Check
          </button>
        </form>
      )}
      {phase === "right" && (
        <div>
          <p className="font-display text-[56px] tracking-tight text-go">Correct</p>
          <p className="mt-2 text-[17px] text-ink-muted">{digits} digits. Ready for {digits + 1}?</p>
          <button type="button" className="btn btn-primary mt-8" onClick={() => round(digits + 1)} autoFocus>
            Next round
          </button>
        </div>
      )}
    </div>
  );
}
