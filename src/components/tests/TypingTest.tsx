"use client";

import { useEffect, useRef, useState } from "react";
import { WORDS } from "@/content/words";
import { matchingChars, typingResult } from "@/lib/scoring";
import { useScores } from "@/lib/storage";
import { Result } from "./Result";

const SECONDS = 30;

function shuffle(n: number): string[] {
  return Array.from({ length: n }, () => WORDS[Math.floor(Math.random() * WORDS.length)]);
}

/** Thirty seconds of common words; the clock starts on the first key. Words per minute from correct characters. */
export function TypingTest() {
  const { best, record } = useScores("typing");
  const [seed, setSeed] = useState(0);
  const [words, setWords] = useState<string[]>([]);
  // Random words only in the browser, so the static HTML and the first render agree.
  // eslint-disable-next-line react-hooks/set-state-in-effect -- a new random list per run
  useEffect(() => setWords(shuffle(120)), [seed]);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);
  const [marks, setMarks] = useState<boolean[]>([]);
  const [left, setLeft] = useState(SECONDS);
  const [phase, setPhase] = useState<"idle" | "play" | "done">("idle");
  const [result, setResult] = useState({ wpm: 0, accuracy: 0 });
  const [newBest, setNewBest] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const endAt = useRef(0);
  const counts = useRef({ correct: 0, total: 0 });

  useEffect(() => {
    if (phase !== "play") return;
    const id = window.setInterval(() => {
      const s = Math.max(0, Math.ceil((endAt.current - performance.now()) / 1000));
      setLeft(s);
      if (s <= 0) {
        window.clearInterval(id);
        const r = typingResult(counts.current.correct, counts.current.total, SECONDS);
        setResult(r);
        setNewBest(record(r.wpm));
        setPhase("done");
      }
    }, 100);
    return () => window.clearInterval(id);
  }, [phase, record]);

  const restart = () => {
    setSeed((s) => s + 1);
    setIndex(0);
    setTyped("");
    setCorrect(0);
    setTotal(0);
    counts.current = { correct: 0, total: 0 };
    setMarks([]);
    setLeft(SECONDS);
    setPhase("idle");
    setTimeout(() => input.current?.focus(), 0);
  };

  const onChange = (v: string) => {
    if (phase === "done") return;
    if (phase === "idle" && v.length > 0) {
      setPhase("play");
      endAt.current = performance.now() + SECONDS * 1000;
    }
    if (v.endsWith(" ")) {
      const word = v.trim();
      if (!word) return setTyped("");
      const target = words[index];
      const ok = word === target;
      const c = correct + (ok ? target.length + 1 : matchingChars(target, word));
      const t = total + Math.max(word.length, target.length) + 1;
      counts.current = { correct: c, total: t };
      setCorrect(c);
      setTotal(t);
      setMarks((m) => [...m, ok]);
      setIndex((i) => i + 1);
      setTyped("");
    } else setTyped(v);
  };

  if (phase === "done") {
    return (
      <div className="test-stage grid place-items-center bg-surface px-6 py-12">
        <Result id="typing" value={result.wpm} display={String(result.wpm)} detail={`${result.accuracy}% accuracy · ${marks.filter(Boolean).length} words right`} best={best} newBest={newBest} onAgain={restart} />
      </div>
    );
  }

  const view = words.slice(Math.max(0, index - 6), index + 30);
  const offset = Math.max(0, index - 6);
  return (
    <div className="test-stage flex flex-col justify-center gap-8 bg-surface px-6 py-10 sm:px-12">
      <div className="flex items-center justify-between font-mono text-[15px] text-ink-muted">
        <span aria-live="off">{phase === "idle" ? "Start typing to begin" : `${left}s`}</span>
        <button type="button" className="link" onClick={restart}>
          New words
        </button>
      </div>
      <p className="font-mono text-[22px] leading-[1.9] sm:text-[26px]" aria-label="Words to type">
        {view.map((w, i) => {
          const at = offset + i;
          const cls = at < index ? (marks[at] ? "text-ink-muted" : "text-danger line-through") : at === index ? "rounded-md bg-crimson/30 px-1 text-ink" : "text-ink/70";
          return (
            <span key={at} className={cls}>
              {w}{" "}
            </span>
          );
        })}
      </p>
      <label className="sr-only" htmlFor="typing-input">
        Type the highlighted word, then press space
      </label>
      <input
        id="typing-input"
        ref={input}
        value={typed}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        className={`h-14 rounded-full border bg-canvas px-6 font-mono text-[20px] outline-none focus:border-crimson-bright ${typed && !words[index]?.startsWith(typed) ? "border-danger" : "border-line-strong"}`}
        placeholder={phase === "idle" ? "Click here and type the first word" : ""}
      />
    </div>
  );
}
