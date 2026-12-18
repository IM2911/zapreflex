/**
 * The eight tests. Scores are computed in src/lib/scoring.ts; each test has a "better" direction.
 * Reference figures are shown only where a published source gives one (see `reference`).
 */
export type TestId = "reaction" | "aim" | "typing" | "cps" | "spacebar" | "memory" | "sequence" | "colour";

export interface TestInfo {
  id: TestId;
  slug: string;
  name: string;
  short: string;
  /** One line for cards. */
  line: string;
  unit: string;
  /** Lower is better (milliseconds) or higher is better (points). */
  better: "lower" | "higher";
  guide: string;
  /** A published reference value, when one exists. */
  reference?: { value: number; label: string; source: { title: string; url: string } };
}

export const TESTS: TestInfo[] = [
  {
    id: "reaction",
    slug: "reaction-time-test",
    name: "Reaction time test",
    short: "Reaction",
    line: "Wait for green, then click. Five tries, your average in milliseconds.",
    unit: "ms",
    better: "lower",
    guide: "what-affects-your-reaction-time",
  },
  {
    id: "aim",
    slug: "aim-trainer",
    name: "Aim trainer",
    short: "Aim",
    line: "Hit 30 targets as fast as you can. Your average time per target.",
    unit: "ms",
    better: "lower",
    guide: "how-to-improve-your-aim",
  },
  {
    id: "typing",
    slug: "typing-speed-test",
    name: "Typing speed test",
    short: "Typing",
    line: "Thirty seconds of common words. Words per minute, counted fairly.",
    unit: "wpm",
    better: "higher",
    guide: "average-typing-speed",
    reference: {
      value: 52,
      label: "average in a study of 168,000 online typists",
      source: { title: "University of Cambridge — Fast typists don't make fewer errors (Dhakal et al., CHI 2018)", url: "https://www.eng.cam.ac.uk/node/4574" },
    },
  },
  {
    id: "cps",
    slug: "cps-test",
    name: "CPS test",
    short: "CPS",
    line: "Click as fast as you can for 5 seconds. Clicks per second, to one decimal.",
    unit: "cps",
    better: "higher",
    guide: "how-to-click-faster",
  },
  {
    id: "spacebar",
    slug: "spacebar-speed-test",
    name: "Spacebar speed test",
    short: "Spacebar",
    line: "Hit the spacebar as many times as you can in 5 seconds.",
    unit: "per sec",
    better: "higher",
    guide: "how-to-click-faster",
  },
  {
    id: "memory",
    slug: "number-memory-test",
    name: "Number memory test",
    short: "Memory",
    line: "Remember a number, type it back. One more digit each round.",
    unit: "digits",
    better: "higher",
    guide: "how-many-digits-can-you-remember",
    reference: {
      value: 7,
      label: "the classic span, plus or minus two",
      source: { title: "Miller (1956), The magical number seven, plus or minus two — Psychological Review", url: "https://doi.org/10.1037/h0043158" },
    },
  },
  {
    id: "sequence",
    slug: "sequence-memory-test",
    name: "Sequence memory test",
    short: "Sequence",
    line: "Watch the tiles light up, then repeat the pattern. One step longer each level.",
    unit: "level",
    better: "higher",
    guide: "how-many-digits-can-you-remember",
  },
  {
    id: "colour",
    slug: "colour-vision-test",
    name: "Colour vision test",
    short: "Colour",
    line: "Find the tile that is a different shade. The grid grows and the gap shrinks.",
    unit: "level",
    better: "higher",
    guide: "how-colour-vision-works",
  },
];

export function getTest(id: TestId): TestInfo {
  const t = TESTS.find((x) => x.id === id);
  if (!t) throw new Error(`unknown test ${id}`);
  return t;
}
