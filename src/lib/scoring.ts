import type { TestId } from "@/content/tests";

/** Mean of the valid reaction times, rounded to the millisecond. */
export function reactionAverage(times: number[]): number {
  const ok = times.filter((t) => Number.isFinite(t) && t > 0);
  if (ok.length === 0) return NaN;
  return Math.round(ok.reduce((a, b) => a + b, 0) / ok.length);
}

/** Average milliseconds per target. */
export function aimAverage(totalMs: number, targets: number): number {
  if (!(totalMs > 0) || !(targets > 0)) return NaN;
  return Math.round(totalMs / targets);
}

/**
 * Words per minute the standard way: correctly typed characters (spaces after correct words included)
 * divided by five, per minute. Accuracy is correct characters over all typed characters.
 */
export function typingResult(correctChars: number, typedChars: number, seconds: number): { wpm: number; accuracy: number } {
  if (!(seconds > 0)) return { wpm: 0, accuracy: 0 };
  const wpm = Math.round(correctChars / 5 / (seconds / 60));
  const accuracy = typedChars > 0 ? Math.round((correctChars / typedChars) * 100) : 0;
  return { wpm: Math.max(0, wpm), accuracy: Math.min(100, Math.max(0, accuracy)) };
}

/** Compares two typed strings character by character; returns the number of matching positions. */
export function matchingChars(target: string, typed: string): number {
  let n = 0;
  for (let i = 0; i < Math.min(target.length, typed.length); i++) if (target[i] === typed[i]) n++;
  return n;
}

/** Presses per second over a timed run, to one decimal. */
export function perSecond(presses: number, seconds: number): number {
  if (!(seconds > 0) || !(presses >= 0)) return 0;
  return Math.round((presses / seconds) * 10) / 10;
}

/** A random sequence of `n` tile indexes on a grid of `cells`, never the same tile twice in a row. */
export function randomSequence(n: number, cells: number, rand: () => number = Math.random): number[] {
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    let v = Math.floor(rand() * cells);
    if (out.length && v === out[out.length - 1]) v = (v + 1) % cells;
    out.push(v);
  }
  return out;
}

/** How long the number memory test shows an n-digit number, in ms. */
export function memoryShowTime(digits: number): number {
  return 1000 + digits * 600;
}

/** A random number with exactly n digits (never a leading zero), as a string. */
export function randomDigits(n: number, rand: () => number = Math.random): string {
  let s = String(1 + Math.floor(rand() * 9));
  for (let i = 1; i < n; i++) s += String(Math.floor(rand() * 10));
  return s;
}

/** Colour test: grid side and lightness gap (percentage points) for a level, from level 1. */
export function colourLevel(level: number): { side: number; gap: number } {
  const side = Math.min(8, 2 + Math.floor((level + 1) / 3));
  const gap = Math.max(2, Math.round(24 * Math.pow(0.86, level - 1)));
  return { side, gap };
}

/**
 * Zapreflex's own 0–100 scale for the profile chart. It is NOT a percentile and says nothing about
 * other people: it only puts five different units on one chart. Linear between the two anchors.
 */
const SCALE: Record<TestId, { worst: number; best: number }> = {
  reaction: { worst: 500, best: 150 },
  aim: { worst: 1000, best: 300 },
  typing: { worst: 0, best: 120 },
  cps: { worst: 3, best: 14 },
  spacebar: { worst: 3, best: 12 },
  memory: { worst: 3, best: 15 },
  sequence: { worst: 1, best: 20 },
  colour: { worst: 1, best: 30 },
};

export function profileScore(test: TestId, value: number): number {
  if (!Number.isFinite(value)) return 0;
  const { worst, best } = SCALE[test];
  const t = (value - worst) / (best - worst);
  return Math.round(Math.min(1, Math.max(0, t)) * 100);
}

/** True when `next` beats `best` in the test's direction. */
export function isBetter(better: "lower" | "higher", next: number, best: number | null): boolean {
  if (!Number.isFinite(next)) return false;
  if (best === null || !Number.isFinite(best)) return true;
  return better === "lower" ? next < best : next > best;
}
