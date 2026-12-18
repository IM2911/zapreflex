import { describe, expect, it } from "vitest";
import { aimAverage, colourLevel, isBetter, matchingChars, memoryShowTime, profileScore, randomDigits, reactionAverage, typingResult } from "@/lib/scoring";
import { TESTS } from "@/content/tests";
import { GUIDES, getGuide } from "@/content/guides";

describe("reaction", () => {
  it("averages valid times", () => {
    expect(reactionAverage([200, 250, 300])).toBe(250);
    expect(reactionAverage([200, NaN, -5, 300])).toBe(250);
    expect(reactionAverage([])).toBeNaN();
  });
});

describe("aim", () => {
  it("divides total by targets", () => {
    expect(aimAverage(15000, 30)).toBe(500);
    expect(aimAverage(0, 30)).toBeNaN();
    expect(aimAverage(1000, 0)).toBeNaN();
  });
});

describe("typing", () => {
  it("uses five characters per word", () => {
    expect(typingResult(150, 150, 30)).toEqual({ wpm: 60, accuracy: 100 });
    expect(typingResult(100, 125, 60)).toEqual({ wpm: 20, accuracy: 80 });
    expect(typingResult(10, 10, 0)).toEqual({ wpm: 0, accuracy: 0 });
  });
  it("matches characters by position", () => {
    expect(matchingChars("house", "horse")).toBe(4);
    expect(matchingChars("cat", "catalog")).toBe(3);
    expect(matchingChars("", "x")).toBe(0);
  });
});

describe("memory", () => {
  it("makes numbers of the right length with no leading zero", () => {
    for (let n = 1; n <= 20; n++) {
      const s = randomDigits(n, () => 0);
      expect(s).toHaveLength(n);
      expect(s[0]).not.toBe("0");
    }
    expect(memoryShowTime(5)).toBe(4000);
  });
});

describe("colour", () => {
  it("grows the grid and shrinks the gap, within bounds", () => {
    let prevGap = Infinity;
    for (let l = 1; l <= 60; l++) {
      const { side, gap } = colourLevel(l);
      expect(side).toBeGreaterThanOrEqual(2);
      expect(side).toBeLessThanOrEqual(8);
      expect(gap).toBeGreaterThanOrEqual(2);
      expect(gap).toBeLessThanOrEqual(prevGap);
      prevGap = gap;
    }
  });
});

describe("profile scale and bests", () => {
  it("clamps to 0–100 in the right direction", () => {
    expect(profileScore("reaction", 150)).toBe(100);
    expect(profileScore("reaction", 500)).toBe(0);
    expect(profileScore("reaction", 1000)).toBe(0);
    expect(profileScore("typing", 60)).toBe(50);
    expect(profileScore("memory", NaN)).toBe(0);
  });
  it("knows which way is better", () => {
    expect(isBetter("lower", 200, 250)).toBe(true);
    expect(isBetter("lower", 300, 250)).toBe(false);
    expect(isBetter("higher", 9, 8)).toBe(true);
    expect(isBetter("higher", 5, null)).toBe(true);
    expect(isBetter("higher", NaN, null)).toBe(false);
  });
});

describe("content", () => {
  it("links every test to a guide and every guide has sources", () => {
    for (const t of TESTS) expect(getGuide(t.guide), t.guide).toBeDefined();
    for (const g of GUIDES) expect(g.sources.length, g.slug).toBeGreaterThan(0);
  });
});

import { perSecond, randomSequence } from "@/lib/scoring";

describe("speed tests", () => {
  it("rounds presses per second to one decimal", () => {
    expect(perSecond(37, 5)).toBe(7.4);
    expect(perSecond(0, 5)).toBe(0);
    expect(perSecond(10, 0)).toBe(0);
  });
});

describe("sequence", () => {
  it("never repeats a tile twice in a row and stays on the grid", () => {
    const seq = randomSequence(200, 9, () => 0.5);
    expect(seq).toHaveLength(200);
    for (let i = 1; i < seq.length; i++) expect(seq[i]).not.toBe(seq[i - 1]);
    for (const v of seq) expect(v >= 0 && v < 9).toBe(true);
  });
});
