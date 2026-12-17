"use client";

import { useState } from "react";
import { colourLevel } from "@/lib/scoring";
import { useScores } from "@/lib/storage";
import { Result } from "./Result";

const LIVES = 3;

interface Board {
  side: number;
  gap: number;
  hue: number;
  sat: number;
  light: number;
  odd: number;
}

/** A new board for a level. `r` is a random source; the first board uses a fixed one so the static HTML is stable. */
function board(level: number, seed?: number): Board {
  const r = seed === undefined ? Math.random : () => 0.5;
  const { side, gap } = colourLevel(level);
  return { side, gap, hue: Math.floor(r() * 360), sat: 55 + Math.floor(r() * 25), light: 42 + Math.floor(r() * 14), odd: Math.floor(r() * side * side) };
}

/** Find the tile with a different shade. The grid grows and the difference shrinks; three wrong picks end the run. */
export function ColourTest() {
  const { best, record } = useScores("colour");
  const [phase, setPhase] = useState<"idle" | "play" | "done">("idle");
  const [level, setLevel] = useState(1);
  const [lives, setLives] = useState(LIVES);
  const [shake, setShake] = useState(0);
  const [newBest, setNewBest] = useState(false);

  const [round, setRound] = useState(() => board(1, 0));

  const pick = (i: number) => {
    if (i === round.odd) {
      setLevel(level + 1);
      setRound(board(level + 1));
    } else {
      const left = lives - 1;
      setLives(left);
      setShake((s) => s + 1);
      setRound(board(level));
      if (left <= 0) {
        setNewBest(record(level));
        setPhase("done");
      }
    }
  };

  if (phase === "done") {
    return (
      <div className="test-stage grid place-items-center bg-surface px-6 py-12">
        <Result
          id="colour"
          value={level}
          display={String(level)}
          detail={`Last gap: ${round.gap} points of lightness`}
          best={best}
          newBest={newBest}
          onAgain={() => {
            setLevel(1);
            setLives(LIVES);
            setRound(board(1));
            setPhase("play");
          }}
        />
      </div>
    );
  }

  if (phase === "idle") {
    return (
      <div className="test-stage grid place-items-center bg-surface px-6 text-center">
        <div>
          <p className="font-display text-[44px] leading-tight tracking-tight sm:text-[64px]">Spot the different shade</p>
          <p className="mt-4 text-[17px] text-ink-muted">One tile is a little lighter. Find it. {LIVES} wrong picks and the run ends.</p>
          <button
            type="button"
            className="btn btn-primary mt-8"
            onClick={() => {
              setRound(board(1));
              setPhase("play");
            }}
          >
            Start the colour test
          </button>
        </div>
      </div>
    );
  }

  const base = `hsl(${round.hue} ${round.sat}% ${round.light}%)`;
  const odd = `hsl(${round.hue} ${round.sat}% ${round.light + round.gap}%)`;
  return (
    <div className="test-stage flex flex-col items-center justify-center gap-5 bg-surface px-4 py-6">
      <div className="flex w-full max-w-[460px] justify-between font-mono text-[15px] text-ink-muted">
        <span>Level {level}</span>
        <span aria-label={`${lives} lives left`}>{"●".repeat(lives) + "○".repeat(LIVES - lives)}</span>
      </div>
      <div key={shake} className={`grid aspect-square w-full max-w-[460px] gap-1.5 ${shake ? "shake" : ""}`} style={{ gridTemplateColumns: `repeat(${round.side}, minmax(0, 1fr))` }}>
        {Array.from({ length: round.side * round.side }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Tile ${i + 1}`}
            onClick={() => pick(i)}
            className="rounded-[10px] transition-transform hover:scale-[0.97]"
            style={{ background: i === round.odd ? odd : base }}
          />
        ))}
      </div>
    </div>
  );
}
